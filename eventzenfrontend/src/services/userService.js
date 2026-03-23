import API from "./axiosConfig";

const BASE_URL = "http://localhost:8080/api";

export const registerUser = async (data) => {
  try {
    return await API.post(`${BASE_URL}/auth/register`, data);
  } catch (error) {
    console.error("Registration failed", error);
    alert("Registration failed");
  }
};

export const loginUser = async (data) => {
  try {
    return await API.post(`${BASE_URL}/auth/login`, data);
  } catch (error) {
    console.error("Login failed", error);
    alert("Invalid credentials");
  }
};

export const getUsers = () => API.get(`${BASE_URL}/users`);

export const updateProfile = async (id, data) => {
  return await API.put(`${BASE_URL}/users/profile/${id}`, data);
};

export const deleteUser = (id) => API.delete(`/users/${id}`);

export const updateUser = (id, data) => API.put(`/users/${id}`, data);