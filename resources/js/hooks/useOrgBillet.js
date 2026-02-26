import { useState, useEffect } from "react";
import { getBilletsByEvent } from "../billetService";

export const useBillets = (eventId) => {
  const [billets, setBillets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!eventId) return;

    const fetchBillets = async () => {
      setLoading(true);
      try {
        const data = await getBilletsByEvent(eventId);
        setBillets(data || []);
      } catch (error) {
        setBillets([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBillets();
  }, [eventId]);

  return { billets, loading };
};
