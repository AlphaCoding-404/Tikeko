import { useState, useEffect } from "react";
import api from "../axios"; // <-- ton fichier axios avec token et baseURL déjà configuré

export const useSuperUsers = () => {
  const [superUsers, setSuperUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Récupérer tous les super users
  const fetchSuperUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/superUsers"); // baseURL déjà inclus
      setSuperUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors du chargement");
    } finally {
      setLoading(false);
    }
  };

  // Créer un super user
  const createSuperUser = async (data) => {
    try {
      const res = await api.post("/superUsers", data);
      setSuperUsers((prev) => [...prev, res.data]);
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la création");
      throw err;
    }
  };

  // Mettre à jour un super user
  const updateSuperUser = async (id, data) => {
    try {
      const res = await api.put(`/superUsers/${id}`, data);
      setSuperUsers((prev) =>
        prev.map((u) => (u.id === id ? res.data : u))
      );
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la modification");
      throw err;
    }
  };

  // Supprimer un super user
  const deleteSuperUser = async (id) => {
    try {
      await api.delete(`/superUsers/${id}`);
      setSuperUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la suppression");
      throw err;
    }
  };

  useEffect(() => {
    fetchSuperUsers();
  }, []);

  return {
    superUsers,
    loading,
    error,
    fetchSuperUsers,
    createSuperUser,
    updateSuperUser,
    deleteSuperUser,
  };
};
