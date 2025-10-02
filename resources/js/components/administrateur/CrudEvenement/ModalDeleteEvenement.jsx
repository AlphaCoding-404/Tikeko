// src/components/admin/events/ModalDeleteEvenement.jsx
import React, { useState } from "react";

export default function ModalDeleteEvenement({ event, onClose, onDelete }) {
  const [successMessage, setSuccessMessage] = useState("");

  if (!event) return null;

  const handleDelete = async () => {
    try {
      await onDelete(event.id);
      setSuccessMessage("Événement supprimé avec succès !");
      // Fermer la modal après 1.5 secondes
      setTimeout(() => {
        setSuccessMessage("");
        onClose();
      }, 1500);
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-6 rounded-xl max-w-md w-full text-white">
        <h3 className="text-xl font-bold mb-4">Supprimer l’événement</h3>

        {successMessage ? (
          <p className="text-green-400 font-semibold">{successMessage}</p>
        ) : (
          <>
            <p>
              Voulez-vous vraiment supprimer{" "}
              <span className="font-semibold">{event.titre}</span> ?
            </p>
            <div className="flex justify-end space-x-2 mt-4">
              <button
                className="bg-gray-700 px-4 py-2 rounded-lg"
                onClick={onClose}
              >
                Annuler
              </button>
              <button
                className="bg-red-600 px-4 py-2 rounded-lg"
                onClick={handleDelete}
              >
                Supprimer
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
