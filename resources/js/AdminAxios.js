// axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://westminster-webmaster-participation-moved.trycloudflare.com/api", // ton backend Laravel
  headers: {
    "Accept": "application/json",
  },
});

export default api;