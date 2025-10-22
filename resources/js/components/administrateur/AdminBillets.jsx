import React, { useState, useContext, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import useUserEvenement from "../../hooks/useUserEvenement";
import { useAdminBillet } from "../../hooks/useAdminBillet";

export default function AdminBillet() {
  const { user } = useContext(AuthContext);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const { evenements, loading: loadingEvents } = useUserEvenement(user?.id);
  const { billets, loading: loadingBillets, deleteBillet } = useAdminBillet(selectedEvent?.id);

  useEffect(() => {
    if (evenements.length > 0 && !selectedEvent) setSelectedEvent(evenements[0]);
  }, [evenements]);

  const confirmDelete = (ticket) => {
    setTicketToDelete(ticket);
    setShowConfirmModal(true);
  };

  const handleDelete = async () => {
    if (!ticketToDelete) return;
    try {
      await deleteBillet(ticketToDelete.id);
      setShowConfirmModal(false);
      setSuccessMessage(`✅ Billet ${ticketToDelete.qr_code} supprimé avec succès !`);
      setTicketToDelete(null);

      // Masquer le message après 3 secondes
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Erreur de suppression :", error);
      alert("Une erreur est survenue lors de la suppression.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 p-6 relative">
      <h1 className="text-xl font-bold mb-6">🎟️ Gestion des billets</h1>

      {/* Message succès flottant */}
      {successMessage && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50 animate-fade-in-out">
          {successMessage}
        </div>
      )}

      {/* Sélecteur d’événement */}
      <div className="mb-4">
        <label className="block text-sm mb-2">Filtrer par événement</label>
        <select
          className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          value={selectedEvent?.id || ""}
          onChange={(e) =>
            setSelectedEvent(
              evenements.find((ev) => ev.id === parseInt(e.target.value))
            )
          }
        >
          {evenements.map((event) => (
            <option key={event.id} value={event.id}>
              {event.titre} — {event.dateEvenement}
            </option>
          ))}
        </select>
      </div>

      {/* Table des billets */}
      {loadingEvents || loadingBillets ? (
        <p className="text-gray-400">Chargement...</p>
      ) : selectedEvent ? (
        billets.length > 0 ? (
          <div className="overflow-x-auto rounded-lg shadow border border-gray-800">
            <table className="w-full bg-gray-900">
              <thead>
                <tr className="border-b border-gray-700 text-gray-300">
                  <th className="p-3 text-left">Code</th>
                  <th className="p-3 text-left">Client</th>
                  <th className="p-3 text-left">Type</th>
                  <th className="p-3 text-left">État</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {billets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="border-b border-gray-800 hover:bg-gray-800/50 transition"
                  >
                    <td className="p-3">{ticket.qr_code}</td>
                    <td className="p-3">
                      {ticket.client
                        ? `${ticket.client.prenom} ${ticket.client.nom}`
                        : "—"}
                    </td>
                    <td className="p-3">{ticket.evenement?.tarif?.type || "N/A"}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          ticket.etat === "utilisé"
                            ? "bg-red-900 text-red-200"
                            : "bg-green-900 text-green-200"
                        }`}
                      >
                        {ticket.etat}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => confirmDelete(ticket)}
                        className="text-red-500 hover:text-red-400 transition"
                        title="Supprimer ce billet"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-400 mt-4">
            Aucun billet disponible pour cet événement.
          </p>
        )
      ) : (
        <p className="text-gray-400">Veuillez sélectionner un événement.</p>
      )}

      {/* Modale de confirmation */}
      {showConfirmModal && ticketToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-80 text-center">
            <h2 className="text-lg font-semibold mb-4">Confirmer la suppression</h2>
            <p className="mb-6">
              Voulez-vous vraiment supprimer le billet{" "}
              <span className="font-medium">{ticketToDelete.qr_code}</span> ?
            </p>
            <div className="flex justify-between gap-4">
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded font-medium"
              >
                Supprimer
              </button>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded font-medium"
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
