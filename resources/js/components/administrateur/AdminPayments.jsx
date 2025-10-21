import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import useEvenement from "../../hooks/useEvenement";
import { usePayments } from "../../hooks/useAdminPayement";
import { Trash2, CheckCircle2 } from "lucide-react";

export default function AdminPayments() {
  const { user } = useContext(AuthContext);
  const { evenements, loading: loadingEvents } = useEvenement();
  const { payments, loading, deletePayment } = usePayments(user?.id);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [paymentToDelete, setPaymentToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState(""); // ✅ message de succès

  const itemsPerPage = 10;

  // Filtrage
  const filteredPayments = payments.filter((p) => {
    let matchEvent = true;
    let matchDate = true;

    if (selectedEvent?.id) {
      matchEvent = p.evenements.some(
        (ev) => ev.id === parseInt(selectedEvent.id)
      );
    }

    if (startDate) {
      matchDate = new Date(p.date_de_payment) >= new Date(startDate);
    }

    if (endDate) {
      matchDate = matchDate && new Date(p.date_de_payment) <= new Date(endDate);
    }

    return matchEvent && matchDate;
  });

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

  const handleDeleteClick = (payment) => {
    setPaymentToDelete(payment);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    if (paymentToDelete) {
      await deletePayment(paymentToDelete.id);
      setShowModal(false);
      setPaymentToDelete(null);

      // ✅ afficher le message de succès
      setSuccessMessage("Paiement supprimé avec succès !");
      setTimeout(() => setSuccessMessage(""), 3000); // disparaît après 3 sec
    }
  };


  const formatCurrency = (amount) =>
    Number(amount).toLocaleString("fr-FR") + " MGA";

  if (loading || loadingEvents)
    return <p className="text-white p-4">Chargement des paiements...</p>;

  return (
    <div className="space-y-6 relative">
      {/* ✅ Message de succès */}
      {successMessage && (
        <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2 z-50">
          <CheckCircle2 size={18} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Filtres */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
        <h2 className="text-2xl font-bold text-white">Gestion des Paiements</h2>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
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

      {/* Tableau */}
      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800 overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="pb-3 text-gray-400">Type</th>
              <th className="pb-3 text-gray-400">Événements</th>
              <th className="pb-3 text-gray-400">Date de Paiement</th>
              <th className="pb-3 text-gray-400">Client</th>
              <th className="pb-3 text-gray-400">Reste</th>
              <th className="pb-3 text-gray-400">Montant Total</th>
              <th className="pb-3 text-gray-400">Statut</th>
              <th className="pb-3 text-gray-400 text-center">Action</th>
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
                  <td className="py-4 text-gray-300">
                    {p.evenements.map((ev) => ev.titre).join(", ")}
                  </td>
                  <td className="py-4 text-gray-300">
                    {new Date(p.date_de_payment).toLocaleDateString()}
                  </td>
                  <td className="py-4 text-gray-300">{p.client}</td>
                  <td className="py-4 text-gray-300">{formatCurrency(p.reste)}</td>
                  <td className="py-4 text-gray-300">
                    {formatCurrency(p.montant_total)}
                  </td>
                  <td className="py-4 text-gray-300">{p.statut}</td>
                  <td className="py-4 text-center">
                    <button
                      onClick={() => handleDeleteClick(p)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-700">
              <td colSpan="5" className="py-4 text-right text-white font-bold">
                Total :
              </td>
              <td className="py-4 text-gray-300 font-bold">
                {formatCurrency(
                  filteredPayments.reduce(
                    (sum, p) => sum + Number(p.montant_total || 0),
                    0
                  )
                )}
              </td>
              <td colSpan="2"></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Pagination */}
      {filteredPayments.length > itemsPerPage && (
        <div className="flex justify-center items-center space-x-4 mt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg disabled:opacity-50"
          >
            Précédent
          </button>
          <span className="text-white">
            Page {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      )}

      {/* 🧾 Modale de confirmation */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-gray-800 text-white p-6 rounded-xl shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Confirmation
            </h3>
            <p className="text-gray-300 text-center mb-6">
              Voulez-vous vraiment supprimer ce paiement ?
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-white"
              >
                Oui, supprimer
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
