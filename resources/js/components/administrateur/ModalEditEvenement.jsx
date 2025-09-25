import React, { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function ModalEditEvenement({ event, onClose, onSave }) {
  const [form, setForm] = useState({
    ...event,
    photoEvenement: null,
    videoEvenement: null,
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(form).forEach((key) => {
      if (form[key] !== null) data.append(key, form[key]);
    });

    onSave(data);

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1500);
  };

  if (!event) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-6 text-center pt-2">
          Modifier {event.titre}
        </h3>

        {success && (
          <div className="absolute top-4 right-4 flex items-center bg-green-600 text-white px-3 py-2 rounded-lg shadow">
            <CheckCircle className="w-5 h-5 mr-2" />
            <span>Événement modifié avec succès !</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="p-6 overflow-y-auto grid grid-cols-2 gap-4 flex-1"
        >
          {/* Titre */}
          <div className="col-span-2">
            <label className="block mb-1 text-white font-medium">Titre :</label>
            <input
              type="text"
              name="titre"
              value={form.titre}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
              placeholder="Titre"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block mb-1 text-white font-medium">Date :</label>
            <input
              type="date"
              name="dateEvenement"
              value={form.dateEvenement}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
            />
          </div>

          {/* Heure */}
          <div>
            <label className="block mb-1 text-white font-medium">Heure :</label>
            <input
              type="time"
              name="heure"
              value={form.heure}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
            />
          </div>

          {/* Lieu et Catégorie côte à côte */}
          <div className="col-span-2 grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-white font-medium">Lieu :</label>
              <input
                type="text"
                name="lieu"
                value={form.lieu}
                onChange={handleChange}
                className="w-full p-2 rounded bg-gray-800 text-white"
                placeholder="Lieu"
              />
            </div>
            <div>
              <label className="block mb-1 text-white font-medium">Catégorie :</label>
              <input
                type="text"
                name="categorie"
                value={form.categorie}
                onChange={handleChange}
                className="w-full p-2 rounded bg-gray-800 text-white"
                placeholder="Catégorie"
              />
            </div>
          </div>

          {/* Description courte */}
          <div className="col-span-2">
            <label className="block mb-1 text-white font-medium">Description courte :</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
              placeholder="Description courte"
            />
          </div>

          {/* Description longue */}
          <div className="col-span-2">
            <label className="block mb-1 text-white font-medium">Description détaillée :</label>
            <textarea
              name="longDescription"
              value={form.longDescription}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
              placeholder="Description détaillée"
            />
          </div>

          {/* Photo */}
          <div className="col-span-2">
            <label className="block mb-1 text-white font-medium">Photo de l'événement :</label>
            <input
              type="file"
              accept="images/*"
              name="photoEvenement"
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
            />
          </div>

          {/* Vidéo */}
          <div className="col-span-2">
            <label className="block mb-1 text-white font-medium">Vidéo de l'événement :</label>
            <input
              type="file"
              accept="videos/*"
              name="videoEvenement"
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
            />
          </div>

          {/* Évaluation */}
          <div>
            <label className="block mb-1 text-white font-medium">Évaluation :</label>
            <input
              type="number"
              name="evaluation"
              value={form.evaluation}
              onChange={handleChange}
              placeholder="Évaluation"
              className="w-full p-2 rounded bg-gray-800 text-white"
            />
          </div>

          {/* Nombre de places */}
          <div>
            <label className="block mb-1 text-white font-medium">Nombre de places :</label>
            <input
              type="number"
              name="nombre_de_place"
              value={form.nombre_de_place}
              onChange={handleChange}
              placeholder="Nombre de places"
              className="w-full p-2 rounded bg-gray-800 text-white"
              min={1}
            />
          </div>

          {/* Boutons */}
          <div className="col-span-2 flex justify-end space-x-3 mt-4">
            <button
              type="button"
              className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white"
              onClick={onClose}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
