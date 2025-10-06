import { useState, useEffect } from "react";
import api from "../AdminAxios";

export function useSuperEvents() {
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Récupérer tous les événements
  const fetchEvenements = async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/superEvents");
      const apiData = response.data;

      console.log("API superEvents =>", apiData);

      // S'assurer que evenements est toujours un tableau
      if (Array.isArray(apiData)) {
        setEvenements(apiData);
      } else if (Array.isArray(apiData.evenements)) {
        setEvenements(apiData.evenements);
      } else {
        setEvenements([]);
        console.warn("Structure inattendue de l'API superEvents:", apiData);
      }

    } catch (error) {
      console.error("Erreur de chargement des événements", error);
      setEvenements([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvenements();
  }, []);

  // 🔹 Ajouter un événement
  const addEvenement = async (formData) => {
    try {
      const response = await api.post("/api/superEvents", formData, {
        headers: { Accept: "application/json" },
      });
      const newEvent = response.data;
      setEvenements(prev => [...prev, newEvent]);
    } catch (err) {
      console.error("Erreur lors de l'ajout d'un événement:", err.response?.data || err);
    }
  };

  // 🔹 Mettre à jour un événement
  const updateEvenement = async (id, formData) => {
    try {
      let updatedEvent;

      if (formData instanceof FormData) {
        formData.append("_method", "PUT");
        const res = await api.post(`/api/superEvents/${id}`, formData, {
          headers: { Accept: "application/json" },
        });
        updatedEvent = res.data;
      } else {
        const res = await api.put(`/superEvents/${id}`, formData, {
          headers: { Accept: "application/json" },
        });
        updatedEvent = res.data;
      }

      setEvenements(prev => prev.map(e => (e.id === id ? updatedEvent : e)));
    } catch (err) {
      console.error("Erreur lors de la mise à jour de l’événement", err.response?.data || err);
    }
  };

  // 🔹 Supprimer un événement
  const deleteEvenement = async (id) => {
    try {
      await api.delete(`/api/superEvents/${id}`);
      setEvenements(prev => prev.filter(e => e.id !== id));
    } catch (error) {
      console.error("Erreur lors de la suppression de l’événement", error);
    }
  };

  return { evenements, loading, fetchEvenements, addEvenement, updateEvenement, deleteEvenement };
}
