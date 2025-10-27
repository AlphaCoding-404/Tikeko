import { useState } from "react";
import axios from "axios";

const API_URL = "https://westminster-webmaster-participation-moved.trycloudflare.com"; // adapter si besoin

export const useBilletValidation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTicket = async (qr_code) => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`${API_URL}/billets/qr/${qr_code}`);
      return res.data.data;
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la récupération du billet");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const validateTicket = async (qr_code) => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.post(`${API_URL}/billets/qr/${qr_code}/validate`);
      return res.data.data;
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la validation du billet");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { fetchTicket, validateTicket, loading, error };
};
