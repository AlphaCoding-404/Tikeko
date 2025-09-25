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
      const { data } = await api.get("/api/AdminEvenements", {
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

  useEffect(() => {
    fetchEvenements();
  }, [user]);



 const updateEvenement = async (id, formData) => {
  try {
    const { data } = await api.post(`/api/AdminEvenements/${id}?_method=PUT`, formData, {
      headers: { "Accept": "application/json" },
    });

    // Mettre à jour localement
    if (data.administrateur_id === user.id) {
      setEvenements(prev => prev.map(e => (e.id === id ? data : e)));
    } else {
      setEvenements(prev => prev.filter(e => e.id !== id));
    }
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l’événement", error.response?.data || error);
  }
};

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
