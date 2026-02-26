import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { QrCode, Ticket, Calendar, LogOut, Check } from "lucide-react";
import { useEvents } from "../../hooks/useOrgEvenement";
import { useBillets } from "../../hooks/useOrgBillet";
import { useBilletValidation } from "../../hooks/useBilletValidation";
import QrScanner from "./QrScanner";

export default function OrganisateurDashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("scanner");
  const [scanResult, setScanResult] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [ticketData, setTicketData] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const userId = location.state?.userId || user?.id;

  const { events } = useEvents(userId);
  const { billets } = useBillets(selectedEvent?.id);
  const { validateTicket } = useBilletValidation();

  useEffect(() => {
    if (events.length > 0 && !selectedEvent) setSelectedEvent(events[0]);
  }, [events]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // --- Sons ---
  const playBeep = () => {
    const audio = new Audio("/sounds/beepSucess.wav");
    audio.volume = 0.6;
    audio.play().catch(() => {});
  };

  const playError = () => {
    const audio = new Audio("/sounds/beepError.wav");
    audio.volume = 0.6;
    audio.play().catch(() => {});
  };

  // --- Scan manuel ---
  const handleScanManual = () => {
    if (!ticketData.trim()) {
      alert("Veuillez entrer un code de ticket");
      return;
    }

    setScanning(true);
    setTimeout(() => {
      const foundTicket = billets.find(
        (t) => t.qr_code?.trim().toLowerCase() === ticketData.trim().toLowerCase()
      );

      if (foundTicket) {
        setScanResult(foundTicket);
      } else {
        setScanResult({ error: "Ticket non trouvé ou invalide" });
      }

      setScanning(false);
    }, 500);
  };

  // --- Validation ticket ---
  const handleValidateTicket = async () => {
    if (!scanResult) return;
    try {
      await validateTicket(scanResult.qr_code);
      setModalMessage(`✅ Ticket ${scanResult.qr_code} validé avec succès !`);
      setShowModal(true);
      setTimeout(() => setShowModal(false), 3000);
      setScanResult(null);
      setTicketData("");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la validation du ticket.");
    }
  };

  const filteredTickets = selectedEvent
    ? billets.filter((ticket) => ticket.evenement_id === selectedEvent.id)
    : [];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      {/* Header */}
      <header className="bg-gray-900 p-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">Dashboard Organisateur</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-300">
            Bonjour, <span className="font-semibold">{user?.prenom}</span>
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
          >
            <LogOut size={16} /> Déconnexion
          </button>
        </div>
      </header>

      <div className="p-4">
        {/* Navigation */}
        <div className="flex border-b border-gray-700 mb-6">
          {[
            { id: "scanner", label: "Scanner", icon: <QrCode size={18} /> },
            { id: "evenements", label: "Événements", icon: <Calendar size={18} /> },
            { id: "billets", label: "Billets", icon: <Ticket size={18} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`flex items-center gap-2 px-4 py-2 font-medium transition-all duration-200
                ${
                  activeTab === tab.id
                    ? "border-b-2 border-blue-500 text-blue-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* --- Scanner --- */}
        {activeTab === "scanner" && (
          <div className="space-y-6">
            <div className="bg-gray-900 p-4 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold mb-4">📷 Scanner un ticket</h2>

              {/* Sélection événement */}
              <div className="mb-4">
                <label className="block text-sm mb-1">Sélectionner un événement</label>
                <select
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700"
                  value={selectedEvent?.id || ""}
                  onChange={(e) =>
                    setSelectedEvent(
                      events.find((ev) => ev.id === parseInt(e.target.value))
                    )
                  }
                >
                  {events.map((event) => (
                    <option key={event.id} value={event.id}>
                      {event.titre} - {event.dateEvenement}
                    </option>
                  ))}
                </select>
              </div>

              {/* Scan manuel */}
              <div className="mb-4">
                <label className="block text-sm mb-1">Code du ticket</label>
                <input
                  type="text"
                  placeholder="Ex: TKT001"
                  className="w-full p-2 rounded bg-gray-800 border border-gray-700"
                  value={ticketData}
                  onChange={(e) => setTicketData(e.target.value)}
                />
              </div>
              <button
                onClick={handleScanManual}
                disabled={scanning || !selectedEvent}
                className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded font-medium disabled:opacity-50"
              >
                {scanning ? "⏳ Scan en cours..." : "Scanner manuellement"}
              </button>

              {/* Scan caméra */}
              <div className="mt-4">
                {!cameraActive ? (
                  <button
                    onClick={() => setCameraActive(true)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded font-medium"
                  >
                    📹 Scanner avec la caméra
                  </button>
                ) : (
                  <>
                    <QrScanner
                      onScanSuccess={async (code) => {
                        const foundTicket = billets.find(
                          (t) => t.qr_code?.trim() === code.trim()
                        );

                        if (!foundTicket) {
                          playError();
                          setModalMessage("❌ Ticket non reconnu ou invalide");
                        } else if (foundTicket.etat === "utilisé") {
                          playError();
                          setModalMessage(
                            `❌ Ticket ${foundTicket.qr_code} déjà utilisé`
                          );
                        } else {
                          try {
                            await validateTicket(foundTicket.qr_code);
                            playBeep();
                            setModalMessage(
                              `✅ Ticket ${foundTicket.qr_code} validé avec succès !`
                            );
                          } catch (err) {
                            console.error("Erreur validation ticket:", err);
                            playError();
                            setModalMessage(`❌ Erreur lors de la validation`);
                          }
                        }

                        // ✅ Ferme proprement la caméra après affichage de la modale
                        setShowModal(true);
                        setTimeout(() => {
                          setShowModal(false);
                          setCameraActive(false);
                        }, 3000);
                      }}
                      onScanError={(err) =>
                        console.warn("Erreur de scan :", err)
                      }
                    />
                    <button
                      onClick={() => setCameraActive(false)}
                      className="w-full mt-2 bg-red-600 hover:bg-red-700 py-2 rounded font-medium"
                    >
                      ✖️ Arrêter la caméra
                    </button>
                  </>
                )}
              </div>

              {/* Résultat scan manuel */}
              {scanResult && (
                <div className="bg-gray-900 p-4 rounded-lg shadow-md mt-4 transition-all duration-200">
                  <h3 className="text-lg font-semibold mb-2">
                    Résultat du scan manuel
                  </h3>
                  {scanResult.error ? (
                    <div className="text-red-400">{scanResult.error}</div>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-gray-400 text-sm">Client</p>
                          <p className="font-medium">
                            {scanResult.client?.prenom}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Type</p>
                          <p className="font-medium">
                            {scanResult.evenement?.tarif?.type}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Prix</p>
                          <p className="font-medium">
                            {scanResult.evenement?.tarif?.montant}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Statut</p>
                          <span
                            className={`px-2 py-1 rounded text-xs ${
                              scanResult.etat === "utilisé"
                                ? "bg-red-900 text-red-200"
                                : "bg-green-900 text-green-200"
                            }`}
                          >
                            {scanResult.etat}
                          </span>
                        </div>
                      </div>
                      {scanResult.etat !== "utilisé" && (
                        <button
                          onClick={handleValidateTicket}
                          className="w-full bg-green-600 hover:bg-green-700 py-2 rounded font-medium"
                        >
                          ✅ Valider l'entrée
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- Modale --- */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-80 text-center">
              <Check className="mx-auto mb-3 text-green-400" size={36} />
              <p className="mb-4">{modalMessage}</p>
            </div>
          </div>
        )}

        {/* --- Événements --- */}
        {activeTab === "evenements" && (
          <div>
            <h2 className="text-lg font-semibold mb-4">🎉 Mes événements</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="bg-gray-900 p-4 rounded-lg shadow hover:scale-[1.02] transition"
                >
                  <h3 className="font-semibold text-lg mb-2">{event.titre}</h3>
                  <p className="text-gray-400 mb-1">
                    {event.dateEvenement} à {event.heure}
                  </p>
                  <p className="text-gray-400 mb-3">{event.lieu}</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-gray-800 p-2 rounded">
                      <p className="text-sm text-gray-400">Total</p>
                      <p className="font-bold">{event.nombre_de_place}</p>
                    </div>
                    <div className="bg-gray-800 p-2 rounded">
                      <p className="text-sm text-gray-400">Scannés</p>
                      <p className="font-bold text-green-400">
                        {
                          billets.filter(
                            (t) =>
                              t.evenement_id === event.id &&
                              t.etat === "utilisé"
                          ).length
                        }
                      </p>
                    </div>
                    <div className="bg-gray-800 p-2 rounded">
                      <p className="text-sm text-gray-400">Restants</p>
                      <p className="font-bold">
                        {event.nombre_de_place -
                          billets.filter(
                            (t) =>
                              t.evenement_id === event.id &&
                              t.etat === "utilisé"
                          ).length}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- Billets --- */}
        {activeTab === "billets" && (
          <div>
            <h2 className="text-lg font-semibold mb-4">
              🎟️ Billets à scanner
            </h2>
            <div className="mb-4">
              <label className="block text-sm mb-2">Filtrer par événement</label>
              <select
                className="w-full p-2 rounded bg-gray-800 border border-gray-700"
                value={selectedEvent?.id || ""}
                onChange={(e) =>
                  setSelectedEvent(
                    events.find((ev) => ev.id === parseInt(e.target.value))
                  )
                }
              >
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.titre} - {event.dateEvenement}
                  </option>
                ))}
              </select>
            </div>

            {selectedEvent ? (
              filteredTickets.length > 0 ? (
                <div className="overflow-x-auto rounded-lg shadow">
                  <table className="w-full bg-gray-900">
                    <thead>
                      <tr className="border-b border-gray-700 text-gray-300">
                        <th className="p-3 text-left">Code</th>
                        <th className="p-3 text-left">Client</th>
                        <th className="p-3 text-left">Type</th>
                        <th className="p-3 text-left">Etat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTickets.map((ticket) => (
                        <tr
                          key={ticket.id}
                          className="border-b border-gray-800 hover:bg-gray-800/50"
                        >
                          <td className="p-3">{ticket.qr_code}</td>
                          <td className="p-3">{ticket.client?.prenom}</td>
                          <td className="p-3">
                            {ticket.evenement?.tarif?.type}
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                ticket.etat === "utilisé"
                                  ? "bg-red-900 text-red-200"
                                  : "bg-green-900 text-green-200"
                              }`}
                            >
                              {ticket.etat}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-400">
                  Aucun billet pour cet événement.
                </p>
              )
            ) : (
              <p className="text-gray-400">Veuillez sélectionner un événement.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
