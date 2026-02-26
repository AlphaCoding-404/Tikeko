import React from "react";

export default function ModalVoirUser({ user, onClose }) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
      <div className="bg-gray-900 rounded-xl shadow-lg w-full max-w-md p-6 overflow-auto">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Détails Utilisateur
        </h2>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400 font-medium">Nom :</span>
            <span className="text-white">{user.nom}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400 font-medium">Prénom :</span>
            <span className="text-white">{user.prenom}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400 font-medium">Téléphone :</span>
            <span className="text-white">{user.telephone}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400 font-medium">Statut :</span>
            <span className="text-white">{user.statut}</span>
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-medium transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
