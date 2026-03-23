import API from "./axiosConfig";

const BASE_URL = "http://localhost:8082/api";

export const getVenues = async () => {
  return await API.get(`${BASE_URL}/venues`);
};

export const createVenue = async (data) => {
  return await API.post(`${BASE_URL}/venues`, data);
};

export const updateVenue = async (id, data) => {
  return await API.put(`${BASE_URL}/venues/${id}`, data);
};

export const deleteVenue = async (id) => {
  return await API.delete(`${BASE_URL}/venues/${id}`);
};