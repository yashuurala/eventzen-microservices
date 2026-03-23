import API from "./axiosConfig";

const BASE_URL = "http://localhost:8082/api";

export const getVendors = async () => {
  return await API.get(`${BASE_URL}/vendors`);
};

export const createVendor = async (data) => {
  return await API.post(`${BASE_URL}/vendors`, data);
};

export const updateVendor = async (id, data) => {
  return await API.put(`${BASE_URL}/vendors/${id}`, data);
};

export const deleteVendor = async (id) => {
  return await API.delete(`${BASE_URL}/vendors/${id}`);
};