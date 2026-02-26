// CE HOOK SERT POUR AVOIR LES EVENEMENT D'UN ADMIN DANS LE COMPOSANT ADMINBILLET.JSX


// src/hooks/useUserEvenement.js
import { useState, useEffect } from "react";
import api from "../AdminAxios";

export default function useUserEvenement(userId = null) {
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEvenements = async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      // 🔥 Endpoint à adapter selon ton backend
      const res = await api.get(`/evenements/participant/${userId}`);
      setEvenements(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur serveur");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvenements();
  }, [userId]);

  return { evenements, loading, error };
}
