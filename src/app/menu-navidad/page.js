import { Phone, Sparkles } from "lucide-react";
import ChristmasMenuSlider from "@/components/ChristmasMenuSlider";
import BackLink from "@/components/BackLink";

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
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <BackLink />
        <div className="category-hero-card christmas-category-hero relative overflow-hidden rounded-[28px] border border-[var(--color-green-border)] bg-[var(--color-green-dark)] text-[var(--color-white)]">
          <div
            className="category-hero-media absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/menu-navidad-rustibo-alzira-2026.webp')" }}
          />
          <div className="christmas-category-hero-overlay absolute inset-0" aria-hidden="true" />
          <div className="category-hero-content christmas-category-hero-content relative z-10 max-w-lg px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
            <p className="christmas-kicker"><Sparkles size={17} /> Edición especial</p>
            <h1 className="category-hero-title mt-3 uppercase leading-none">Cena de Navidad</h1>
            <p className="category-hero-description mt-4 font-normal leading-relaxed text-[var(--color-white)]">Un menú especial para compartir, celebrar y terminar el año con sabor Rustibó.</p>
            <a href="tel:962413948" className="order-button font-brand-menu mt-5 inline-flex items-center gap-2 rounded-2xl px-7 py-4 text-xl uppercase">
              <Phone size={21} />
              Reservar por teléfono
            </a>
          </div>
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
