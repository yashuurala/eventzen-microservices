import React, { useEffect, useState } from "react";
import { getVendors, createVendor, deleteVendor, updateVendor } from "../services/vendorService";
import "../App.css";

function Vendors(){

  const [vendors,setVendors] = useState([]);
  const [editingId,setEditingId] = useState(null);

  const [form,setForm] = useState({
    name:"",
    service_type:"",
    contact:""
  });

  const role = localStorage.getItem("role");

  useEffect(()=>{
    loadVendors();
  },[]);

  const loadVendors = ()=>{
    getVendors().then(res=>{
      setVendors(res.data);
    });
  };

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(editingId){

      updateVendor(editingId,form).then(()=>{
        alert("Vendor updated");

        setEditingId(null);
        loadVendors();

        setForm({
          name:"",
          service_type:"",
          contact:""
        });
      });

    }else{

      createVendor(form).then(()=>{
        loadVendors();

        setForm({
          name:"",
          service_type:"",
          contact:""
        });
      });

    }
  };

  const handleDelete=(id)=>{
    deleteVendor(id).then(()=>{
      loadVendors();
    });
  };

  const handleEdit=(vendor)=>{

    setEditingId(vendor.id);

    setForm({
      name:vendor.name,
      service_type:vendor.service_type,
      contact:vendor.contact
    });

    window.scrollTo({top:0,behavior:"smooth"});
  };

  return(

    <div className="container">

      {role === "ADMIN" && (

        <div className="form-card">

          <h2>{editingId ? "Edit Vendor" : "Add Vendor"}</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <input
                name="name"
                placeholder="Vendor Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="service_type"
                placeholder="Service Type"
                value={form.service_type}
                onChange={handleChange}
                required
              />

              <input
                name="contact"
                placeholder="Contact"
                value={form.contact}
                onChange={handleChange}
                required
              />

              <button className="create-btn" type="submit">
                {editingId ? "Update Vendor" : "Add Vendor"}
              </button>

            </div>

          </form>

        </div>

      )}

      <h2>Vendor List</h2>

      <div className="event-grid">

        {vendors.length === 0 && <p>No vendors available.</p>}

        {vendors.map(v=>(

          <div className="event-card" key={v.id}>

            <h3>{v.name}</h3>

            <p><b>Service:</b> {v.service_type}</p>

            <p><b>Contact:</b> {v.contact}</p>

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

export default Vendors;