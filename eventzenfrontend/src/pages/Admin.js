import React, { useEffect, useState } from "react";
import { getEvents, getBookings, approveBooking, getAttendees } from "../services/eventService";
import { getVenues } from "../services/venueService";
import { getVendors } from "../services/vendorService";
import { getUsers } from "../services/userService";
import "../App.css";

function Admin(){

  const [events,setEvents] = useState([]);
  const [venues,setVenues] = useState([]);
  const [vendors,setVendors] = useState([]);
  const [bookings,setBookings] = useState([]);
  const [users,setUsers] = useState([]);
  const [attendees,setAttendees] = useState({});

  const [filter, setFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(()=>{
    loadData();
  },[]);

  const loadData = async ()=>{
    try{
      const e = await getEvents();
      const v = await getVenues();
      const ve = await getVendors();
      const b = await getBookings();
      const u = await getUsers();

      setEvents(e.data);
      setVenues(v.data);
      setVendors(ve.data);
      setBookings(b.data);
      setUsers(u.data);

      // Load attendees for each booking
      b.data.forEach(booking => {
        getAttendees(booking.id).then(res => {
          setAttendees(prev => ({
            ...prev,
            [booking.id]: res.data
          }));
        });
      });
    }catch(err){
      console.error(err);
    }
  };

  const getUserName = (userId)=>{
    const user = users.find(u=>u.id === userId);
    return user ? user.name : "Unknown";
  };

  const getVenue = (venueId)=>{
    return venues.find(v=>v.id === venueId);
  };

  const getVendorNames = (ids)=>{
    if(!ids) return [];
    return vendors
      .filter(v => ids.includes(v.id))
      .map(v => v.name);
  };

  const getBookingsForEvent = (eventId)=>{
    return bookings.filter(b => b.eventId === eventId);
  };

  const getRemainingBudget = (event)=>{
    const venue = getVenue(event.venueId);
    const venueCost = venue ? venue.price : 0;
    return event.budget - venueCost;
  };

  const totalPendingBookings = bookings.filter(
    b => b.status === "PENDING"
  ).length;

  const handleApprove = (bookingId) => {
    approveBooking(bookingId).then(() => {
      alert("Booking approved & capacity updated");
      loadData();
    });
  };

  // ANALYTICS (based on attendees now)
  const getTopEvents = () => {
    const eventBookingCounts = events.map(event => {
      let totalAttendees = 0;
      bookings
        .filter(b => b.eventId === event.id && b.status === "APPROVED")
        .forEach(b => {
          totalAttendees += (attendees[b.id] || []).length;
        });
      return {
        title: event.title,
        count: totalAttendees
      };
    });
    return eventBookingCounts
      .sort((a,b) => b.count - a.count)
      .slice(0,3);
  };

  const handleApproveAll = async (eventId) => {
  const eventBookings = getBookingsForEvent(eventId).filter(
    b => b.status === "PENDING"
  );

  if (eventBookings.length === 0) {
    alert("No pending bookings to approve");
    return;
  }

  try {
    for (let b of eventBookings) {
      await approveBooking(b.id);
    }

    alert("All bookings approved");
    loadData();
  } catch (err) {
    console.error(err);
    alert("Error approving bookings");
  }};

  return(
    <div className="container">
      <h2>Admin Dashboard</h2>
      <div className="filter-bar">
        <button 
          className={filter === "ALL" ? "active" : ""}
          onClick={() => setFilter("ALL")}
        >
          All
        </button>

        <button 
          className={filter === "APPROVED" ? "active" : ""}
          onClick={() => setFilter("APPROVED")}
        >
          Approved
        </button>

        <button 
          className={filter === "PENDING" ? "active" : ""}
          onClick={() => setFilter("PENDING")}
        >
          Pending
        </button>

        <button 
          className={filter === "CANCELLED" ? "active" : ""}
          onClick={() => setFilter("CANCELLED")}
        >
          Cancelled
        </button>
      </div>

      {/* SUMMARY */}
      <div className="summary-grid">

        <div className="summary-card">
          <h3>Total Events</h3>
          <p>{events.length}</p>
        </div>

        <div className="summary-card">
          <h3>Total Venues</h3>
          <p>{venues.length}</p>
        </div>

        <div className="summary-card">
          <h3>Total Vendors</h3>
          <p>{vendors.length}</p>
        </div>

        <div className="summary-card">
          <h3>Total Bookings</h3>
          <p>
            {bookings.filter(b => b.status === "APPROVED").length}
          </p>
        </div>

        <div className="summary-card">
          <h3>Pending Approvals</h3>
          <p>{totalPendingBookings}</p>
        </div>
      </div>

      {/* ANALYTICS */}
      <div className="analytics-card">
        <h3>Most Popular Events</h3>
        <div className="top-events-list">

        {(() => {
          const topEvents = getTopEvents();
          const maxCount = Math.max(...topEvents.map(e => e.count), 1);

          return topEvents.map((e, index) => (
            <div className="top-event-item" key={index}>

              <div className="rank-badge">#{index + 1}</div>

              <div className="event-info">
                <p className="event-name">{e.title}</p>
                <p className="event-count">{e.count} attendees</p>
              </div>

              <div className="event-bar">
                <div
                  className="event-fill"
                  style={{ width: `${(e.count / maxCount) * 100}%` }}
                ></div>
              </div>

            </div>
          ));
        })()}
      </div>
    </div>

    <div className="search-section">
      <h3 className="search-title">Search Events</h3>
      <div className="search-container">

        <input
          type="text"
          placeholder="Search by event title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <input
          type="date"
          className="search-date"
        />
      </div>
    </div>
    
    <h2 className="section-title">Event Management</h2>
    <div className="admin-event-list">
      {events
        .filter(event => {
          if (
            searchTerm &&
            !event.title.toLowerCase().includes(searchTerm.toLowerCase())
          ) {
            return false;
          }

          const eventBookings = getBookingsForEvent(event.id).filter(b => {
            if (filter === "ALL") return true;
            return b.status === filter;
          });

          return eventBookings.some(b => (attendees[b.id] || []).length > 0);
        })
        .map(event => {
          const venue = getVenue(event.venueId);

          const eventBookings = getBookingsForEvent(event.id).filter(b => {
          if (filter === "APPROVED") return b.status === "APPROVED";
          if (filter === "PENDING") return b.status === "PENDING";
          return true;
         });

        return(
          <div className="admin-event-card" key={event.id}>
            {/* LEFT SIDE */}
            <div className="event-left">

              <h3 className="event-title">{event.title}</h3>
              <div className="event-section">
                <p><b>Venue:</b> {venue ? venue.name : "Unknown"}</p>
                <p><b>Date:</b> {event.date}</p>
              </div>

              <div className="event-section">
                <p className="section-heading">Vendors</p>
                <ul>
                  {getVendorNames(event.vendorIds).map(v=>(
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </div>
              
              <div className="event-section">
                <p className="section-heading">Bookings</p>
                {eventBookings.some(b => b.status === "PENDING") && (
                  <button
                    className="approve-all-btn"
                    onClick={() => handleApproveAll(event.id)}
                  >
                    Approve All
                  </button>
                )}
                {eventBookings.length === 0 && (
                  <p className="no-bookings">No bookings yet</p>
                )}

                {/* Bookings exist but none have attendees */}
                {eventBookings.length > 0 &&
                  eventBookings.filter(b => (attendees[b.id] || []).length > 0).length === 0 && (
                    <p className="no-bookings">
                      No valid bookings (no attendees added)
                    </p>
                  )
                }

                {eventBookings
                 .filter(b => (attendees[b.id] || []).length > 0) 
                 .map(b => (
                   <div className="booking-card" key={b.id}>
                      <div className="booking-header">
                        <div>
                          <p className="booking-user">{getUserName(b.userId)}</p>
                          <p className="booking-date">{b.bookingDate}</p>
                        </div>

                        <span className={`status-badge ${b.status.toLowerCase()}`}>
                          {b.status}
                        </span>
                      </div>

                      <div className="attendee-section">
                        <p className="section-heading">Attendees</p>

                        <ul className="attendee-list">
                          {(attendees[b.id] || []).map(a => (
                            <li key={a.id}>
                              <span className="attendee-name">{a.name}</span>
                              <span className="attendee-phone"> ({a.phone})</span>
                              <span className={`attendee-status ${a.status.toLowerCase()}`}>
                                {a.status}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {b.status === "PENDING" && (attendees[b.id] || []).length > 0 && (
                        <button
                          className="approve-btn"
                          onClick={() => handleApprove(b.id)}
                        >
                          Approve Booking
                        </button>
                      )}
                    </div>
                  ))}
              
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="event-right">
              <div className="event-section budget-box">
                <p><b>Total Budget:</b> ₹{event.budget}</p>
                <p><b>Venue Cost:</b> ₹{venue ? venue.price : 0}</p>
                <p className="remaining-budget">
                  Remaining Budget: ₹{getRemainingBudget(event)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
    </div>
  );
}

export default Admin;