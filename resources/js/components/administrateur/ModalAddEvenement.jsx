import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { CheckCircle } from "lucide-react";

export default function ModalAddEvenement({ onClose, onAdd, organisateurs, tarifs }) {
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    titre: "",
    dateEvenement: "",
    heure: "",
    lieu: "",
    categorie: "",
    description: "",
    longDescription: "",
    photoEvenement: null,
    videoEvenement: null,
    evaluation: "",
    nombre_de_place: 1,
    etat: "en approbation",
    organisateur_id: "",
    administrateur_id: user?.id,
    tarif_id: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null && formData[key] !== undefined) {
        data.append(key, formData[key]);
      }
    });

    data.set("administrateur_id", user?.id);
    data.set("etat", "en approbation");

    console.log("Payload envoyé =>", [...data.entries()]);

    onAdd(data);

    setSuccess(true);

    // Fermer la modal après un petit délai
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-auto z-50 p-4">
      <div className="bg-gray-900 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col relative shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-6 text-center pt-2">
          Créer un nouvel événement
        </h3>

        {success && (
          <div className="absolute top-4 right-4 flex items-center bg-green-600 text-white px-3 py-2 rounded-lg shadow">
            <CheckCircle className="w-5 h-5 mr-2" />
            <span>Événement ajouté avec succès !</span>
          </div>
        )}

        {/* Scroll interne */}
        <form
          onSubmit={handleSubmit}
          className="p-6 overflow-y-auto grid grid-cols-2 gap-4 flex-1"
        >
          <input
            name="titre"
            placeholder="Titre"
            value={formData.titre}
            onChange={handleChange}
            required
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />
          <input
            type="date"
            name="dateEvenement"
            value={formData.dateEvenement}
            onChange={handleChange}
            required
            className="p-2 rounded bg-gray-800 text-white"
          />
          <input
            type="time"
            name="heure"
            value={formData.heure}
            onChange={handleChange}
            required
            className="p-2 rounded bg-gray-800 text-white"
          />

          {/* Lieu et Catégorie côte à côte */}
          <div className="col-span-2 grid grid-cols-2 gap-4">
            <div>
              <input
                name="lieu"
                placeholder="Lieu"
                value={formData.lieu}
                onChange={handleChange}
                required
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>
            <div>
              <input
                name="categorie"
                placeholder="Catégorie"
                value={formData.categorie}
                onChange={handleChange}
                required
                className="w-full p-2 rounded bg-gray-800 text-white"
              />
            </div>
          </div>

          <textarea
            name="description"
            placeholder="Description courte"
            value={formData.description}
            onChange={handleChange}
            required
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />
          <textarea
            name="longDescription"
            placeholder="Description détaillée"
            value={formData.longDescription}
            onChange={handleChange}
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />

          {/* Photo */}
          <div className="col-span-2">
            <label className="block mb-1 text-white font-medium">Photo de l'événement :</label>
            <input
              type="file"
              accept="image/*"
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
              accept="video/*"
              name="videoEvenement"
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-800 text-white"
            />
          </div>

          <input
            name="evaluation"
            placeholder="Évaluation (ex: 4.5)"
            value={formData.evaluation}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 text-white"
          />
          <input
            type="number"
            name="nombre_de_place"
            placeholder="Nombre de places"
            value={formData.nombre_de_place}
            onChange={handleChange}
            min={1}
            required
            className="p-2 rounded bg-gray-800 text-white"
          />

          <select
            name="organisateur_id"
            value={formData.organisateur_id}
            onChange={handleChange}
            required
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          >
            <option value="">-- Sélectionner un organisateur --</option>
            {organisateurs.map((o) => (
              <option key={o.id} value={o.id}>
                {o.nom}
              </option>
            ))}
          </select>

          <select
            name="tarif_id"
            value={formData.tarif_id}
            onChange={handleChange}
            required
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          >
            <option value="">-- Sélectionner un tarif --</option>
            {tarifs.map((t) => (
              <option key={t.id} value={t.id}>
                {t.montant} MGA
              </option>
            ))}
          </select>

          <div className="col-span-2 flex justify-end space-x-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
