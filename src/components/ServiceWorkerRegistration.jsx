"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    const standaloneQuery = window.matchMedia("(display-mode: standalone)");
    const syncStandaloneClass = () => {
      document.documentElement.classList.toggle("pwa-standalone", standaloneQuery.matches || window.navigator.standalone === true);
    };

    syncStandaloneClass();
    standaloneQuery.addEventListener?.("change", syncStandaloneClass);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" })
        .then((registration) => registration.update())
        .catch(() => {
          // La web funciona con normalidad aunque el registro no esté disponible.
        });
    }

    return () => standaloneQuery.removeEventListener?.("change", syncStandaloneClass);
  }, []);

  return null;
}
