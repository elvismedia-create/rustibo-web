"use client";

import { Download, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function PwaInstallPrompt() {
  const [installEvent, setInstallEvent] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallEvent(event);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  }, []);

  if (!installEvent || dismissed) return null;

  const installApp = async () => {
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };

  return (
    <aside className="pwa-install-prompt" aria-label="Instalar la aplicación Rustibó">
      <Download size={20} aria-hidden="true" />
      <span>Instala Rustibó en tu móvil</span>
      <button type="button" onClick={installApp}>Instalar</button>
      <button type="button" className="pwa-install-dismiss" onClick={() => setDismissed(true)} aria-label="Cerrar aviso">
        <X size={18} aria-hidden="true" />
      </button>
    </aside>
  );
}
