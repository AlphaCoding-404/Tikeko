import React from "react";
import { usePayments } from "../../hooks/useAdminPayement";

export default function AdminPayments() {
  const { payments, loading } = usePayments();

  if (loading) return <p className="text-white p-4">Chargement des paiements...</p>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gestion des Paiements</h2>
      </div>

      {/* Tableau des paiements */}
      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800 overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="pb-3 text-gray-400">Type</th>
              <th className="pb-3 text-gray-400">Billet (QR Code)</th>
              <th className="pb-3 text-gray-400">Référence</th>
              <th className="pb-3 text-gray-400">Événement</th>
              <th className="pb-3 text-gray-400">Client</th>
              <th className="pb-3 text-gray-400">Montant</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="py-4 text-white">{p.type}</td>
                <td className="py-4 text-gray-300">{p.billet_qr}</td>
                <td className="py-4 text-gray-300">{p.reference}</td>
                <td className="py-4 text-gray-300">{p.evenement}</td>
                <td className="py-4 text-gray-300">{p.client}</td>
                <td className="py-4 text-gray-300">{p.montant}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
