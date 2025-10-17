import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft } from "lucide-react";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    setError("");

try {
    const res = await axios.post("/password/reset", {
      email,
      token,
      password,
      password_confirmation: confirm,
    });
    setMessage(res.data.message);

    // Retour automatique après 3 secondes
    setTimeout(() => {
      navigate("/login");
    }, 3000);
  } catch (err) {
    const errMsg = err.response?.data?.message || "Erreur lors de la réinitialisation.";
    setError(errMsg);

    // Si le token est invalide ou expiré, rediriger immédiatement
    if (errMsg.includes("Token")) {
      setTimeout(() => {
        navigate("/forgot-password", { state: { message: errMsg } });
      }, 2000); // petit délai pour que l'utilisateur voie le message
    }
  } finally {
    setIsLoading(false);
  }
};

  if (!token || !email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-200 p-4">
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg w-full max-w-md text-center">
          <p className="text-red-400">Token ou email manquant dans l’URL.</p>
          <button
            onClick={() => navigate("/login")}
            className="mt-4 text-blue-400 hover:underline"
          >
            Retour à la connexion
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-200 p-4">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg w-full max-w-md">
        {/* Titre avec icône retour */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate("/login")}
            className="mr-2 text-gray-400 hover:text-gray-200 text-lg font-bold"
            aria-label="Retour à la connexion"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl font-bold text-center flex-1">Réinitialiser le mot de passe</h2>
        </div>

        {/* Message de succès */}
        {message && (
          <div className="bg-green-900 text-green-200 p-3 rounded-lg mb-4 text-center">
            {message} <br />
            Redirection vers la connexion...
          </div>
        )}

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-900 text-red-200 p-3 rounded-lg mb-4">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Nouveau mot de passe *</label>
            <input
              type="password"
              placeholder="Nouveau mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Confirmer mot de passe *</label>
            <input
              type="password"
              placeholder="Confirmer mot de passe"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 rounded-lg text-white font-semibold"
          >
            {isLoading ? "Réinitialisation..." : "Réinitialiser"}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-400">
          <button
            onClick={() => navigate("/login")}
            className="text-blue-400 hover:underline"
          >
            Retour à la connexion
          </button>
        </div>
      </div>
    </div>
  );
}
