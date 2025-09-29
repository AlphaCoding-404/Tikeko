import React, { useState, useEffect } from "react";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import ModalAddUser from "./ModalAddUser"; // ⚡ importe ton fichier

// --- Modal Voir ---
function ModalVoirUser({ user, onClose }) {
  if (!user) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
      <div className="bg-gray-900 p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold text-white mb-4">Détails Utilisateur</h2>
        <p className="text-gray-300">
          <strong>Nom:</strong> {user.nom}
        </p>
        <p className="text-gray-300">
          <strong>Prénom:</strong> {user.prenom}
        </p>
        <p className="text-gray-300">
          <strong>Téléphone:</strong> {user.telephone}
        </p>
        <p className="text-gray-300">
          <strong>Statut:</strong> {user.statut}
        </p>

        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-blue-600 rounded-lg text-white"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}

// --- Modal Edit ---
function ModalEditUser({ user, onClose, onSave }) {
  const [form, setForm] = useState(
    user || { nom: "", prenom: "", telephone: "", statut: "organisateur" }
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  if (!user) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
      <div className="bg-gray-900 p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold text-white mb-4">Modifier Utilisateur</h2>

        <input
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="nom"
          value={form.nom}
          onChange={handleChange}
          placeholder="Nom"
        />
        <input
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="prenom"
          value={form.prenom}
          onChange={handleChange}
          placeholder="Prénom"
        />
        <input
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="telephone"
          value={form.telephone}
          onChange={handleChange}
          placeholder="Téléphone"
        />

        <select
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="statut"
          value={form.statut}
          onChange={handleChange}
        >
          <option value="organisateur">Organisateur</option>
          <option value="administrateur">Administrateur</option>
          <option value="null">Non défini</option>
        </select>

        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Sauvegarder
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Modal Delete ---
function ModalDeleteUser({ user, onClose, onConfirm }) {
  if (!user) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
      <div className="bg-gray-900 p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold text-white mb-4">
          Supprimer l'utilisateur
        </h2>
        <p className="text-gray-300 mb-4">
          Êtes-vous sûr de vouloir supprimer{" "}
          <span className="font-semibold text-white">
            {user.nom} {user.prenom}
          </span>{" "}
          ? Cette action est irréversible.
        </p>
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Annuler
          </button>
          <button
            onClick={() => {
              onConfirm(user.id);
              onClose();
            }}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Composant principal ---
export default function AdminUsers() {
  const [organisateurs, setOrganisateurs] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalType, setModalType] = useState(null); // "add" | "view" | "edit" | "delete"

  const getStatusColor = (status) => {
    switch (status) {
      case "organisateur":
        return "text-green-400 bg-green-900/20";
      case "administrateur":
        return "text-yellow-400 bg-yellow-900/20";
      case "null":
        return "text-red-400 bg-red-900/20";
      default:
        return "text-gray-400 bg-gray-900/20";
    }
  };

  useEffect(() => {
    fetch("/api/organisateurs")
      .then((res) => res.json())
      .then((data) => setOrganisateurs(data));
  }, []);

  const handleAddUser = (newUser) => {
    setOrganisateurs((prev) => [...prev, newUser]);
  };

  const handleSaveUser = (updatedUser) => {
    setOrganisateurs((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  const handleDeleteUser = (id) => {
    setOrganisateurs((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="space-y-6">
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

      <div className="flex justify-between items-center mb-6">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none">
          <option value="all">Tous les statuts</option>
          <option value="organisateur">Organisateur</option>
          <option value="administrateur">Administrateur</option>
          <option value="null">Non défini</option>
        </select>
      </div>

      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="pb-3 text-gray-400 font-medium">Nom</th>
                <th className="pb-3 text-gray-400 font-medium">Prénom</th>
                <th className="pb-3 text-gray-400 font-medium">Téléphone</th>
                <th className="pb-3 text-gray-400 font-medium">Statut</th>
                <th className="pb-3 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {organisateurs.map((org) => (
                <tr key={org.id} className="border-b border-gray-800">
                  <td className="py-4 font-medium text-white">{org.nom}</td>
                  <td className="py-4 text-gray-300">{org.prenom}</td>
                  <td className="py-4 text-gray-300">{org.telephone}</td>
                  <td className="py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        org.statut
                      )}`}
                    >
                      {org.statut}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setSelectedUser(org);
                          setModalType("view");
                        }}
                        className="p-1 text-gray-400 hover:text-blue-400"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedUser(org);
                          setModalType("edit");
                        }}
                        className="p-1 text-gray-400 hover:text-yellow-400"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedUser(org);
                          setModalType("delete");
                        }}
                        className="p-1 text-gray-400 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modales */}
      {modalType === "add" && (
        <ModalAddUser
          onClose={() => setModalType(null)}
          onAdd={handleAddUser}
        />
      )}
      {modalType === "view" && (
        <ModalVoirUser
          user={selectedUser}
          onClose={() => setModalType(null)}
        />
      )}
      {modalType === "edit" && (
        <ModalEditUser
          user={selectedUser}
          onClose={() => setModalType(null)}
          onSave={handleSaveUser}
        />
      )}
      {modalType === "delete" && (
        <ModalDeleteUser
          user={selectedUser}
          onClose={() => setModalType(null)}
          onConfirm={handleDeleteUser}
        />
      )}
    </div>
  );
}
