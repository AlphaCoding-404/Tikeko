import { useState, useEffect } from "react";
import api from "../AdminAxios";

export function useAdminBillet(eventId = null) {
  const [billets, setBillets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Charger les billets d’un événement donné
  const fetchBillets = async () => {
    if (!eventId) return; // aucun événement sélectionné
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/admin/billets?evenement_id=${eventId}`);
      setBillets(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur serveur lors du chargement des billets");
    } finally {
      setLoading(false);
    }
  };

  // Supprimer un billet
  const deleteBillet = async (id) => {
    try {
      await api.delete(`/billets/${id}`);
      setBillets((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      throw err; // géré dans le composant
    }
  };

  // Recharger automatiquement quand eventId change
  useEffect(() => {
    fetchBillets();
  }, [eventId]);

  return { billets, loading, error, fetchBillets, deleteBillet };
}
