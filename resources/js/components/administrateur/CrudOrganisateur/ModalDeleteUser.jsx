import React from "react";

export default function ModalDeleteUser({ user, onClose, onConfirm, deleting = false }) {
  if (!user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-user-title"
    >
      <div className="bg-gray-900 w-full max-w-md p-6 rounded-xl shadow-lg border border-gray-800">
        <h3 id="delete-user-title" className="text-lg font-semibold text-white mb-2">
          Supprimer l'utilisateur
        </h3>
        <p className="text-gray-300">
          Voulez-vous vraiment supprimer{" "}
          <span className="font-medium text-white">{user.nom} {user.prenom}</span> ?
          Cette action est <span className="font-semibold text-red-400">irréversible</span>.
        </p>

        <div className="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
          >
            Annuler
          </button>

          <button
            type="button"
            onClick={() => onConfirm(user.id)}
            disabled={deleting}
            className={`px-4 py-2 rounded-lg text-white font-semibold ${
              deleting ? "bg-red-600/70 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {deleting ? "Suppression..." : "Supprimer"}
          </button>
        </div>
      </div>
    </div>
  );
}
