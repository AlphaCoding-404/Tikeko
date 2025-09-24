// axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://10.0.0.49:8000", // ton backend Laravel
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
});

export default api;