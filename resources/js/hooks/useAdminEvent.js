import { useState, useEffect, useContext } from "react";
import api from "../AdminAxios";
import { AuthContext } from "../context/AuthContext";

export function useEvenements() {
  const { user } = useContext(AuthContext); // utilisateur connecté
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvenements = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data } = await api.get("/api/evenements", {
        params: { admin_id: user.id } // 🔹 envoie l'ID de l'admin
      });

      setEvenements(data); // data contient déjà uniquement les événements de cet admin
    } catch (error) {
      console.error("Erreur de chargement des événements", error);
      setEvenements([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvenements();
  }, [user]);

  const addEvenement = async (payload) => {
    try {
      const { data } = await api.post("/api/evenements", payload);
      if (data.administrateur_id === user.id) {
        setEvenements(prev => [...prev, data]);
      }
    } catch (error) {
      console.error("Erreur lors de l’ajout de l’événement", error);
    }
  };

  const updateEvenement = async (id, payload) => {
    try {
      const { data } = await api.put(`/api/evenements/${id}`, payload);
      if (data.administrateur_id === user.id) {
        setEvenements(prev => prev.map(e => (e.id === id ? data : e)));
      } else {
        setEvenements(prev => prev.filter(e => e.id !== id));
      }
    } catch (error) {
      console.error("Erreur lors de la mise à jour de l’événement", error);
    }
  };

  const deleteEvenement = async (id) => {
    try {
      await api.delete(`/api/evenements/${id}`);
      setEvenements(prev => prev.filter(e => e.id !== id));
    } catch (error) {
      console.error("Erreur lors de la suppression de l’événement", error);
    }
  };

  return { evenements, loading, addEvenement, updateEvenement, deleteEvenement };
}
