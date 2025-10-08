// components/QrScanner.jsx
import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QrScanner({ onScanSuccess, onScanError, stopAfterScan = true }) {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0,
    });

    scanner.render(
      (decodedText) => {
        onScanSuccess(decodedText);
        if (stopAfterScan) scanner.clear(); // stop après premier scan
      },
      (errorMessage) => {
        if (onScanError) onScanError(errorMessage);
      }
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, [onScanSuccess, onScanError, stopAfterScan]);

  return (
    <div
      id="reader"
      className="w-full max-w-sm mx-auto bg-gray-900 rounded-lg overflow-hidden"
    />
  );
}
