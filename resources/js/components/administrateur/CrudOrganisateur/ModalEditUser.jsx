import React, { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";

export default function ModalEditUser({ user, onClose, onSave }) {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    mdp: "",
    mdp_confirmation: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFormData({
      nom: user.nom || "",
      prenom: user.prenom || "",
      telephone: user.telephone || "",
      mdp: "",
      mdp_confirmation: "",
    });
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Si mdp renseigné, vérifier localement la confirmation
    if (formData.mdp && formData.mdp !== formData.mdp_confirmation) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    // Construire payload : n'envoyer que les champs pertinents
    const payload = {
      id: user.id,
      nom: formData.nom,
      prenom: formData.prenom,
      telephone: formData.telephone,
    };

    if (formData.mdp) {
      payload.mdp = formData.mdp;
      payload.mdp_confirmation = formData.mdp_confirmation;
    }

    setSubmitting(true);
    try {
      await onSave(payload); // onSave doit appeler updateOrganisateur(id, payload) côté parent/hook
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1200);
    } catch (err) {
      // err peut venir du backend (validation, 500, ...)
      const message = err?.message || "Erreur lors de la mise à jour";
      setError(message);
      console.error("ModalEditUser onSave error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-auto z-50 p-4">
      <div className="bg-gray-900 rounded-xl w-full max-w-lg max-h-[90vh] flex flex-col relative shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-6 text-center pt-2">Modifier l'utilisateur</h3>

        {success && (
          <div className="absolute top-4 right-4 flex items-center bg-green-600 text-white px-3 py-2 rounded-lg shadow">
            <CheckCircle className="w-5 h-5 mr-2" />
            <span>Utilisateur mis à jour !</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto grid grid-cols-2 gap-4 flex-1">
          <input
            name="nom"
            placeholder="Nom"
            value={formData.nom}
            onChange={handleChange}
            required
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />

          <input
            name="prenom"
            placeholder="Prénom"
            value={formData.prenom}
            onChange={handleChange}
            required
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />

          <input
            name="telephone"
            placeholder="Téléphone"
            value={formData.telephone}
            onChange={handleChange}
            required
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />

          <input
            type="password"
            name="mdp"
            placeholder="Nouveau mot de passe (laisser vide pour ne pas changer)"
            value={formData.mdp}
            onChange={handleChange}
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />

          <input
            type="password"
            name="mdp_confirmation"
            placeholder="Confirmer le nouveau mot de passe"
            value={formData.mdp_confirmation}
            onChange={handleChange}
            className="col-span-2 p-2 rounded bg-gray-800 text-white"
          />

          {error && <div className="col-span-2 text-red-400">{error}</div>}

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
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white"
            >
              {submitting ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
