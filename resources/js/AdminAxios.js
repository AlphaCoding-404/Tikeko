// axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.137.1:8000", // ton backend Laravel
  headers: {
    "Accept": "application/json",
  },
});

export default api;