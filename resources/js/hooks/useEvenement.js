import { useState, useEffect } from "react";
import api from "../axios";

export default function useEvenement(adminId = null) {
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Charger les événements (optionnellement filtrés par admin)
  const fetchEvenements = async () => {
    setLoading(true);
    setError(null);
    try {
      const endpoint = adminId
        ? `/evenements?admin_id=${adminId}` // ✅ filtrage admin
        : `/evenements`;

      const res = await api.get(endpoint);
      setEvenements(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur serveur");
    } finally {
      setLoading(false);
    }
  };

  // Charger automatiquement au montage (et quand adminId change)
  useEffect(() => {
    fetchEvenements();
  }, [adminId]);

  return { evenements, loading, error, fetchEvenements };
}
