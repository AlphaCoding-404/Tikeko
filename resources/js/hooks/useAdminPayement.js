import { useState, useEffect } from "react";

export function usePayments(adminId = null) {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return { payments, loading, setPayments };
}
