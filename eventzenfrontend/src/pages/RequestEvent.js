import React, { useState, useEffect } from "react";
import { createEventRequest, getUserRequests } from "../services/eventRequestService";
import { getVenues } from "../services/venueService";
import "../App.css";

function RequestEvent(){

  const userId = localStorage.getItem("userId");

  const [venues,setVenues] = useState([]);
  const [requests,setRequests] = useState([]);

  const [form,setForm] = useState({
    title:"",
    description:"",
    venueId:"",
    date:""
  });

  useEffect(()=>{
    const loadData = async () => {
      try{
        const v = await getVenues();
        setVenues(v.data);

        const r = await getUserRequests(userId);
        setRequests(r.data);

      }catch(err){
        console.error(err);
      }
    };
    loadData();
  },[userId]);

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const loadRequests = async ()=>{
    try{
      const res = await getUserRequests(userId);
      setRequests(res.data);
    }catch(err){
      console.error(err);
    }
  };

  const handleSubmit=async(e)=>{
    e.preventDefault();

    try{
      const data = {
        ...form,
        requestedBy:userId
      };

      await createEventRequest(data);
      alert("Event request sent to admin");

      setForm({
        title:"",
        description:"",
        venueId:"",
        date:""
      });

      loadRequests();

    }catch(err){
      console.error(err);
      alert("Failed to send request");
    }
  };

  return(
  <div className="container">

    {/* REQUEST FORM */}
    <div className="request-card">

      <div className="request-header">
        <h2>Request a New Event 🎉</h2>
        <p>Tell us what you want, we’ll make it happen</p>
      </div>
      
      <form onSubmit={handleSubmit} className="request-form">

        <input
          name="title"
          placeholder="Event Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Describe your event..."
          value={form.description}
          onChange={handleChange}
          required
        />
        
        <div className="form-row">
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
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
       </div>
       
       <button className="request-btn">
        Submit Request
        </button>
        
      </form>
   </div>

    {/* USER REQUEST STATUS */}
      <div style={{marginTop:"40px"}}>

        <h2>Your Event Requests</h2>

        {requests.length === 0 && (
          <p>No event requests yet.</p>
        )}

        {requests.map(r=>(

          <div key={r.id} className="booking-item">

            <p><b>{r.title}</b></p>

            {r.status === "PENDING" && (
              <p style={{color:"#6b7280"}}>
                Waiting for admin approval
              </p>
            )}

            {r.status === "APPROVED" && (
              <p style={{color:"#16a34a"}}>
                ✔ Approved by admin
              </p>
            )}

            {r.status === "REJECTED" && (
              <p style={{color:"#dc2626"}}>
                ✖ Rejected by admin
              </p>
            )}

          </div>
        ))}
      </div>
  
  </div>
  );
}

export default RequestEvent;