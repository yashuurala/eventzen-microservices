import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Navbar(){

  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return(
    <nav className="navbar">
      <h2 className="logo">
        <Link to="/" className="logo">
          EventZen
        </Link>
      </h2>

      <div className="nav-links">
        <Link to="/">Events</Link>
        <Link to="/venues">Venues</Link>
        <Link to="/vendors">Vendors</Link>

        {/* USER LINKS */}
        {userId && role !== "ADMIN" && (
          <>
            <Link to="/request-event">Request Event</Link>
            <Link to="/bookings">My Bookings</Link>
            <Link to="/profile">Update Profile</Link>
          </>
        )}

        {/* ADMIN LINKS */}
        {role === "ADMIN" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/event-requests">Event Requests</Link>
          </>
        )}

        {!userId && <Link to="/login">Login</Link>}
        {!userId && <Link to="/register">Register</Link>}

        {userId && (
          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;