import { useState } from "react";
import api from "../axios"; // ton instance axios configurée avec baseURL et headers

export default function usePayment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [tickets, setTickets] = useState([]); // ✅ on stocke plusieurs billets

  const makePayment = async ({ evenement_id, methode, numero, quantite = 1 }) => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");

      const res = await api.post(
        "/payments",
        { evenement_id, methode, numero, quantite }, // on envoie la quantité et le numéro
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // ✅ Mettre à jour le state avec tous les billets créés
      setTickets(res.data.tickets || []);
      setLoading(false);

      // Retourner toutes les infos utiles au composant
      return {
        tickets: res.data.tickets,
        quantite: res.data.quantite,
        montant_total: res.data.montant_total,
        reste: res.data.reste, // ✅ ajout du reste
        message: res.data.message,
      };
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
      return null;
    }
  };

  return { makePayment, loading, error, tickets };
}
