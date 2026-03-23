import React, { useEffect, useState } from "react";
import { getBookings, getEvents, cancelBooking, addAttendee, getAttendees } from "../services/eventService";
import "../App.css";
import { useLocation } from "react-router-dom";

function Bookings() {

  const location = useLocation();

  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [attendees, setAttendees] = useState({});

  const [newAttendee, setNewAttendee] = useState({ name: "", phone: "" });
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;
    loadBookings(userId);
    getEvents().then(res => {
      setEvents(res.data);
    });
  }, []);

  const loadBookings = (userId) => {
    getBookings().then(res => {

      const userBookings = res.data.filter(
        b => String(b.userId) === String(userId)
      );
      setBookings(userBookings);

      userBookings.forEach(b => {
        getAttendees(b.id).then(res => {
          setAttendees(prev => ({
            ...prev,
            [b.id]: res.data
          }));
        });
      });
    });
  };

  const getEventTitle = (eventId) => {
    const event = events.find(e => e.id === eventId);
    return event ? event.title : "Unknown Event";
  };

  const handleCancel = (bookingId) => {
    cancelBooking(bookingId).then(() => {
    alert("Booking cancelled");
    const userId = localStorage.getItem("userId");
    loadBookings(userId);
    });
  };

  const handleAddAttendee = () => {
    if (!newAttendee.name || !newAttendee.phone) {
      alert("Enter all fields");
      return;
    }
    addAttendee(selectedBooking, newAttendee).then(() => {
      alert("Attendee added (Pending approval)");
      setNewAttendee({ name: "", phone: "" });
      setSelectedBooking(null);
      const userId = localStorage.getItem("userId");
      loadBookings(userId);
    });
  };

  return (
    <div className="container">
      <h2>My Bookings</h2>
      <div className="filter-bar">
        <button
          className={filter === "ALL" ? "active" : ""}
          onClick={() => setFilter("ALL")}
        >
          All
        </button>

        <button
          className={filter === "PENDING" ? "active" : ""}
          onClick={() => setFilter("PENDING")}
        >
          Pending
        </button>

        <button
          className={filter === "APPROVED" ? "active" : ""}
          onClick={() => setFilter("APPROVED")}
        >
          Approved
        </button>

        <button
          className={filter === "CANCELLED" ? "active" : ""}
          onClick={() => setFilter("CANCELLED")}
        >
          Cancelled
        </button>
      </div>

      {location.state?.message && (
      <div className="info-banner">
        {location.state.message}
      </div>)}

      <div className="event-grid">
        {bookings.length === 0 && (
          <div className="empty-state">
            <p>No bookings yet.</p>
            <p>Browse events and book your first event.</p>
          </div>
        )}

        {bookings
          .filter(b => {
            if (filter === "ALL") return true;
            return b.status === filter;
          })
          .map(b => (
          <div className="event-card" key={b.id}>
            <h3>{getEventTitle(b.eventId)}</h3>
            <p>
              <b>Status:</b>
              <span className={`book-status ${b.status.toLowerCase()}`}>
                {b.status}
              </span>
            </p>
            <p><b>Date:</b> {b.bookingDate}</p>

            {/* ATTENDEES LIST */}
            <div>
              <b>Attendees:</b>
              <ul>
                {(attendees[b.id] || []).map(a => (
                  <li key={a.id} className="attendee-item">
                      <span className="attendee-name">{a.name}</span>
                      <span className={`attendee-status ${a.status.toLowerCase()}`}>
                        ({a.phone}) - {a.status}
                      </span>
                    </li>
                ))}
              </ul>
            </div>
            
            {/* ADD ATTENDEE BUTTON */}
            {b.status === "PENDING" && (attendees[b.id] || []).length === 0 && (
              <>
                <div className="action-required">⚠ Action Required ⚠ Please add at least one attendee to confirm booking</div>
                <button
                  className="btn-primary pulse"
                  onClick={() => setSelectedBooking(b.id)}
                >
                  + Add Attendee
                </button>
              </>
            )}

            {/* HAS ATTENDEES */}
            {b.status === "PENDING" && (attendees[b.id] || []).length > 0 && (
              <button
                className="btn-secondary"
                onClick={() => setSelectedBooking(b.id)}
              >
                Add More Attendees
              </button>
            )}

            {/* CANCEL ONLY WHEN APPROVED */}
            {b.status === "APPROVED" && (
              <button
                className="delete-btn"
                onClick={() => handleCancel(b.id)}
              >
                Cancel Booking
              </button>
            )}
          </div>
        ))}
      </div>

      {selectedBooking && (
        <div className="attendee-modal-overlay">
          <div className="attendee-modal">
            <h3>Add Attendee</h3>

            <div className="attendee-input">
              <input
                type="text"
                placeholder="Enter full name"
                value={newAttendee.name}
                onChange={(e) =>
                  setNewAttendee({ ...newAttendee, name: e.target.value })
                }
              />
            </div>

            <div className="attendee-input">
              <input
                type="text"
                placeholder="Enter phone number"
                value={newAttendee.phone}
                onChange={(e) =>
                  setNewAttendee({ ...newAttendee, phone: e.target.value })
                }
              />
            </div>

            <div className="attendee-actions">
              <button
                className="attendee-submit-btn"
                onClick={handleAddAttendee}
              >
                Add Attendee
              </button>

              <button
                className="attendee-cancel-btn"
                onClick={() => setSelectedBooking(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Bookings;