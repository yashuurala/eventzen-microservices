import React, { useState } from "react";
import { registerUser } from "../services/userService";
import { Link } from "react-router-dom";
import "../App.css";

function Register(){

  const [form,setForm] = useState({
    name:"",
    email:"",
    password:"",
    role:"USER"
  });

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    if (!form.email.endsWith("@gmail.com")) {
      alert("Email must be in gmail format (example@gmail.com)");
      return;
    }

    try {
      const response = await registerUser(form);
      // Only show success if response is OK
      if (response && response.status === 200) {
        alert("User registered successfully");

        setForm({
          name: "",
          email: "",
          password: "",
          role: "USER"
        });
      }
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return(

    <div className="page-wrapper">

      <div className="form-card fancy-card">

        <h2 className="form-title">Create Account</h2>

        <form onSubmit={handleSubmit} className="form-column">

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button className="create-btn" type="submit">
            Register
          </button>

          <p className="form-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>

        </form>

      </div>

    </div>

  );

}

export default Register;