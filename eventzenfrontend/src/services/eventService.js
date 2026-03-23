import API from "./axiosConfig";

const BASE_URL = "http://localhost:8081/api";

// EVENTS
export const getEvents = () =>
  API.get(`${BASE_URL}/events`);

export const createEvent = (data) =>
  API.post(`${BASE_URL}/events`, data, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const updateEvent = (id, data) =>
  API.put(`${BASE_URL}/events/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const deleteEvent = (id) =>
  API.delete(`${BASE_URL}/events/${id}`);

// BOOKINGS
export const bookEvent = (data) =>
  API.post(`${BASE_URL}/bookings`, data);

export const getBookings = () =>
  API.get(`${BASE_URL}/bookings`);

export const cancelBooking = (id) =>
  API.put(`${BASE_URL}/bookings/${id}/cancel`);

// APPROVE BOOKING (ADMIN)
export const approveBooking = (id) =>
  API.put(`${BASE_URL}/bookings/${id}/approve`);

// ADD ATTENDEE
export const addAttendee = (bookingId, attendee) =>
  API.post(`${BASE_URL}/bookings/${bookingId}/attendees`, attendee);

// GET ATTENDEES
export const getAttendees = (bookingId) =>
  API.get(`${BASE_URL}/bookings/${bookingId}/attendees`);

