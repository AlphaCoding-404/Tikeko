import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Smartphone,
  Shield,
  Check,
  MapPin,
  Calendar,
} from "lucide-react";
import useEventDetails from "../../hooks/useEventDetails";
import usePayment from "../../hooks/usePayment";

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { evenement, loading } = useEventDetails(id);
  const { makePayment, loading: paymentLoading, error } = usePayment();

  const [paymentMethod, setPaymentMethod] = useState("Mvola");
  const [numero, setNumero] = useState(user.telephone || "");
  const [isSuccess, setIsSuccess] = useState(false);
  const [quantity, setQuantity] = useState(1); // nombre de billets

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (!evenement) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p>Événement introuvable</p>
      </div>
    );
  }

  const handlePayment = async () => {
    const result = await makePayment({
      evenement_id: evenement.id,
      methode: paymentMethod,
      numero: numero,
      quantite: quantity,
    });

    if (result?.tickets?.length > 0) {
      setIsSuccess(true);
      // Redirection vers le premier billet
      setTimeout(() => navigate(`/ticket/${result.tickets[0].id}`), 2000);
    }
  };

  const total = (evenement.tarif?.montant || 0) * quantity;

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-4 overflow-hidden">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gray-900 rounded-2xl p-8 text-center max-w-md w-full"
        >
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Paiement Réussi!</h2>
          <p className="text-gray-300 mb-6">
            Vous avez réservé {quantity} billet{quantity > 1 ? "s" : ""} avec
            succès. Vous allez être redirigé vers votre premier billet.
          </p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gray-950 text-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 flex items-center">
        <button onClick={() => navigate("/")} className="p-2 mr-2">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold">Finaliser la réservation</h1>
      </div>

      <div className="container mx-auto px-4 py-6 max-w-2xl">
        {/* Récapitulatif */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 rounded-xl p-4 mb-6"
        >
          <h2 className="text-lg font-semibold mb-3">{evenement?.titre}</h2>
          <div className="flex items-center text-sm text-gray-400 mb-2">
            <Calendar className="w-4 h-4 mr-2" />
            <span>
              {evenement?.dateEvenement} • {evenement?.heure}
            </span>
          </div>
          <div className="flex items-center text-sm text-gray-400 mb-3">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{evenement?.lieu}</span>
          </div>

          {/* Sélecteur de quantité */}
          <div className="flex justify-between items-center border-t border-gray-800 pt-3 mt-3">
            <span className="text-sm">Nombre de billets</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1 bg-gray-800 rounded-lg text-lg font-bold"
              >
                −
              </button>
              <span className="text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1 bg-gray-800 rounded-lg text-lg font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Total avec séparateur de milliers */}
          <div className="flex justify-between items-center pt-3 border-t border-gray-800 mt-3">
            <span className="text-sm">Total</span>
            <span className="font-bold text-lg">
              {total.toLocaleString("fr-FR")} MGA
            </span>
          </div>
        </motion.div>

        {/* Input numéro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-gray-900 rounded-xl p-4 mb-6"
        >
          <label className="block text-gray-400 mb-2">Numéro MVola</label>
          <input
            type="text"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="034xxxxxxxx"
          />
        </motion.div>

        {/* Méthodes de paiement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-900 rounded-xl p-4 mb-6"
        >
          <h3 className="font-semibold mb-4">Méthode de paiement</h3>
          <div className="space-y-3">
            {["Sur place","Mvola", "Orange Money", "Airtel Money", "Visa"].map((method) => (
              <div
                key={method}
                className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition ${
                  paymentMethod === method
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-gray-700 hover:border-gray-600"
                }`}
                onClick={() => setPaymentMethod(method)}
              >
                <Smartphone className="w-6 h-6 mr-3 text-blue-400" />
                <span className="font-medium">{method}</span>
                {paymentMethod === method && (
                  <div className="ml-auto w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bouton de paiement */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={handlePayment}
          disabled={paymentLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-4 rounded-xl font-semibold shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {paymentLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Traitement en cours...
            </div>
          ) : (
            `Payer ${total.toLocaleString("fr-FR")} MGA`
          )}
        </motion.button>

        {error && <p className="text-red-500 mt-4">{error}</p>}
      </div>

      {/* Sécurité */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-center text-sm text-gray-500 mb-6"
      >
        <Shield className="w-4 h-4 mr-2 text-green-400" />
        <span>Paiement 100% sécurisé et crypté</span>
      </motion.div>
    </div>
  );
}
