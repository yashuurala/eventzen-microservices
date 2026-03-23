import API from "./axiosConfig";

const BASE_URL = "http://localhost:8081/api";

export const getEventRequests = () =>
  API.get(`${BASE_URL}/event-requests`);

export const approveRequest = (id) =>
  API.put(`${BASE_URL}/event-requests/${id}/approve`);

export const rejectRequest = (id) =>
  API.put(`${BASE_URL}/event-requests/${id}/reject`);

export const getUserRequests = (userId) =>
  API.get(`${BASE_URL}/event-requests/user/${userId}`);

export const createEventRequest = (data) =>
  API.post(`${BASE_URL}/event-requests`, data);