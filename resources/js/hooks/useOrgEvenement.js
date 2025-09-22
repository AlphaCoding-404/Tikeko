import { useState, useEffect } from "react";
import { getOrganisateurEvents } from "../evenementService";

export const useEvents = (userId) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const data = await getOrganisateurEvents(userId);
        setEvents(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [userId]);

  return { events, loading };
};
