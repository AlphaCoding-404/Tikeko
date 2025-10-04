import React, { useState } from "react";
import { Search, Plus, Edit, Trash2, Check } from "lucide-react";
import { useTarifs } from "../../hooks/useTarifs";

// Modales
import ModalAddTarif from "./CrudTarif/ModalAddTarif";
import ModalEditTarif from "./CrudTarif/ModalEditTarif";
import ModalDeleteTarif from "./CrudTarif/ModalDeleteTarif";

export default function AdminTariffs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTarif, setSelectedTarif] = useState(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [successMessage, setSuccessMessage] = useState(""); // ✅ Nouveau state

  const { tarifs, loading, error, addTarif, updateTarif, deleteTarif } = useTarifs();

  const normalize = (s) => String(s || "").toLowerCase();

  const filtered = (tarifs || []).filter((t) => {
    const term = normalize(searchTerm);
    if (!term) return true;
    return normalize(t.type).includes(term) || String(t.montant).includes(term);
  });

  const formatCurrency = (value) =>
    typeof value === "number" ? `${value.toLocaleString("fr-FR")} MGA` : value;

  const badgeStyle = (type) => {
    switch ((type || "").toLowerCase()) {
      case "vip":
        return "bg-yellow-700 text-yellow-100";
      case "réduit":
        return "bg-green-700 text-green-100";
      case "groupe":
        return "bg-purple-700 text-purple-100";
      case "promo":
        return "bg-pink-700 text-pink-100";
      default:
        return "bg-blue-700 text-white";
    }
  };

  // ✅ Fonctions wrapper pour afficher le message de succès
  const handleAdd = async (data) => {
    await addTarif(data);
    setSuccessMessage("Tarif ajouté avec succès !");
    setOpenAdd(false);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleUpdate = async (id, data) => {
    await updateTarif(id, data);
    setSuccessMessage("Tarif mis à jour !");
    setOpenEdit(false);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleDelete = async (id) => {
    await deleteTarif(id);
    setSuccessMessage("Tarif supprimé !");
    setOpenDelete(false);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="space-y-6 relative">
      {/* Message de succès */}
      {successMessage && (
        <div className="absolute top-0 right-0 m-4 px-4 py-2 bg-green-600 text-white rounded flex items-center space-x-2 shadow-lg z-50">
          <Check size={20} />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Tarifs</h2>
        <div className="flex items-center gap-3">
          <div className="relative w-80">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un tarif..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none w-full"
            />
          </div>
          <button
            onClick={() => setOpenAdd(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
          >
            <Plus size={18} /> Ajouter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800">
        {loading ? (
          <p className="text-gray-400">Chargement...</p>
        ) : error ? (
          <p className="text-red-500">Erreur : {error}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-3 text-gray-400 font-medium">Montant</th>
                  <th className="pb-3 text-gray-400 font-medium">Type</th>
                  <th className="pb-3 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((t) => (
                    <tr key={t.id} className="border-b border-gray-800">
                      <td className="py-4 font-medium text-white">{formatCurrency(t.montant)}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${badgeStyle(t.type)}`}>
                          {t.type}
                        </span>
                      </td>
                      <td className="py-4 flex gap-3">
                        <button
                          onClick={() => {
                            setSelectedTarif(t);
                            setOpenEdit(true);
                          }}
                          className="text-yellow-400 hover:text-yellow-300"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedTarif(t);
                            setOpenDelete(true);
                          }}
                          className="text-red-500 hover:text-red-400"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-6 text-gray-400">
                      Aucun tarif trouvé.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modales */}
      {openAdd && <ModalAddTarif open={openAdd} onClose={() => setOpenAdd(false)} addTarif={handleAdd} />}
      {openEdit && <ModalEditTarif open={openEdit} onClose={() => setOpenEdit(false)} tarif={selectedTarif} updateTarif={handleUpdate} />}
      {openDelete && <ModalDeleteTarif open={openDelete} onClose={() => setOpenDelete(false)} tarif={selectedTarif} deleteTarif={handleDelete} />}
    </div>
  );
}
