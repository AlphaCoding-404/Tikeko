// axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://recette.inovatic.mg/api", // ton backend Laravel
  headers: {
    "Accept": "application/json",
  },
});

export default api;