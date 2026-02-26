import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function ModalEditTarif({ open, onClose, tarif, updateTarif }) {
  const [montant, setMontant] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (tarif) {
      setMontant(tarif.montant);
      setType(tarif.type);
    }
  }, [tarif]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!tarif) return;
    setLoading(true);
    setError("");
    try {
      await updateTarif(tarif.id, { montant: Number(montant), type });
      onClose();
    } catch (err) {
      setError(err.message || "Erreur lors de la mise à jour");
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
        <h2 className="text-xl font-bold text-white mb-4">Modifier le tarif</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-300 block mb-1">Montant</label>
            <input
              type="number"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
              required
            />
          </div>
          <div>
            <label className="text-gray-300 block mb-1">Type</label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg w-full"
          >
            {loading ? "Modification..." : "Modifier"}
          </button>
        </form>
      </div>
    </div>
  );
}
