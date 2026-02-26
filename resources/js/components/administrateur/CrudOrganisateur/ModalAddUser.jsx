import React, { useState } from "react";

export default function ModalAddUser({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    mdp: "",
    mdp_confirmation: "",
  });

  const [error, setError] = useState("");
  const [clientError, setClientError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Pour le téléphone, on retire tous les caractères non numériques
    if (name === "telephone") {
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData(prev => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setClientError("");

    // Validation téléphone
    const phoneRegex = /^(034|032|033|038)\d{7}$/;
    if (!phoneRegex.test(formData.telephone)) {
      setClientError(
        "Numéro invalide ! Doit commencer par 034, 032, 033 ou 038 et contenir 10 chiffres"
      );
      return;
    }

    // Validation mot de passe
    if (formData.mdp !== formData.mdp_confirmation) {
      setClientError("Les mots de passe ne correspondent pas.");
      return;
    }

    try {
      setLoading(true);
      await onAdd(formData); // appelle le handler du composant parent
    } catch (err) {
      setError(err?.message || "Erreur lors de l'ajout de l'utilisateur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
      <div className="bg-gray-900 rounded-xl shadow-lg w-full max-w-md p-6 overflow-auto">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Ajouter un Organisateur</h2>

        {clientError && <div className="text-red-400 mb-4 text-center">{clientError}</div>}
        {error && <div className="text-red-400 mb-4 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="nom"
            placeholder="Nom"
            value={formData.nom}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="text"
            name="prenom"
            placeholder="Prénom"
            value={formData.prenom}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="text"
            name="telephone"
            placeholder="Téléphone"
            value={formData.telephone}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="password"
            name="mdp"
            placeholder="Mot de passe"
            value={formData.mdp}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="password"
            name="mdp_confirmation"
            placeholder="Confirmer le mot de passe"
            value={formData.mdp_confirmation}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
            required
          />

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-medium transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-medium transition-colors"
            >
              {loading ? "Ajout..." : "Ajouter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
