import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminRoute from "./components/AdminRoute";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Admin from "./pages/Admin";
import Bookings from "./pages/Bookings";
import EventRequests from "./pages/EventRequests";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Profile from "./pages/Profile";   
import Register from "./pages/Register";
import RequestEvent from "./pages/RequestEvent";
import Venues from "./pages/Venues";
import Vendors from "./pages/Vendors";
import "./App.css";

function App() {

  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Events/>} />
        <Route path="/venues" element={<Venues/>} />
        <Route path="/vendors" element={<Vendors/>} />
        {/* My BOOKINGS */}
        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <Bookings/>
            </ProtectedRoute>
          }
        />
        {/* USER PROFILE */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/request-event" element={<RequestEvent/>}/>
        <Route path="/event-requests" element={<EventRequests/>}/>
        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin/>
            </AdminRoute>
          }
        />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;