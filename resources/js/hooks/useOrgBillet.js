import { useState, useEffect } from "react";
import { getOrganisateurEvents } from "../evenementService";

export const useBillets = (eventId) => {
  const [billets, setBillets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!eventId) return; // si pas d'événement sélectionné
    const fetchBillets = async () => {
      try {
        setLoading(true);
        const response = await getOrganisateurEvents.get(`/evenement/${eventId}/billets`);
        setBillets(response.data.data || []); // selon la structure API
      } catch (err) {
        console.error("Erreur fetch billets :", err);
        setBillets([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBillets();
  }, [eventId]);

  return { billets, loading };
};
