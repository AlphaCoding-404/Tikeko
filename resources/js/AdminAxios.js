// axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://large-touring-sage-classroom.trycloudflare.com/api", // ton backend Laravel
  headers: {
    "Accept": "application/json",
  },
});

export default api;