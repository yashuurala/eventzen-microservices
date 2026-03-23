import React, { useState } from "react";
import { updateProfile } from "../services/userService";
import "../App.css";

function Profile(){

  const userId = localStorage.getItem("userId");

  const [form,setForm] = useState({
    name:"",
    email:"",
    password:""
  });

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit=(e)=>{
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
    alert("Please fill all fields");
    return;
  }

  if (!form.email.endsWith("@gmail.com")) {
    alert("Email must be in gmail format (example@gmail.com)");
    return;
  }
    updateProfile(userId,form).then(()=>{

      alert("Profile updated successfully");

      setForm({
        name:"",
        email:"",
        password:""
      });

    });

  };

  return(

    <div className="page-wrapper">

      <div className="form-card fancy-card">

        <h2 className="form-title">Update Profile</h2>

        <form onSubmit={handleSubmit} className="form-column">

          <input
            name="name"
            placeholder="New Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="New Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="New Password"
            value={form.password}
            onChange={handleChange}
          />

          <button className="create-btn" type="submit">
            Update Profile
          </button>

        </form>

      </div>

    </div>

  );

}

export default Profile;