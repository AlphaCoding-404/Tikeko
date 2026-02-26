import axios from "axios";

const api = axios.create({
  baseURL: "https://westminster-webmaster-participation-moved.trycloudflare.com/api",
});

// Intercepteur pour attacher le token à chaque requête
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
