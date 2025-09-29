import React, { useState } from "react";

export default function ModalAddUser({ onClose, onAdd }) {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    mdp: "",
    confirmMdp: "",
    statut: "organisateur", // forcé
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (form.mdp !== form.confirmMdp) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    const newUser = {
      ...form,
      id: Date.now(), // id temporaire
    };

    delete newUser.confirmMdp; // pas besoin d'envoyer la confirmation au backend

    onAdd(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
      <div className="bg-gray-900 p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold text-white mb-4">Ajouter un Organisateur</h2>

        <input
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="nom"
          value={form.nom}
          onChange={handleChange}
          placeholder="Nom"
        />
        <input
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="prenom"
          value={form.prenom}
          onChange={handleChange}
          placeholder="Prénom"
        />
        <input
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="telephone"
          value={form.telephone}
          onChange={handleChange}
          placeholder="Téléphone"
        />
        <input
          type="password"
          className="w-full mb-2 p-2 bg-gray-800 rounded"
          name="mdp"
          value={form.mdp}
          onChange={handleChange}
          placeholder="Mot de passe"
        />
        <input
          type="password"
          className="w-full mb-4 p-2 bg-gray-800 rounded"
          name="confirmMdp"
          value={form.confirmMdp}
          onChange={handleChange}
          placeholder="Confirmer le mot de passe"
        />

        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}
