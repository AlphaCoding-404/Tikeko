// src/components/admin/events/ModalDeleteEvenement.jsx
import React from "react";

export default function ModalDeleteEvenement({ event, onClose, onDelete }) {
  if (!event) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-gray-900 p-6 rounded-xl max-w-md w-full text-white">
        <h3 className="text-xl font-bold mb-4">Supprimer l’événement</h3>
        <p>Voulez-vous vraiment supprimer <span className="font-semibold">{event.titre}</span> ?</p>
        <div className="flex justify-end space-x-2 mt-4">
          <button className="bg-gray-700 px-4 py-2 rounded-lg" onClick={onClose}>Annuler</button>
          <button
            className="bg-red-600 px-4 py-2 rounded-lg"
            onClick={() => {
              onDelete(event.id);
              onClose();
            }}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
