import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import useEvenement from "../../hooks/useEvenement";
import { usePayments } from "../../hooks/useAdminPayement";

export default function AdminPayments() {
  const { user } = useContext(AuthContext);
  const { evenements, loading: loadingEvents } = useEvenement();

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  // Passer l'id de l'utilisateur connecté pour récupérer seulement ses événements
  const { payments, loading, setPayments } = usePayments(user?.id);

  // Filtrer par événement et intervalle de dates
  const filteredPayments = payments.filter((p) => {
    let matchEvent = true;
    let matchDate = true;

    if (selectedEvent?.id) {
      matchEvent = p.evenement_id === parseInt(selectedEvent.id);
    }

    if (startDate) {
      matchDate = new Date(p.date_de_payment) >= new Date(startDate);
    }

    if (endDate) {
      matchDate = matchDate && new Date(p.date_de_payment) <= new Date(endDate);
    }

    return matchEvent && matchDate;
  });

  // Pagination
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);

  const handleEventChange = (e) => {
    const eventId = e.target.value;
    setSelectedEvent(eventId ? { id: eventId } : null);
    setCurrentPage(1);
  };

  const handlePrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  const formatCurrency = (amount) =>
    Number(amount).toLocaleString("fr-FR") + " MGA";

  if (loading || loadingEvents)
    return <p className="text-white p-4">Chargement des paiements...</p>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <h2 className="text-2xl font-bold text-white">Gestion des Paiements</h2>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          {/* Filtre par événement */}
          <select
            className="bg-gray-800 text-white border border-gray-700 rounded-lg p-2"
            value={selectedEvent?.id || ""}
            onChange={handleEventChange}
          >
            <option value="">Tous les événements</option>
            {evenements.map((evt) => (
              <option key={evt.id} value={evt.id}>
                {evt.titre}
              </option>
            ))}
          </select>

          {/* Filtre par dates */}
          <input
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-gray-800 text-white border border-gray-700 rounded-lg p-2"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-gray-800 text-white border border-gray-700 rounded-lg p-2"
          />
        </div>
      </div>

      {/* Tableau des paiements */}
      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800 overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="pb-3 text-gray-400">Type</th>
              <th className="pb-3 text-gray-400">Billet (QR Code)</th>
              <th className="pb-3 text-gray-400">Date de Paiement</th>
              <th className="pb-3 text-gray-400">Référence</th>
              <th className="pb-3 text-gray-400">Événement</th>
              <th className="pb-3 text-gray-400">Client</th>
              <th className="pb-3 text-gray-400">Montant</th>
            </tr>
          </thead>
          <tbody>
            {paginatedPayments.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-gray-400 py-4">
                  Aucun paiement trouvé.
                </td>
              </tr>
            ) : (
              paginatedPayments.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-gray-800 hover:bg-gray-800/50"
                >
                  <td className="py-4 text-white">{p.type}</td>
                  <td className="py-4 text-gray-300">{p.billet_qr}</td>
                  <td className="py-4 text-gray-300">
                    {new Date(p.date_de_payment).toLocaleDateString()}
                  </td>
                  <td className="py-4 text-gray-300">{p.reference}</td>
                  <td className="py-4 text-gray-300">{p.evenement}</td>
                  <td className="py-4 text-gray-300">{p.client}</td>
                  <td className="py-4 text-gray-300">{formatCurrency(p.montant)}</td>
                </tr>
              ))
            )}
          </tbody>
          {/* Total */}
          <tfoot>
            <tr className="border-t border-gray-700">
              <td colSpan="6" className="py-4 text-right text-white font-bold">
                Total :
              </td>
              <td className="py-4 text-gray-300 font-bold">
                {formatCurrency(
                  filteredPayments.reduce(
                    (sum, p) => sum + Number(p.montant || 0),
                    0
                  )
                )}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Pagination */}
      {filteredPayments.length > itemsPerPage && (
        <div className="flex justify-center items-center space-x-4 mt-4">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg disabled:opacity-50"
          >
            Précédent
          </button>
          <span className="text-white">
            Page {currentPage} / {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      )}
    </div>
  );
}
