import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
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
      const res = await axios.post("/password/email", { email });
      setMessage(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'envoi du lien.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-200 p-4">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-lg w-full max-w-md">
        {/* Titre avec icône retour */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate("/")}
            className="mr-2 text-gray-400 hover:text-gray-200 text-lg font-bold"
            aria-label="Retour à l'accueil"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl font-bold text-center flex-1">Mot de passe oublié</h2>
        </div>

        {/* Message de succès */}
        {message && (
          <div className="bg-green-900 text-green-200 p-3 rounded-lg mb-4">{message}</div>
        )}

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-900 text-red-200 p-3 rounded-lg mb-4">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Adresse e-mail *</label>
            <input
              type="email"
              placeholder="exemple@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 rounded-lg text-white font-semibold"
          >
            {isLoading ? "Envoi..." : "Envoyer le lien"}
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
