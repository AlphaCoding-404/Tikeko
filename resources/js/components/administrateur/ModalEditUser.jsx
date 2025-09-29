import React, { useState } from "react";

export default function ModalEditUser({ user, onClose, onSave }) {
  const [form, setForm] = useState(user || { nom: "", prenom: "", telephone: "", statut: "organisateur" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  if (!user) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
      <div className="bg-gray-900 p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold text-white mb-4">Modifier Utilisateur</h2>

        <input className="w-full mb-2 p-2 bg-gray-800 rounded" name="nom" value={form.nom} onChange={handleChange} placeholder="Nom" />
        <input className="w-full mb-2 p-2 bg-gray-800 rounded" name="prenom" value={form.prenom} onChange={handleChange} placeholder="Prénom" />
        <input className="w-full mb-2 p-2 bg-gray-800 rounded" name="telephone" value={form.telephone} onChange={handleChange} placeholder="Téléphone" />
        
      
        <div className="flex justify-end space-x-2">
          <button onClick={onClose} className="px-4 py-2 bg-gray-600 text-white rounded">Annuler</button>
          <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">Sauvegarder</button>
        </div>
      </div>
    </div>
  );
}
