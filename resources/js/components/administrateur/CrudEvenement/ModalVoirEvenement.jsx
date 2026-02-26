// src/components/admin/events/ModalVoirEvenement.jsx
import React from "react";
import { useState, useEffect} from "react";
import api from "../../../AdminAxios";

export default function ModalVoirEvenement({ event, onClose }) {
  const baseUrl = "https://westminster-webmaster-participation-moved.trycloudflare.com/storage/"
  const [organisateurs, setOrganisateurs] = useState([]);

   useEffect(() => {
  api.get("/organisateurs-tous")
    .then(res => setOrganisateurs(res.data))
    .catch(err => console.error(err));
}, []);

  if (!event) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 overflow-auto p-4">
      <div className="bg-gray-900 rounded-xl max-w-4xl w-full text-white shadow-lg flex flex-col max-h-[90vh]">
        {/* Scroll interne */}
        <div className="p-6 overflow-y-auto">
          <h3 className="text-2xl font-bold mb-6 text-center">{event.titre}</h3>

          <div className="grid grid-cols-2 gap-4">
            {/* Date et Heure */}
            <div>
              <label className="block text-gray-400 text-sm">Date</label>
              <input
                type="date"
                value={event.dateEvenement}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm">Heure</label>
              <input
                type="time"
                value={event.heure}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>

            {/* Lieu et Catégorie */}
            <div>
              <label className="block text-gray-400 text-sm">Lieu</label>
              <input
                type="text"
                value={event.lieu}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm">Catégorie</label>
              <input
                type="text"
                value={event.categorie}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>

            {/* Description courte */}
            <div className="col-span-2">
              <label className="block text-gray-400 text-sm">Description courte</label>
              <textarea
                value={event.description}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>

            {/* Description longue */}
            <div className="col-span-2">
              <label className="block text-gray-400 text-sm">Description détaillée</label>
              <textarea
                value={event.longDescription || ""}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>

            {/* Image et Vidéo */}
            <div>
              <label className="block text-gray-400 text-sm mb-1">Photo de l'événement</label>
              {`${baseUrl}${event.photoEvenement}` ? (
                <img
                  src={`${baseUrl}${event.photoEvenement}`}
                  alt="Événement"
                  className="w-full h-40 object-cover rounded"
                />
              ) : (
                <p className="text-gray-500 text-sm">Aucune image</p>
              )}
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Vidéo de l'événement</label>
              {`${baseUrl}${event.videoEvenement}` ? (
                <video
                  src={`${baseUrl}${event.videoEvenement}`}
                  controls
                  className="w-full h-40 object-cover rounded"
                />
              ) : (
                <p className="text-gray-500 text-sm">Aucune vidéo</p>
              )}
            </div>

            {/* Évaluation et Nombre de places */}
            <div>
              <label className="block text-gray-400 text-sm">Évaluation</label>
              <input
                type="text"
                value={event.evaluation || ""}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm">Nombre de places</label>
              <input
                type="number"
                value={event.nombre_de_place}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>

            {/* Organisateur et Tarif */}
            <div>
              <label className="block text-gray-400 text-sm">Organisateur</label>
              <input
                type="text"
                value={event.staff.map(s => `${s.nom} ${s.prenom}`).join(", ")}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm">Tarif</label>
              <input
                type="text"
                value={event.tarif?.montant ? `${Number(event.tarif.montant).toLocaleString()} MGA` : ""}
                readOnly
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>
          </div>
        </div>

        {/* Bouton fermer */}
        <div className="flex justify-end p-6 border-t border-gray-700">
          <button
            className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-500"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
