// axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://foilable-imbricative-leota.ngrok-free.dev/api", // ton backend Laravel
  headers: {
    "Accept": "application/json",
  },
});

export default api;