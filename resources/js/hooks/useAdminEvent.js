import { useState, useEffect, useContext } from "react";
import api from "../AdminAxios";
import { AuthContext } from "../context/AuthContext";

export function useEvenements() {
  const { user } = useContext(AuthContext);
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Récupérer tous les événements d’un admin avec staff
  const fetchEvenements = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const { data } = await api.get("/api/AdminEvenements", {
        params: { admin_id: user.id },
      });
      setEvenements(data);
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

  // 🔹 Ajouter un événement avec staff
  const addEvenement = async (formData) => {
    try {
      const { data } = await api.post("/api/AdminEvenements", formData, {
        headers: { Accept: "application/json" },
      });
      setEvenements(prev => [...prev, data]);
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  // 🔹 Mettre à jour un événement
  const updateEvenement = async (id, formData) => {
    try {
      // Pour PUT avec FormData, Laravel nécessite _method=PUT
      formData.append("_method", "PUT");

      const { data } = await api.post(`/api/AdminEvenements/${id}`, formData, {
        headers: { Accept: "application/json" },
      });

      setEvenements(prev => prev.map(e => (e.id === id ? data : e)));
    } catch (err) {
      console.error("Erreur lors de la mise à jour de l’événement", err.response?.data || err);
    }
  };


  // 🔹 Supprimer un événement
  const deleteEvenement = async (id) => {
    try {
      await api.delete(`/api/AdminEvenements/${id}`);
      setEvenements(prev => prev.filter(e => e.id !== id));
    } catch (error) {
      console.error("Erreur lors de la suppression de l’événement", error);
    }
  };

  return { evenements, loading, addEvenement, updateEvenement, deleteEvenement };
}
