// src/components/admin/events/ModalVoirEvenement.jsx
import React from "react";

export default function ModalVoirEvenement({ event, onClose }) {
  if (!event) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-gray-900 p-6 rounded-xl max-w-lg w-full text-white">
        <h3 className="text-xl font-bold mb-4">{event.titre}</h3>
        <p><strong>Date :</strong> {event.dateEvenement} {event.heure}</p>
        <p><strong>Lieu :</strong> {event.lieu}</p>
        <p><strong>Catégorie :</strong> {event.categorie}</p>
        <p><strong>Description :</strong> {event.description}</p>
        <p><strong>Places :</strong> {event.nombre_de_place}</p>
        <button
          className="mt-4 bg-blue-600 px-4 py-2 rounded-lg"
          onClick={onClose}
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
