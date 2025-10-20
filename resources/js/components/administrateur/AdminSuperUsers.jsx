import React, { useState, useMemo, useEffect } from "react";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import { useSuperUsers } from "../../hooks/useSuperUsers";

export default function AdminSuperUsers() {
  const {
    superUsers,
    loading,
    error,
    createSuperUser,
    updateSuperUser,
    deleteSuperUser,
  } = useSuperUsers();

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [viewUser, setViewUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    mdp: "",
    mdp_confirmation: "",
    statut: "administrateur",
  });
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  const resetForm = () => {
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      mdp: "",
      mdp_confirmation: "",
      statut: "administrateur",
    });
    setEditUser(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phoneRegex = /^(034|032|033|038)\d{7}$/;
    if (!phoneRegex.test(formData.telephone)) {
      alert(
        "Le numéro de téléphone est invalide ! Il doit commencer par 034, 032, 033 ou 038 et contenir exactement 10 chiffres."
      );
      return;
    }

    if (!editUser && formData.mdp !== formData.mdp_confirmation) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    if (editUser && formData.mdp && formData.mdp !== formData.mdp_confirmation) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    try {
      const payload = { ...formData };
      if (editUser && !payload.mdp) {
        delete payload.mdp;
        delete payload.mdp_confirmation;
      }
      if (editUser) {
        await updateSuperUser(editUser.id, payload);
        setMessage("Utilisateur modifié avec succès ✅");
      } else {
        await createSuperUser(payload);
        setMessage("Utilisateur créé avec succès ✅");
      }
      setModalOpen(false);
      resetForm();
      setTimeout(() => setMessage(""), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  const confirmDeleteUser = (user) => {
    setDeleteUser(user);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteUser) return;
    await deleteSuperUser(deleteUser.id);
    setMessage("Utilisateur supprimé avec succès ❌");
    setDeleteModalOpen(false);
    setDeleteUser(null);
    setTimeout(() => setMessage(""), 4000);
  };

  // Filtrage par recherche et statut
  const filteredUsers = useMemo(() => {
    return superUsers
      .map((u) => ({ ...u, statut: u.statut || "client" }))
      .filter((user) => {
        const searchMatch =
          (user.nom || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (user.prenom || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (user.telephone || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase());
        const statusMatch = statusFilter === "all" || user.statut === statusFilter;
        return searchMatch && statusMatch;
      });
  }, [superUsers, searchTerm, statusFilter]);

  // Reset page on filter/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Pagination slice
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * usersPerPage;
    const endIndex = startIndex + usersPerPage;
    return filteredUsers.slice(startIndex, endIndex);
  }, [filteredUsers, currentPage]);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  if (loading) return <p className="text-gray-300">Chargement...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gestion des Utilisateurs</h2>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center"
        >
          <Plus size={20} className="mr-2" />
          Nouvel utilisateur
        </button>
      </div>

      {message && <p className="text-green-400">{message}</p>}

      {/* Filtres */}
      <div className="flex justify-between items-center mb-6">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
        >
          <option value="all">Tous les statuts</option>
          <option value="administrateur">Administrateur</option>
          <option value="organisateur">Organisateur</option>
          <option value="client">Client</option>
        </select>
      </div>

      {/* Tableau */}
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
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-800">
                  <td className="py-4 text-white">{user.nom}</td>
                  <td className="py-4 text-gray-300">{user.prenom}</td>
                  <td className="py-4 text-gray-300">{user.telephone}</td>
                  <td className="py-4 text-gray-300">{user.statut}</td>
                  <td className="py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setViewUser(user)}
                        className="p-1 text-gray-400 hover:text-blue-400"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => {
                          setEditUser(user);
                          setFormData({ ...user, mdp: "", mdp_confirmation: "" });
                          setModalOpen(true);
                        }}
                        className="p-1 text-gray-400 hover:text-yellow-400"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => confirmDeleteUser(user)}
                        className="p-1 text-gray-400 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-4 text-gray-400 text-center">
                    Aucun utilisateur trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
          >
            ← Précédent
          </button>

          <span className="text-gray-300">
            Page {currentPage} / {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
          >
            Suivant →
          </button>
        </div>
      </div>

      {/* Modales Ajout/Edition, Vue et Suppression */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => {
            setModalOpen(false);
            resetForm();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-gray-900 p-6 rounded-2xl w-96 shadow-xl transform transition-all duration-300 scale-95"
          >
            <button
              onClick={() => {
                setModalOpen(false);
                resetForm();
              }}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              ✖
            </button>
            <h3 className="text-xl font-bold text-white mb-4">
              {editUser ? "Modifier un utilisateur" : "Ajouter un utilisateur"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Nom"
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Prénom"
                value={formData.prenom}
                onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Téléphone"
                value={formData.telephone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  setFormData({ ...formData, telephone: value });
                }}
                className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
                required
                maxLength={10}
              />
              <input
                type="password"
                placeholder="Mot de passe"
                value={formData.mdp}
                onChange={(e) => setFormData({ ...formData, mdp: e.target.value })}
                className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
                maxLength={10}
              />
              <input
                type="password"
                placeholder="Confirmer mot de passe"
                value={formData.mdp_confirmation}
                onChange={(e) =>
                  setFormData({ ...formData, mdp_confirmation: e.target.value })
                }
                className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
                maxLength={10}
              />

              <select
                value={formData.statut}
                onChange={(e) =>
                  setFormData({ ...formData, statut: e.target.value })
                }
                className="w-full p-2 rounded bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-blue-500"
              >
                <option value="administrateur">Administrateur</option>
                <option value="organisateur">Organisateur</option>
                <option value="client">Client</option>
              </select>

              <div className="flex justify-end space-x-2 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    resetForm();
                  }}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  {editUser ? "Modifier" : "Ajouter"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setViewUser(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-gray-900 p-6 rounded-2xl w-96 shadow-xl transform transition-all duration-300 scale-95"
          >
            <button
              onClick={() => setViewUser(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              ✖
            </button>
            <h3 className="text-xl font-bold text-white mb-4">Détails utilisateur</h3>
            <p className="text-white"><strong>Nom :</strong> {viewUser.nom}</p>
            <p className="text-white"><strong>Prénom :</strong> {viewUser.prenom}</p>
            <p className="text-white"><strong>Téléphone :</strong> {viewUser.telephone}</p>
            <p className="text-white"><strong>Statut :</strong> {viewUser.statut}</p>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setViewUser(null)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => {
            setDeleteModalOpen(false);
            setDeleteUser(null);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-gray-900 p-6 rounded-2xl w-96 shadow-xl transform transition-all duration-300 scale-95"
          >
            <h3 className="text-xl font-bold text-white mb-4">Supprimer l'utilisateur ?</h3>
            <p className="text-white mb-4">
              Êtes-vous sûr de vouloir supprimer {deleteUser?.nom} {deleteUser?.prenom} ?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setDeleteModalOpen(false);
                  setDeleteUser(null);
                }}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
