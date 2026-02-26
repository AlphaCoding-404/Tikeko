import { useState, useEffect } from "react";

export function usePayments(adminId = null) {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger la liste des paiements
  useEffect(() => {
    let url = "/api/payments";
    if (adminId) url += `?administrateur_id=${adminId}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setPayments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur lors du chargement des paiements :", err);
        setLoading(false);
      });
  }, [adminId]);

  // 🗑️ Supprimer un paiement
  const deletePayment = async (id) => {
    try {
      const res = await fetch(`/api/payments/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Échec de la suppression");
      }

      // Mise à jour du state local
      setPayments((prev) => prev.filter((p) => p.id !== id));

      console.log("Paiement supprimé avec succès !");
      return true;
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
      return false;
    }
  };

  return { payments, loading, setPayments, deletePayment };
}
