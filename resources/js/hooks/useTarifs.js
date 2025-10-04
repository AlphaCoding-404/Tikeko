import { useState, useEffect } from "react";
import api from "../axios";

export function useTarifs() {
  const [tarifs, setTarifs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Récupération des tarifs
  const fetchTarifs = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tarifs");
      console.log("Tarifs reçus :", res.data); // debug
      setTarifs(Array.isArray(res.data) ? res.data : []);
      setError(null);
    } catch (err) {
      console.error("Erreur fetch tarifs :", err);
      setError(err.message || "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  // Ajout
  const addTarif = async (data) => {
    const res = await api.post("/tarifs", data);
    setTarifs((prev) => [...prev, res.data]);
  };

  // Update
  const updateTarif = async (id, data) => {
    const res = await api.put(`/tarifs/${id}`, data);
    setTarifs((prev) => prev.map((t) => (t.id === id ? res.data : t)));
  };

  // Suppression
  const deleteTarif = async (id) => {
    await api.delete(`/tarifs/${id}`);
    setTarifs((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    fetchTarifs();
  }, []);

  return { tarifs, loading, error, fetchTarifs, addTarif, updateTarif, deleteTarif };
}
