import React, { useState } from "react";
import { loginUser, getUsers } from "../services/userService";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

function Login(){

  const navigate = useNavigate();

  const [form,setForm] = useState({
    email:"",
    password:""
  });

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit=async(e)=>{
    e.preventDefault();

    if(!form.email || !form.password){
      alert("Please fill all fields");
      return;
    }
    try{
      const res = await loginUser(form);

      if (res && res.data) {
        const data = res.data;
        
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("role", data.role);
        
        const usersRes = await getUsers();
        
        const currentUser = usersRes.data.find(
          u => String(u.id) === String(data.userId));
          
          if (currentUser) {
            localStorage.setItem("user", JSON.stringify({
              id: currentUser.id,
              name: currentUser.name
            }));
          }
          
          alert("Login successful");
          navigate("/");
        }

      }catch(err){
      console.error(err);
      alert("Login failed");
    }
  };

  return(

    <div className="page-wrapper">

      <div className="form-card fancy-card">

        <h2 className="form-title">Welcome Back</h2>

        <form onSubmit={handleSubmit} className="form-column">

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
            Login
          </button>

          <p className="form-link">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
          

        </form>

      </div>

    </div>

  );

}

export default Login;