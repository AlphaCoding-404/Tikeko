import { useState, useEffect } from "react";
import { getBilletsUtilisesByAdmin } from "../billetAdminService";

export const useBilletsUtilises = (adminId, refreshInterval = 10000) => {
  const [billets, setBillets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalMontants, setTotalMontants] = useState(0);

  useEffect(() => {
    if (!adminId) return;

    const fetchBillets = async () => {
      setLoading(true);
      try {
        const data = await getBilletsUtilisesByAdmin(adminId);

        // Ajouter le montant à chaque billet
        const billetsAvecMontant = data?.map(b => ({
          ...b,
          montant: b.evenement?.tarif?.montant || 0
        })) || [];

        setBillets(billetsAvecMontant);

        const total = billetsAvecMontant.reduce((sum, b) => sum + b.montant, 0);
        setTotalMontants(total);

      } catch (error) {
        console.error("Erreur fetch billets utilisés :", error);
        setBillets([]);
        setTotalMontants(0);
      } finally {
        setLoading(false);
      }
    };

    // 🔹 première récupération immédiate
    fetchBillets();

  }, [adminId, refreshInterval]);

  return { billets, totalMontants, loading };
};
