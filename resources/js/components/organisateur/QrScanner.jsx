import React, { useEffect, useState, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function QrScanner({
  onScanSuccess,
  onScanError,
  stopAfterScan = true,
}) {
  const [cameras, setCameras] = useState([]);
  const [cameraIndex, setCameraIndex] = useState(0);
  const html5QrCodeRef = useRef(null);

  // Charger la liste des caméras disponibles
  useEffect(() => {
    Html5Qrcode.getCameras()
      .then((devices) => {
        if (devices && devices.length > 0) {
          // Cherche une caméra dorsale par défaut
          const backIndex = devices.findIndex((d) =>
            d.label.toLowerCase().includes("back")
          );
          setCameras(devices);
          setCameraIndex(backIndex !== -1 ? backIndex : 0);
        } else {
          throw new Error("Aucune caméra détectée.");
        }
      })
      .catch((err) => {
        console.error("Erreur détection caméra :", err);
        if (onScanError) onScanError(err.message);
      });
  }, [onScanError]);

  // Démarrage / arrêt du scanner selon la caméra active
  useEffect(() => {
    if (cameras.length === 0) return;

    const selectedCamera = cameras[cameraIndex];
    if (!selectedCamera) return;

    const qrRegionId = "reader";
    const html5QrCode = new Html5Qrcode(qrRegionId);
    html5QrCodeRef.current = html5QrCode;

    const startScanner = async () => {
      try {
        await html5QrCode.start(
          selectedCamera.id,
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0,
          },
          (decodedText) => {
            onScanSuccess(decodedText);
            if (stopAfterScan) stopCamera();
          },
          (errorMessage) => {
            if (onScanError) onScanError(errorMessage);
          }
        );
      } catch (err) {
        console.error("Erreur démarrage scanner:", err);
        if (onScanError) onScanError(err.message);
      }
    };

    const stopCamera = async () => {
      try {
        await html5QrCode.stop();
        await html5QrCode.clear();
        if (window.stream) {
          window.stream.getTracks().forEach((track) => track.stop());
        }
      } catch (err) {
        console.warn("Erreur arrêt caméra:", err);
      }
    };

    startScanner();

    return () => {
      stopCamera();
    };
  }, [cameraIndex, cameras, onScanSuccess, onScanError, stopAfterScan]);

  // 🔁 Fonction pour inverser la caméra
  const switchCamera = () => {
    if (cameras.length < 2) return;
    setCameraIndex((prev) => (prev + 1) % cameras.length);
  };

  return (
    <div className="flex flex-col items-center space-y-3">
      {/* ✅ Bouton inverser caméra */}
      {cameras.length > 1 && (
        <button
          onClick={switchCamera}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full text-sm"
        >
          🔁 Inverser caméra
        </button>
      )}

      {/* ✅ Zone du scanner */}
      <div
        id="reader"
        className="w-full max-w-sm mx-auto bg-gray-900 rounded-lg overflow-hidden"
      />
    </div>
  );
}
