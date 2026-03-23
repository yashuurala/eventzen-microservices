import React, { useEffect, useState } from "react";
import { getVenues, createVenue, deleteVenue, updateVenue } from "../services/venueService";
import "../App.css";

function Venues(){

  const [venues,setVenues] = useState([]);
  const [editingId,setEditingId] = useState(null);

  const [form,setForm] = useState({
    name:"",
    location:"",
    capacity:"",
    price:""
  });

  const role = localStorage.getItem("role");

  useEffect(()=>{
    loadVenues();
  },[]);

  const loadVenues = async ()=>{
    try{
      const res = await getVenues();
      setVenues(res.data);
    }catch(err){
      console.error(err);
    }
  };

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit=async(e)=>{
    e.preventDefault();

    try{

      if(editingId){
        await updateVenue(editingId,form);
        alert("Venue updated");
        setEditingId(null);

      }else{
        await createVenue(form);
        alert("Venue created");
      }

      loadVenues();
      setForm({
        name:"",
        location:"",
        capacity:"",
        price:""
      });

    }catch(err){
      console.error(err);
    }
  };

  const handleDelete = async(id)=>{
    try{
      await deleteVenue(id);
      alert("Venue deleted");
      loadVenues();

    }catch(err){
      console.error(err);
    }
  };

  const handleEdit=(venue)=>{

    setEditingId(venue.id);
    setForm({
      name:venue.name,
      location:venue.location,
      capacity:venue.capacity,
      price:venue.price
    });
    window.scrollTo({top:0,behavior:"smooth"});
  };

  return(

    <div className="container">

      {role === "ADMIN" && (

        <div className="form-card">

          <h2>{editingId ? "Edit Venue" : "Create Venue"}</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <input
                name="name"
                placeholder="Venue Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={handleChange}
                required
              />

              <input
                name="capacity"
                type="number"
                placeholder="Capacity"
                value={form.capacity}
                onChange={handleChange}
              />

              <input
                name="price"
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={handleChange}
              />

              <button className="create-btn" type="submit">
                {editingId ? "Update Venue" : "Create Venue"}
              </button>

            </div>

          </form>

        </div>

      )}

      <h2>Venue List</h2>

      <div className="event-grid">

        {venues.length === 0 && <p>No venues available.</p>}

        {venues.map(v=>(

          <div className="event-card" key={v.id}>

            <h3>{v.name}</h3>

            <p><b>Location:</b> {v.location}</p>

            {v.capacity && <p><b>Capacity:</b> {v.capacity}</p>}

            {v.price && <p><b>Price:</b> ₹{v.price}</p>}

            {role === "ADMIN" && (

              <div className="event-actions">

                <button
                  className="edit-btn"
                  onClick={()=>handleEdit(v)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={()=>handleDelete(v.id)}
                >
                  Delete
                </button>

              </div>

            )}

          </div>

        ))}

      </div>

    </div>

  );

}

export default Venues;