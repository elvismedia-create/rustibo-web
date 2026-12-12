import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import ChristmasMenuSlider from "@/components/ChristmasMenuSlider";

export const metadata = {
  title: "Menú de Navidad en Alzira | Rustibó",
  description: "Descubre la Cena de Navidad de Rustibó en Alzira: entrantes, principales y postres especiales para celebrar y compartir.",
  alternates: { canonical: "/menu-navidad/" },
  openGraph: {
    title: "Cena de Navidad | Rustibó",
    description: "Un menú especial de Navidad para celebrar en Alzira.",
    url: "/menu-navidad/",
    images: [{ url: "/images/menu-navidad-rustibo.png", width: 1024, height: 1536, alt: "Menú Cena de Navidad Rustibó" }],
  },
};

export default function MenuNavidadPage() {
  return (
    <main className="christmas-page">
      <section className="christmas-intro">
        <div className="christmas-intro-copy">
          <p className="christmas-kicker"><Sparkles size={17} /> Edición especial</p>
          <h1>Cena de <em>Navidad</em></h1>
          <p className="christmas-intro-text">Un menú para compartir, celebrar y terminar el año con sabor Rustibó.</p>
          <div className="christmas-intro-actions">
            <a href="tel:962413948" className="christmas-primary-action"><Phone size={19} /> Reservar por teléfono</a>
            <Link href="/" className="christmas-secondary-action">Volver a Rustibó <ArrowRight size={18} /></Link>
          </div>
        </div>
        <div className="christmas-intro-art">
          <Image src="/images/menu-navidad-rustibo.png" alt="Cartel de la Cena de Navidad de Rustibó" fill priority sizes="(max-width: 640px) 88vw, 390px" />
        </div>
      </section>

      <ChristmasMenuSlider />

      <section className="christmas-contact-card">
        <p className="christmas-kicker"><Sparkles size={16} /> Rustibó Alzira</p>
        <h2>Haz que esta Navidad sea especial</h2>
        <p>Carrer Pastora, nº 9 · 96 241 39 48 · rustibo.net</p>
        <a href="tel:962413948" className="christmas-primary-action"><Phone size={19} /> Llamar a Rustibó</a>
      </section>
    </main>
  );
}
