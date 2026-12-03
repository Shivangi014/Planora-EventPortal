
import axios from "axios";

const api = axios.create({
  baseURL: "https://planora-event-api-b2ctgaa7ajf7d6f8.centralindia-01.azurewebsites.net/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
