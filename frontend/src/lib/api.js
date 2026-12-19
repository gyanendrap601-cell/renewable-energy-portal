
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Household APIs
export const getHouseholds = async () => {
  const response = await API.get("/api/households/");
  return response.data;
};

export const addHousehold = async (householdData) => {
  const response = await API.post("/api/households/", householdData);
  return response.data;
};

export const deleteHousehold = async (householdId) => {
  const response = await API.delete(`/api/households/${householdId}`);
  return response.data;
};

// Energy record APIs
export const getEnergyRecords = async () => {
  const response = await API.get("/api/energy-records/");
  return response.data;
};

export const addEnergyRecord = async (recordData) => {
  const response = await API.post("/api/energy-records/", recordData);
  return response.data;
};

export const deleteEnergyRecord = async (recordId) => {
  const response = await API.delete(`/api/energy-records/${recordId}`);
  return response.data;
};

export default API;
