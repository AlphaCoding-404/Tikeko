import React, { useState, useEffect } from "react";
import { Calendar, Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import ModalVoirEvenement from "./CrudEvenement/ModalVoirEvenement";
import ModalEditEvenement from "./CrudEvenement/ModalEditEvenement";
import ModalDeleteEvenement from "./CrudEvenement/ModalDeleteEvenement";
import ModalAddEvenement from "./CrudEvenement/ModalAddEvenement";
import { useSuperEvents } from "../../hooks/useSuperEvents";
import api from "../../AdminAxios";

export default function AdminEvents() {
  const { evenements, loading, addEvenement, updateEvenement, deleteEvenement } =
    useSuperEvents();

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [organisateurs, setOrganisateurs] = useState([]);
  const [tarifs, setTarifs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    api.get("/organisateurs-tous")
      .then((res) => setOrganisateurs(res.data))
      .catch((err) => console.error(err));

    api.get("/tarifs")
      .then((res) => setTarifs(res.data))
      .catch((err) => console.error(err));
  }, []);

  const openModal = (type, event) => {
    setSelectedEvent(event);
    setModalType(type);
  };

  const closeModal = () => {
    setSelectedEvent(null);
    setModalType(null);
    setIsAddModalOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-green-400 bg-green-900/20";
      case "inactif":
        return "text-red-400 bg-red-900/20";
      default:
        return "text-gray-400 bg-gray-900/20";
    }
  };

  if (loading) return <p className="text-gray-400">Chargement...</p>;

  // Pagination
  const totalPages = Math.ceil(evenements.length / itemsPerPage);
  const paginatedEvents = evenements.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gestion des Événements</h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg flex items-center hover:opacity-90 transition"
        >
          <Plus size={20} className="mr-2" />
          Nouvel Événement
        </button>
      </div>

      {/* Tableau des événements */}
      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800 overflow-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-700 text-gray-400 text-sm uppercase">
              <th className="pb-3 min-w-[180px]">Événement</th>
              <th className="pb-3 min-w-[120px] whitespace-nowrap">Date</th>
              <th className="pb-3 min-w-[140px] whitespace-nowrap">Lieu</th>
              <th className="pb-3 min-w-[250px]">Staff</th>
              <th className="pb-3 min-w-[100px]">Statut</th>
              <th className="pb-3 min-w-[80px] text-center">Places</th>
              <th className="pb-3 min-w-[150px]">Administrateur</th>
              <th className="pb-3 min-w-[120px] text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(paginatedEvents) && paginatedEvents.length > 0 ? (
              paginatedEvents.map((event) => (
                <tr
                  key={event.id}
                  className="border-b border-gray-800 hover:bg-gray-800/40 transition"
                >
                  <td className="py-3 text-white truncate">{event.titre}</td>
                  <td className="py-3 text-gray-300 whitespace-nowrap">
                    {event.dateEvenement}
                  </td>
                  <td className="py-3 text-gray-300 whitespace-normal break-words max-w-[120px]">
                    {event.lieu}
                  </td>
                  <td
                    className="py-3 text-gray-300 whitespace-normal break-words max-w-[250px]"
                    title={
                      Array.isArray(event.staff)
                        ? event.staff.map((s) => `${s.nom} ${s.prenom}`).join(", ")
                        : ""
                    }
                  >
                    {Array.isArray(event.staff)
                      ? event.staff.length > 5
                        ? `${event.staff
                            .slice(0, 5)
                            .map((s) => `${s.nom} ${s.prenom}`)
                            .join(", ")} et ${event.staff.length - 5} autres`
                        : event.staff
                            .map((s) => `${s.nom} ${s.prenom}`)
                            .join(", ")
                      : ""}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        event.etat
                      )}`}
                    >
                      {event.etat}
                    </span>
                  </td>
                  <td className="py-3 text-gray-300 text-center">
                    {event.nombre_de_place}
                  </td>
                  <td className="py-3 text-gray-300 truncate">
                    {event.administrateur?.prenom} {event.administrateur?.nom}
                  </td>
                  <td className="py-3 flex justify-center space-x-2">
                    <button
                      onClick={() => openModal("voir", event)}
                      className="p-1 text-gray-400 hover:text-blue-400"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => openModal("edit", event)}
                      className="p-1 text-gray-400 hover:text-yellow-400"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => openModal("delete", event)}
                      className="p-1 text-gray-400 hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center text-gray-400 py-4">
                  Aucun événement trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-end items-center space-x-2 mt-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700 disabled:opacity-50"
          >
            Précédent
          </button>
          <span className="text-gray-400">
            {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700 disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      </div>

      {/* Modales */}
      {modalType === "voir" && selectedEvent && (
        <ModalVoirEvenement event={selectedEvent} onClose={closeModal} />
      )}
      {modalType === "edit" && selectedEvent && (
        <ModalEditEvenement
          event={selectedEvent}
          onClose={closeModal}
          onSave={(updated) => updateEvenement(selectedEvent.id, updated)}
          organisateurs={organisateurs}
          tarifs={tarifs}
        />
      )}
      {modalType === "delete" && selectedEvent && (
        <ModalDeleteEvenement
          event={selectedEvent}
          onClose={closeModal}
          onDelete={(id) => deleteEvenement(id)}
        />
      )}
      {isAddModalOpen && (
        <ModalAddEvenement
          onClose={closeModal}
          onAdd={(data) => addEvenement(data)}
          organisateurs={organisateurs}
          tarifs={tarifs}
        />
      )}
    </div>
  );
}
