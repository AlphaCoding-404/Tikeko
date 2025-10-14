import React, { useState, useEffect } from "react";
import { Calendar, Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import { useEvenements } from "../../hooks/useAdminEvent";
import ModalVoirEvenement from "./CrudEvenement/ModalVoirEvenement";
import ModalEditEvenement from "./CrudEvenement/ModalEditEvenement";
import ModalDeleteEvenement from "./CrudEvenement/ModalDeleteEvenement";
import ModalAddEvenement from "./CrudEvenement/ModalAddEvenement";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";
import api from "../../AdminAxios";

export default function AdminEvents() {
  const { evenements, loading, addEvenement, updateEvenement, deleteEvenement } = useEvenements();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [organisateurs, setOrganisateurs] = useState([]);
  const [tarifs, setTarifs] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get("/organisateurs-tous")
      .then(res => setOrganisateurs(res.data))
      .catch(err => console.error(err));

    api.get("/tarifs")
      .then(res => setTarifs(res.data))
      .catch(err => console.error(err));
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

  const handleAddEvenement = async (formData) => {
    try {
      await addEvenement(formData);
      setIsAddModalOpen(false);
    } catch (error) {
      console.error("Erreur lors de l'ajout de l'événement", error);
    }
  };

  const handleUpdateEvenement = async (id, updatedData) => {
    try {
      await updateEvenement(id, updatedData);
    } catch (error) {
      console.error("Erreur lors de la mise à jour de l'événement", error);
    }
  };

  const handleDeleteEvenement = async (id) => {
    try {
      await deleteEvenement(id);
    } catch (error) {
      console.error("Erreur lors de la suppression de l'événement", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "text-green-400 bg-green-900/20";
      case "draft": return "text-yellow-400 bg-yellow-900/20";
      case "cancelled": return "text-red-400 bg-red-900/20";
      default: return "text-gray-400 bg-gray-900/20";
    }
  };

  if (loading) return <p className="text-gray-400">Chargement...</p>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gestion des Événements</h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouvel Événement
        </button>
      </div>

      {/* Tableau des événements */}
      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800 overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="pb-3 text-gray-400">Événement</th>
              <th className="pb-3 text-gray-400">Date</th>
              <th className="pb-3 text-gray-400">Lieu</th>
              <th className="pb-3 text-gray-400">Staff</th>
              <th className="pb-3 text-gray-400">Statut</th>
              <th className="pb-3 text-gray-400">Places</th>
              <th className="pb-3 text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {evenements.map((event) => (
              <tr key={event.id} className="border-b border-gray-800">
                <td className="py-4 text-white">{event.titre}</td>
                <td className="py-4 text-gray-300">{event.dateEvenement}</td>
                <td className="py-4 text-gray-300">{event.lieu}</td>
                <td
                  className="py-4 text-gray-300"
                  title={event.staff.map((s) => `${s.nom} ${s.prenom}`).join(", ")}
                >
                  {event.staff.length > 5
                    ? `${event.staff
                      .slice(0, 5)
                      .map((s) => `${s.nom} ${s.prenom}`)
                      .join(", ")} et ${event.staff.length - 5} autres`
                    : event.staff.map((s) => `${s.nom} ${s.prenom}`).join(", ")}
                </td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(event.etat)}`}>
                    {event.etat}
                  </span>
                </td>
                <td className="py-4 text-gray-300">{event.nombre_de_place}</td>
                <td className="py-4 flex space-x-2">
                  <button onClick={() => openModal("voir", event)} className="p-1 text-gray-400 hover:text-blue-400">
                    <Eye size={16} />
                  </button>
                  <button onClick={() => openModal("edit", event)} className="p-1 text-gray-400 hover:text-yellow-400">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => openModal("delete", event)} className="p-1 text-gray-400 hover:text-red-400">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modales */}
      {modalType === "voir" && selectedEvent && (
        <ModalVoirEvenement event={selectedEvent} onClose={closeModal} />
      )}
      {modalType === "edit" && selectedEvent && (
        <ModalEditEvenement
          event={selectedEvent}
          onClose={closeModal}
          onSave={(updated) => handleUpdateEvenement(selectedEvent.id, updated)}
          organisateurs={organisateurs}
          tarifs={tarifs}
        />
      )}
      {modalType === "delete" && selectedEvent && (
        <ModalDeleteEvenement
          event={selectedEvent}
          onClose={closeModal}
          onDelete={handleDeleteEvenement}
        />
      )}
      {isAddModalOpen && (
        <ModalAddEvenement
          onClose={closeModal}
          onAdd={handleAddEvenement}
          organisateurs={organisateurs}
          tarifs={tarifs}
        />
      )}
    </div>
  );
}
