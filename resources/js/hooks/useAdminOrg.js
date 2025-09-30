import { useState, useEffect,useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export function useOrganisateurs() {
  const [organisateurs, setOrganisateurs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext);

  // Fetch all organisateurs
  const fetchOrganisateurs = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/organisateurs?administrateur_id=${user.id}`);
      if (!res.ok) throw new Error(`Erreur serveur (${res.status})`);
      const data = await res.json();
      setOrganisateurs(data);
    } catch (err) {
      console.error("Erreur fetch organisateurs :", err);
      setError("Impossible de charger les organisateurs");
    } finally {
      setLoading(false);
    }
  };

  // Add organisateur
   const createOrganisateur = async (formData) => {
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error(`Erreur serveur (${res.status})`);
      const newUser = await res.json();

      setOrganisateurs((prev) => [...prev, newUser]);
      return newUser;
    } catch (err) {
      console.error("Erreur lors de l’ajout :", err);
      throw err;
    }
  };

  // Update organisateur
  const updateOrganisateur = async (id, updatedUser) => {
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      if (!res.ok) throw new Error("Erreur mise à jour organisateur");

      const newUser = await res.json();
      setOrganisateurs((prev) =>
        prev.map((u) => (u.id === id ? newUser : u))
      );
      return newUser;
    } catch (err) {
      console.error("Erreur update organisateur :", err);
      throw err;
    }
  };

  // Delete organisateur
  const deleteOrganisateur = async (id) => {
    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erreur suppression organisateur");
      setOrganisateurs((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Erreur delete organisateur :", err);
      throw err;
    }
  };

  useEffect(() => {
    fetchOrganisateurs();
  }, []);

  return {
    organisateurs,
    loading,
    error,
    fetchOrganisateurs,
    createOrganisateur,
    updateOrganisateur,
    deleteOrganisateur,
  };
}
