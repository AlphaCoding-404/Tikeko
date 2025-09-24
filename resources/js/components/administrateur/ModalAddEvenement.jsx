import React, { useState } from "react";

export default function ModalAddEvenement({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    titre: "",
    dateEvenement: "",
    lieu: "",
    etat: "draft",
    nombre_de_place: 1,
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-gray-900 p-6 rounded-xl w-96">
        <h3 className="text-lg font-bold text-white mb-4">Ajouter un événement</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="titre" placeholder="Titre" value={formData.titre} onChange={handleChange} className="w-full p-2 rounded bg-gray-800 text-white" />
          <input type="date" name="dateEvenement" placeholder="Date" value={formData.dateEvenement} onChange={handleChange} className="w-full p-2 rounded bg-gray-800 text-white" />
          <input name="lieu" placeholder="Lieu" value={formData.lieu} onChange={handleChange} className="w-full p-2 rounded bg-gray-800 text-white" />
          <input type="number" name="nombre_de_place" placeholder="Nombre de places" value={formData.nombre_de_place} onChange={handleChange} className="w-full p-2 rounded bg-gray-800 text-white" />
          <select name="etat" value={formData.etat} onChange={handleChange} className="w-full p-2 rounded bg-gray-800 text-white">
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <div className="flex justify-end space-x-2 mt-4">
            <button type="button" onClick={onClose} className="px-3 py-1 rounded bg-gray-700 text-white">Annuler</button>
            <button type="submit" className="px-3 py-1 rounded bg-blue-600 text-white">Ajouter</button>
          </div>
        </form>
      </div>
    </div>
  );
}
