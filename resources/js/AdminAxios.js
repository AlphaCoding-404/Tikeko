// axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://dat-hybrid-summary-pubmed.trycloudflare.com/api", // ton backend Laravel
  headers: {
    "Accept": "application/json",
  },
});

export default api;