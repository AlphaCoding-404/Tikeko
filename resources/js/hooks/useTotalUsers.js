// hooks/useTotalUsers.js
import { useState, useEffect } from "react";
import api from "../axios"; // ton instance axios

export const useTotalUsers = () => {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTotalUsers = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/utilisateurs-nombre"); // endpoint Laravel
        setCount(res.data.count ?? 0);
      } catch (err) {
        console.error("Erreur useTotalUsers:", err);
        setError("Impossible de récupérer le nombre d'utilisateurs.");
        setCount(0);
      } finally {
        setLoading(false);
      }
    };

    fetchTotalUsers();
  }, []);

  return { count, loading, error };
};
