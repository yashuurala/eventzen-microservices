import React, { useEffect, useState } from "react";
import { getEventRequests, approveRequest, rejectRequest } from "../services/eventRequestService";
import { getUsers, deleteUser, updateUser } from "../services/userService";
import "../App.css";

function EventRequests(){

  const [requests,setRequests] = useState([]);
  const [filter, setFilter] = useState("ALL");

  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [userSearch, setUserSearch] = useState("");
  const [editForm, setEditForm] = useState({
    name: "",
    email: ""
  });

  const loadRequests = ()=>{
    getEventRequests().then(res=>{
      setRequests(res.data);
    });
  };

  const loadUsers = () => {
  getUsers().then(res => {
    setUsers(res.data);
  });
  };

  useEffect(()=>{
    loadRequests();
    loadUsers();
  },[]);

  return(

    <div className="container">

      <div className="events-header">
        <h1 className="events-title">Event Requests</h1>
        <p className="events-subtitle">
          Review and manage event requests efficiently
        </p>
      </div>
      
      <div className="section-card">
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
          className={filter === "REJECTED" ? "active" : ""}
          onClick={() => setFilter("REJECTED")}
        >
          Rejected
        </button>
      </div>

      {requests.length === 0 && <p>No requests</p>}

      {requests
        .filter(r => {
          if (filter === "ALL") return true;
          return r.status === filter;
        })
        .map(r => (

        <div key={r.id} className="request-item">
          <div className="request-left">
            <p className="request-title">{r.title}</p>
            <p className="request-meta">Date: {r.date}</p>
            <p className={`request-status ${r.status.toLowerCase()}`}>
              {r.status}
            </p>
          </div>

          {r.status === "PENDING" && (
            <div className="request-actions">

              <button
                className="book-btn small-btn"
                onClick={() => approveRequest(r.id).then(loadRequests)}
              >
                Approve
              </button>

              <button
                className="delete-btn small-btn"
                onClick={() => rejectRequest(r.id).then(loadRequests)}
              >
                Reject
              </button>

            </div>
          )}

        </div>

      ))}
      </div>

      <div className="users-header">
        <h2 className="section-title">Users</h2>
        <p className="section-subtext">
          Manage registered users, edit details, or remove accounts
        </p>
      </div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={userSearch}
          onChange={(e) => setUserSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {users
        .filter(u =>
          u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
          u.email.toLowerCase().includes(userSearch.toLowerCase())
        )
        .map(u => (
        <div key={u.id}>

          {editingUser === u.id ? (
            <div className="user-card edit-card">
              <div className="user-left">
                <input
                  className="edit-input"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                />

                <input
                  className="edit-input"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                />
              </div>

              <div className="user-right">
                <button
                  className="save-btn"
                  onClick={() => {
                    updateUser(u.id, { ...u, ...editForm }).then(() => {
                      setEditingUser(null);
                      loadUsers();
                    });
                  }}
                >
                  Save
                </button>

                <button
                  className="cancel-btn"
                 onClick={() => {
                    setEditingUser(null);
                    setEditForm({ name: "", email: "" });
                  }}
                >
                  Cancel
                </button>
              </div>

            </div>
          ) : (
            <>
              <div key={u.id} className="user-card">

                <div className="user-left">
                  <div className="user-name-row">
                    <p className="user-name">{u.name}</p>
                    <span className={`role-badge ${u.role.toLowerCase()}`}>
                      {u.role}
                    </span>
                  </div>
                  <p className="user-email">{u.email}</p>
                </div>

                <div className="user-right">
                  <button
                    className="edit-btn"
                    onClick={() => {
                      setEditingUser(u.id);
                      setEditForm({
                        name: u.name,
                        email: u.email
                      });
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteUser(u.id).then(loadUsers)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default EventRequests;