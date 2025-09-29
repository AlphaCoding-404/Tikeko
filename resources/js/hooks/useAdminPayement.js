import { useState, useEffect } from "react";

export function usePayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/payments")
      .then((res) => res.json())
      .then((data) => {
        setPayments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur lors du chargement des paiements :", err);
        setLoading(false);
      });
  }, []);

  return { payments, loading, setPayments };
}
