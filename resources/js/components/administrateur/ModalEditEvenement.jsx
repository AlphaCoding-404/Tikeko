// src/components/admin/events/ModalEditEvenement.jsx
import React, { useState } from "react";

export default function ModalEditEvenement({ event, onClose, onSave }) {
  const [form, setForm] = useState(event);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  if (!event) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-gray-900 p-6 rounded-xl max-w-lg w-full text-white">
        <h3 className="text-xl font-bold mb-4">Modifier {event.titre}</h3>

        <input
          type="text"
          name="titre"
          value={form.titre}
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded bg-gray-800"
          placeholder="Titre"
        />
        <input
          type="date"
          name="dateEvenement"
          value={form.dateEvenement}
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded bg-gray-800"
        />
        <input
          type="text"
          name="lieu"
          value={form.lieu}
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded bg-gray-800"
          placeholder="Lieu"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full mb-3 p-2 rounded bg-gray-800"
          placeholder="Description"
        />

        <div className="flex justify-end space-x-2">
          <button className="bg-gray-700 px-4 py-2 rounded-lg" onClick={onClose}>Annuler</button>
          <button className="bg-green-600 px-4 py-2 rounded-lg" onClick={handleSubmit}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}
