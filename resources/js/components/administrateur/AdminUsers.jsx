import React, { useState, useEffect, useContext } from "react";
import { Search, Plus, Edit, Trash2, Eye, Loader2, Check } from "lucide-react";
import ModalAddUser from "./CrudOrganisateur/ModalAddUser";
import ModalVoirUser from "./CrudOrganisateur/ModalVoirUser";
import ModalEditUser from "./CrudOrganisateur/ModalEditUser";
import ModalDeleteUser from "./CrudOrganisateur/ModalDeleteUser";
import { AuthContext } from "../../context/AuthContext";
import { useOrganisateurs } from "../../hooks/useAdminOrg";

export default function AdminUsers() {
  const { user } = useContext(AuthContext);
  const [organisateurs, setOrganisateurs] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const { createOrganisateur, updateOrganisateur, deleteOrganisateur } = useOrganisateurs();

  const getStatusColor = (status) => {
    switch (status) {
      case "organisateur": return "text-green-400 bg-green-900/20";
      case "administrateur": return "text-yellow-400 bg-yellow-900/20";
      case "null": return "text-red-400 bg-red-900/20";
      default: return "text-gray-400 bg-gray-900/20";
    }
  };

  // fetch fonction réutilisable
  const [fetchFn, setFetchFn] = useState(() => async () => {});

  useEffect(() => {
    if (!user?.id) return;

    const fetchOrganisateurs = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/organisateurs?administrateur_id=${user.id}`);
        if (!res.ok) throw new Error(`Erreur serveur (${res.status})`);
        const data = await res.json();
        setOrganisateurs(data.filter(org => org));
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les organisateurs.");
      } finally {
        setLoading(false);
      }
    };

    setFetchFn(() => fetchOrganisateurs);
    fetchOrganisateurs();
  }, [user]);

  // Handlers
  const handleAddUser = async (formData) => {
    try {
      await createOrganisateur(formData);
      setSuccessMessage("Utilisateur ajouté avec succès !");
      setTimeout(() => setSuccessMessage(""), 2000);
      setModalType(null);
      fetchFn();
    } catch (err) {
      console.error("Erreur lors de l'ajout de l'utilisateur", err);
    }
  };

  const handleSaveUser = async (updatedUser) => {
    try {
      await updateOrganisateur(updatedUser.id, updatedUser);
      setSuccessMessage("Utilisateur mis à jour !");
      setTimeout(() => setSuccessMessage(""), 2000);
      setModalType(null);
      fetchFn();
    } catch (err) {
      console.error("Erreur lors de la mise à jour :", err);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteOrganisateur(id);
      setSuccessMessage("Utilisateur supprimé !");
      setTimeout(() => setSuccessMessage(""), 2000);
      if (selectedUser?.id === id) {
        setModalType(null);
        setSelectedUser(null);
      }
      fetchFn();
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
    }
  };

  // Filtrage pour la recherche
  const filteredOrganisateurs = organisateurs.filter(
    (org) =>
      org.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.telephone.includes(searchTerm)
  );

  return (
    <div className="space-y-6 relative">
      {successMessage && (
        <div className="absolute top-0 right-0 m-4 px-4 py-2 bg-green-600 text-white rounded flex items-center space-x-2 shadow-lg z-50">
          <Check size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gestion des Utilisateurs</h2>
        <button
          onClick={() => setModalType("add")}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouvel utilisateur
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="mb-6">
        <div className="relative w-1/2">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none w-full"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 size={32} className="animate-spin text-blue-500" />
        </div>
      ) : error ? (
        <div className="text-center text-red-400 py-4">{error}</div>
      ) : (
        <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-3 text-gray-400 font-medium">Nom</th>
                  <th className="pb-3 text-gray-400 font-medium">Prénom</th>
                  <th className="pb-3 text-gray-400 font-medium">Téléphone</th>
                  <th className="pb-3 text-gray-400 font-medium">Statut</th>
                  <th className="pb-3 text-gray-400 font-medium">Événements</th>
                  <th className="pb-3 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrganisateurs.length > 0 ? (
                  filteredOrganisateurs.map((org, orgIdx) => (
                    <tr key={org.id || orgIdx} className="border-b border-gray-800">
                      <td className="py-4 font-medium text-white">{org.nom}</td>
                      <td className="py-4 text-gray-300">{org.prenom}</td>
                      <td className="py-4 text-gray-300">{org.telephone}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(org.statut)}`}>
                          {org.statut || "Non défini"}
                        </span>
                      </td>
                      <td className="py-4">
                        {org.evenements?.length > 0 ? (
                          org.evenements.map((evt, evtIdx) => (
                            <span key={evt.id || evtIdx} className="px-2 py-1 mr-1 mb-1 rounded-full bg-blue-700 text-xs text-white inline-block">
                              {evt.titre || evt.nom || "Événement"}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400 text-xs">Aucun événement</span>
                        )}
                      </td>
                      <td className="py-4">
                        <div className="flex space-x-2">
                          <button onClick={() => { setSelectedUser(org); setModalType("view"); }} className="p-1 text-gray-400 hover:text-blue-400"><Eye size={16} /></button>
                          <button onClick={() => { setSelectedUser(org); setModalType("edit"); }} className="p-1 text-gray-400 hover:text-yellow-400"><Edit size={16} /></button>
                          <button onClick={() => { setSelectedUser(org); setModalType("delete"); }} className="p-1 text-gray-400 hover:text-red-400"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-6 text-gray-400">Aucun organisateur trouvé.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modales */}
      {modalType === "add" && <ModalAddUser onClose={() => setModalType(null)} onAdd={handleAddUser} />}
      {modalType === "view" && <ModalVoirUser user={selectedUser} onClose={() => setModalType(null)} />}
      {modalType === "edit" && <ModalEditUser user={selectedUser} onClose={() => setModalType(null)} onSave={handleSaveUser} />}
      {modalType === "delete" && <ModalDeleteUser user={selectedUser} onClose={() => setModalType(null)} onConfirm={handleDeleteUser} />}
    </div>
  );
}
