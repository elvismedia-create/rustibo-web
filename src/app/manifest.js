export default function manifest() {
  return {
    name: "Rustibó | Comida para llevar en Alzira",
    short_name: "Rustibó",
    description: "Carta de Rustibó: comida para llevar y a domicilio en Alzira.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#ffffff",
    theme_color: "#c8e635",
    lang: "es-ES",
    categories: ["food", "restaurant", "shopping"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
