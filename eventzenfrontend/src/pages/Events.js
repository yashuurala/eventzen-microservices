import React, { useEffect, useState } from "react";
import { getEvents, createEvent, updateEvent, deleteEvent, bookEvent, getBookings } from "../services/eventService";
import { getAttendees, addAttendee } from "../services/eventService";
import { getVendors } from "../services/vendorService";
import { getVenues } from "../services/venueService";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Events() {

  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [venues, setVenues] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [attendees, setAttendees] = useState({});

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filterStatus, setFilterStatus] = useState("ALL");

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedEventForBooking, setSelectedEventForBooking] = useState(null);

  const [attendeeCount, setAttendeeCount] = useState(1);
  const [attendeeForm, setAttendeeForm] = useState([{ name: "", phone: "" }]);
  const [loadingBooking, setLoadingBooking] = useState(false);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    venueId: "",
    vendorIds: [],
    date: "",
    budget: "",
    capacity: ""
  });

  const role = localStorage.getItem("role");
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    loadEvents();
    loadVenues();
    loadVendors();
    loadBookings();
  }, []);

  const loadEvents = () => {
    getEvents().then(res => {
      setEvents(res.data);
      setFilteredEvents(res.data);
    });
  };

  const loadVenues = () => {
    getVenues().then(res => setVenues(res.data));
  };

  const loadVendors = () => {
    getVendors().then(res => setVendors(res.data));
  };

  const loadBookings = () => {
  getBookings().then(res => {
    setBookings(res.data);

    res.data.forEach(b => {
      getAttendees(b.id).then(res2 => {
        setAttendees(prev => ({
          ...prev,
          [b.id]: res2.data
        }));
      });
    });
  });};
  
  const hasAttendees = (eventId) => {
    const userId = localStorage.getItem("userId");
    
    const booking = bookings.find(
    b =>
      String(b.eventId) === String(eventId) &&
      String(b.userId) === String(userId)
    );
      if (!booking) return false;
      return (attendees[booking.id] || []).length > 0;
  };
  
  useEffect(() => {
    let filtered = events;

    if (search) {
      filtered = filtered.filter(e =>
        e.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (dateFilter) {
      filtered = filtered.filter(e => e.date === dateFilter);
    }
    
    setFilteredEvents(filtered);
  }, [search, dateFilter, events]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEdit = (event) => {
    setEditingId(event.id);

    setForm({
      title: event.title,
      description: event.description,
      venueId: event.venueId,
      vendorIds: event.vendorIds || [],
      date: event.date,
      budget: event.budget,
      capacity: event.capacity
    });

    setPreview(`http://localhost:8081${event.imageUrl}`);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    deleteEvent(id).then(() => loadEvents());
  };

  const getVenueName = (venueId) => {
    const venue = venues.find(v => v.id === venueId);
    return venue ? venue.name : "Unknown Venue";
  };

  const getVendorNames = (ids) => {
    if (!ids) return [];
    return vendors
      .filter(v => ids.includes(v.id))
      .map(v => v.name);
  };

  const handleVendorChange = (id) => {
    let updated = [...form.vendorIds];

    if (updated.includes(id)) {
      updated = updated.filter(v => v !== id);
    } else {
      updated.push(id);
    }
    setForm({ ...form, vendorIds: updated });
  };

  const isVenueAlreadyBooked = () => {
  return events.some(e =>
    e.venueId === form.venueId &&
    e.date === form.date &&
    e.id !== editingId   // allow edit case
  );};
  
  const isCapacityValid = () => {
    const venue = venues.find(v => v.id === Number(form.venueId));
    if (!venue) return true;
    return Number(form.capacity) <= venue.capacity;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isVenueAlreadyBooked()) {
    alert("❌ This venue is already booked for the selected date");
    return;}

    if (!isCapacityValid()) {
    alert("❌ Event capacity exceeds venue capacity");
    return;}

    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("venueId", form.venueId);
    formData.append("date", form.date);
    formData.append("budget", form.budget);
    formData.append("capacity", form.capacity);

    form.vendorIds.forEach(v => {
      formData.append("vendorIds", v);
    });

    if (image) {
      formData.append("image", image);
    }

    if (editingId) 
    {
      updateEvent(editingId, formData).then(() => {
        alert("Event updated successfully");
        setEditingId(null);
        loadEvents();
      });
    } else {
        createEvent(formData).then(() => {
          alert("Event created successfully");
          loadEvents();
        });
      }
      
      setForm({
      title: "",
      description: "",
      venueId: "",
      vendorIds: [],
      date: "",
      budget: "",
      capacity: ""
    });
    setImage(null);
    setPreview(null);
  };

  const handleBook = (eventId) => 
  {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Please login first");
        return;
      }
      setSelectedEventForBooking(eventId);
      setShowBookingModal(true);
  };
  
  const handleConfirmBooking = async () => {
    const userId = localStorage.getItem("userId");

    for (let a of attendeeForm) {
      if (!a.name || !a.phone) {
        alert("Please fill all attendee details");
        return;
      }
    }

    try {
      setLoadingBooking(true); 

      const res = await bookEvent({
        eventId: selectedEventForBooking,
        userId
      });

      const bookingId = res.data.id;

      for (let a of attendeeForm) {
        await addAttendee(bookingId, a);
      }

      setShowBookingModal(false);
      setAttendeeCount(1);
      setAttendeeForm([{ name: "", phone: "" }]);
      loadBookings();
      navigate("/bookings");
    
    } catch (err) 
    {
      console.error(err);
      alert("Something went wrong");
    } finally 
    {
     setLoadingBooking(false); 
    }
  };
  
  const formatBudget = (budget) => {
    return Number(budget).toLocaleString("en-IN");
  };

  const getBookingStatus = (eventId) => {
    const userId = localStorage.getItem("userId");

    const booking = bookings.find(
      b =>
        String(b.eventId) === String(eventId) &&
        String(b.userId) === String(userId)
    );
    return booking ? booking.status : null;
  };

  const bookedCount = (eventId) => 
  {
    let total = 0;
    bookings
      .filter(b => b.eventId === eventId && b.status === "APPROVED")
      .forEach(b => {
        total += (attendees[b.id] || []).length;
      });
    return total;
  };

  const isFull = (event) => {
    return bookedCount(event.id) >= event.capacity;
  };

  const selectedEventObj = events.find(
    e => e.id === selectedEventForBooking
  );

  const maxAllowed = selectedEventObj ? selectedEventObj.capacity - bookedCount(selectedEventForBooking) : 0;

  return (
  <div className="container">
    
    {isLoggedIn && role !== "ADMIN" && (
      <div className="hello-banner">

        <div className="hello-content">
            <h2>
              Hello, {user?.name || "User"} 👋
            </h2>
            <p>Ready to explore and book your next event?</p>
        </div>

        <div className="hello-shape one"></div>
        <div className="hello-shape two"></div>
      </div>
    )}
    
    {/* INTRO SECTION (HIDDEN FOR ADMIN) */}
    {role !== "ADMIN" && (
      <div className="intro-section">
        
        <h1>Welcome to EventZen</h1>
        <p className="intro-text">
          EventZen is a modern event management platform trusted by more than
          <b> 180,000+ users </b> worldwide. Our platform simplifies the process of
          organizing and managing events by connecting venues, vendors and
          attendees in one seamless system.
        </p>
        <div className="intro-stats">
          <div>
            <h3>180K+</h3>
            <p>Active Users</p>
          </div>
          
          <div>
            <h3>25K+</h3>
            <p>Events Managed</p>
          </div>

          <div>
            <h3>500+</h3>
            <p>Partner Vendors</p>
          </div>

        </div>
      </div>
    )}

    {/* ADMIN FORM */}
    {role === "ADMIN" && (
      <div className="form-card">

        <h2>{editingId ? "Edit Event" : "Create Event"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <input
              name="title"
              placeholder="Event Title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <select
              name="venueId"
              value={form.venueId}
              onChange={handleChange}
              required
            >
            <option value="">Select Venue</option>
            {venues.map(v => (
              <option key={v.id} value={v.id}>
                {v.name} - {v.location}
              </option>
            ))}
            </select>

            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            name="description"
            placeholder="Event Description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            className="desc-box"
            required
          />

          <div className="form-grid">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                setImage(file);
                
                if (file) {
                  setPreview(URL.createObjectURL(file));
                }
              }}
            />

            <input
              name="budget"
              type="number"
              placeholder="Budget (₹)"
              value={form.budget}
              onChange={handleChange}
              required
            />

            <input
              name="capacity"
              type="number"
              placeholder="Max Capacity"
              value={form.capacity}
              onChange={handleChange}
              required
            />
          </div>

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="event-img-preview"
            />
          )}

          <div className="vendor-container">
            <h4>Select Vendors</h4>
            <div className="vendor-grid">
              {vendors.map(v => (
                <label key={v.id} className="vendor-box">
                  <input
                    type="checkbox"
                    checked={form.vendorIds.includes(v.id)}
                    onChange={() => handleVendorChange(v.id)}
                  />
                  <span>{v.name}</span>
                </label>
              ))}
            </div>
          </div>
          
          <button className="create-btn" type="submit">
            {editingId ? "Update Event" : "Create Event"}
          </button>
        </form>
      </div>
    )}
    
    {role !== "ADMIN" && (
      <div className="feature-section">
        <div className="feature-card">
          <h4>🎯 Discover Events</h4>
          <p>Explore conferences, music festivals, workshops and meetups happening around you.</p>
        </div>

        <div className="feature-card">
          <h4>⚡ Easy Booking</h4>
          <p>Reserve your seat instantly with a simple click and manage all bookings easily.</p>
        </div>

        <div className="feature-card">
          <h4>🤝 Trusted Vendors</h4>
          <p>Events are powered by verified venues and professional vendors.</p>
        </div>
      </div>
    )}

    {/* SEARCH */}
    <div className="search-section">
      <h2 className="search-title">Search Events</h2>
      <div className="search-box">
        <input
          className="search-input"
          placeholder="Search by event title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          className="date-input"
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
      </div>
    </div>

    {/* EVENTS */}
    <div className="events-header">
      <h2 className="events-title">
        Discover Amazing Events ✨
      </h2>
      <p className="events-subtitle">
        Find, book and experience unforgettable moments curated just for you
      </p>
    </div>

    <div className="event-grid">
      {filteredEvents.map(e => {

      const status = getBookingStatus(e.id);
      const hasAtt = hasAttendees(e.id);

      return (
        
      <div className="event-card" key={e.id}>

        {e.imageUrl && (
          <img
            src={`http://localhost:8081${e.imageUrl}`}
            alt={e.title}
            className="event-img"
          />
        )}

        <h3>{e.title}</h3>
        <p className="event-desc">{e.description}</p>

        <p><b>Venue:</b> {getVenueName(e.venueId)}</p>
        <p><b>Date:</b> {e.date}</p>
        <p><b>Budget:</b> ₹{formatBudget(e.budget)}</p>
        <p><b>Vendors:</b></p>
        <ul>
          {getVendorNames(e.vendorIds).map(name => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        
        <p>
          <b>Capacity:</b> {bookedCount(e.id)} / {e.capacity}
        </p>

        <div className="event-actions">
          <button
            className={`book-btn 
            ${status === "PENDING" && !hasAtt ? "add-attendee-btn" : ""}
            ${status === "PENDING" && hasAtt ? "pending-btn" : ""}
            ${status === "APPROVED" ? "booked-btn" : ""}`}
            
            onClick={() => {
              if (!status) {
                handleBook(e.id);
              } else if (status === "PENDING") {
                navigate("/bookings");
              }
            }}

            disabled={status === "APPROVED" || isFull(e)}
          >
            {status === "APPROVED"
              ? "Booked"
              : status === "PENDING"
                ? hasAtt
                  ? "Pending Approval"
                  : "Add Attendee"
                : isFull(e)
                ? "Capacity Full"
                : "Book Event"}
          </button>

          {role === "ADMIN" && (
            <>
              <button
                className="view-btn"
                onClick={() => setSelectedEvent(e.id)}
              >
                View Attendees
              </button>
              
              <button
                className="edit-btn"
                onClick={() => handleEdit(e)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(e.id)}
              >
                Delete
              </button>
            </>
          )}

        </div>
      </div>);   
    })}  
    </div>

   {role === "ADMIN" && selectedEvent && (
    <div className="attendee-full-panel">
      <h3>Attendees</h3>
      
      <div className="att-filter-buttons">
        <button
          className={filterStatus === "ALL" ? "active" : ""}
          onClick={() => setFilterStatus("ALL")}
        >
          All
        </button>

        <button
          className={filterStatus === "APPROVED" ? "active" : ""}
          onClick={() => setFilterStatus("APPROVED")}
        >
          Approved
        </button>

        <button
          className={filterStatus === "PENDING" ? "active" : ""}
          onClick={() => setFilterStatus("PENDING")}
        >
          Pending
        </button>

        <button
          className={filterStatus === "CANCELLED" ? "active" : ""}
          onClick={() => setFilterStatus("CANCELLED")}
        >
          Cancelled
        </button>
      </div>
      
      <div className="attendee-grid">
        {bookings
          .filter(b => b.eventId === selectedEvent)
          .flatMap(b =>
            (attendees[b.id] || [])
          .filter(a => {
            if (filterStatus === "ALL") return true;
            return a.status === filterStatus;
          })
          .map(a => (
            <div className="attendee-card" key={a.id}>
              <div>
                <p className="att-name">{a.name}</p>
                <p className="att-phone">{a.phone}</p>
              </div>

              <span className={`status-badge ${a.status.toLowerCase()}`}>
                {a.status}
              </span>

            </div>
          ))
        )}
      </div>
     
      {bookings
        .filter(b => b.eventId === selectedEvent)
        .flatMap(b => attendees[b.id] || [])
        .filter(a => {
          if (filterStatus === "ALL") return true;
          return a.status === filterStatus;
        }).length === 0 && (
          <p className="no-attendee">No attendees found</p>
      )}

      <button
        className="close-btn"
        onClick={() => setSelectedEvent(null)}
      >
        Close
      </button>
    </div>
  )}

 {showBookingModal && (
  <div className="modal-overlay">
    <div className="booking-modal">
      
      <h3>Add Attendees</h3>
      <p className="modal-subtext">
        Please add attendees to confirm your booking
      </p>
      
      {maxAllowed <= 0 ? (
        <p style={{ color: "red", fontWeight: "500" }}>
          🚫 Event is full
        </p>
      ) : (
        <select
          value={attendeeCount}
          onChange={(e) => {
            const count = Number(e.target.value);
            setAttendeeCount(count);
            const newForm = Array.from({ length: count }, () => ({
              name: "",
              phone: ""
            }));
            setAttendeeForm(newForm);
          }}
        >
          {Array.from({ length: Math.min(10, maxAllowed) }, (_, i) => i + 1).map(n => (
            <option key={n} value={n}>
              {n} Attendee{n > 1 && "s"}
            </option>
          ))}
        </select>
        
      )}

      {attendeeForm.map((a, i) => (
        <div key={i} className="attendee-row">

          <input
            placeholder="Enter name"
            value={a.name}
            onChange={(e) => {
              const updated = [...attendeeForm];
              updated[i].name = e.target.value;
              setAttendeeForm(updated);
            }}
          />

          <input
            placeholder="Enter phone"
            value={a.phone}
            onChange={(e) => {
              const updated = [...attendeeForm];
              updated[i].phone = e.target.value;
              setAttendeeForm(updated);
            }}
          />
        </div>
      ))}

      <button
            type="button"
            className="add-more-btn"
            onClick={() => {
              if (attendeeForm.length < maxAllowed) {
                setAttendeeForm([
                  ...attendeeForm,
                  { name: "", phone: "" }
                ]);
                setAttendeeCount(attendeeForm.length + 1);
              } else {
                alert("Cannot exceed remaining capacity");
              }
            }}
          >
            + Add Attendee
          </button>

      <div className="modal-actions">
        <button
          className="confirm-btn"
          onClick={handleConfirmBooking}
          disabled={loadingBooking}
        >
          {loadingBooking ? "Processing..." : "Confirm Booking"}
        </button>

        <button
          className="cancel-btn"
          onClick={() => setShowBookingModal(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>)}
  </div>);
}

export default Events;