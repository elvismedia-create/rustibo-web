"use client";

import { Download, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function PwaInstallPrompt() {
  const [installEvent, setInstallEvent] = useState(null);
  const [dismissed, setDismissed] = useState(false);
  const [device, setDevice] = useState(null);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    const userAgent = window.navigator.userAgent || "";
    const isIos = /iphone|ipad|ipod/i.test(userAgent) || (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1);
    const isMobile = isIos || /android|mobile/i.test(userAgent);

    const deviceInfo = { standalone, isIos, isMobile };
    const deviceTimer = window.setTimeout(() => setDevice(deviceInfo), 0);

    if (standalone || !isMobile) {
      return () => window.clearTimeout(deviceTimer);
    }

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallEvent(event);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.clearTimeout(deviceTimer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  if (!device || device.standalone || !device.isMobile || dismissed) return null;

  const installApp = async () => {
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };

  return (
    <aside className="pwa-install-prompt" aria-label="Instalar la aplicación Rustibó">
      <Download size={20} aria-hidden="true" />
      <div className="pwa-install-copy">
        <strong>Instala Rustibó como app</strong>
        <small>{device.isIos ? "Safari: Compartir → Añadir a pantalla de inicio" : "Chrome: menú ⋮ → Instalar aplicación"}</small>
      </div>
      {installEvent && <button type="button" onClick={installApp}>Instalar</button>}
      <button type="button" className="pwa-install-dismiss" onClick={() => setDismissed(true)} aria-label="Cerrar aviso">
        <X size={18} aria-hidden="true" />
      </button>
    </aside>
  );
}
