import React, { useState } from "react";
import { X } from "lucide-react";

export default function ModalDeleteTarif({ open, onClose, tarif, deleteTarif }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (!tarif) return;
    setLoading(true);
    setError("");
    try {
      await deleteTarif(tarif.id);
      onClose();
    } catch (err) {
      setError(err.message || "Erreur lors de la suppression");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-6 rounded-xl w-96 relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-white">
          <X />
        </button>
        <h2 className="text-xl font-bold text-white mb-4">Supprimer le tarif</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <p className="text-gray-300 mb-4">Êtes-vous sûr de vouloir supprimer le tarif "{tarif?.type}" ?</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-800"
          >
            Annuler
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            {loading ? "Suppression..." : "Supprimer"}
          </button>
        </div>
      </div>
    </div>
  );
}
