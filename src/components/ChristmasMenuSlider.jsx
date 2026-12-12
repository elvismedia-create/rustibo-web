"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const menuSlides = [
  {
    id: "entrantes",
    label: "Entrantes",
    title: "Para empezar",
    note: "Bocados especiales para abrir la cena.",
    items: [
      ["Twister de vieira al cava", "4 unidades", "5,00 €"],
      ["Brocheta de gambón con algas", "1 unidad", "3,50 €"],
      ["Torpedo de langostino", "4 unidades", "5,00 €"],
      ["Ensalada especial con queso de cabra", "", "5,50 €"],
      ["Vieira con langostino", "", "5,50 €"],
    ],
  },
  {
    id: "principal",
    label: "Principal",
    title: "El plato fuerte",
    note: "Todos los platos van acompañados de guarnición.",
    items: [
      ["Confit de pato", "", "12,00 €"],
      ["Carrillada de ternera con salsa de boletus", "", "12,00 €"],
      ["Codillo asado a baja temperatura con salsa", "", "12,00 €"],
      ["Salmón a las finas hierbas", "", "12,00 €"],
    ],
  },
  {
    id: "postres",
    label: "Postres",
    title: "Un final dulce",
    note: "El broche perfecto para una noche especial.",
    items: [
      ["Tarro de chocolate Kinder", "", "4,50 €"],
      ["Tarro de carrot cake", "", "4,50 €"],
    ],
  },
];

function MenuItems({ slide }) {
  return (
    <div className="christmas-menu-items">
      {slide.items.map(([name, detail, price]) => (
        <div className="christmas-menu-item" key={`${name}-${price}`}>
          <div>
            <strong>{name}</strong>
            {detail ? <span>{detail}</span> : null}
          </div>
          <span className="christmas-menu-dots" aria-hidden="true" />
          <b>{price}</b>
        </div>
      ))}
    </div>
  );
}

function SlideControls({ activeSlide, setActiveSlide }) {
  const goTo = (direction) => {
    setActiveSlide((current) => (current + direction + menuSlides.length) % menuSlides.length);
  };

  return (
    <div className="christmas-slider-controls">
      <button type="button" onClick={() => goTo(-1)} aria-label="Sección anterior">
        <ChevronLeft size={20} />
      </button>
      <div className="christmas-slider-dots" aria-label="Secciones del menú">
        {menuSlides.map((slide, index) => (
          <button
            type="button"
            key={slide.id}
            className={index === activeSlide ? "is-active" : ""}
            onClick={() => setActiveSlide(index)}
            aria-label={`Ver ${slide.label}`}
            aria-current={index === activeSlide ? "true" : undefined}
          />
        ))}
      </div>
      <button type="button" onClick={() => goTo(1)} aria-label="Siguiente sección">
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

export default function ChristmasMenuSlider() {
  const [desktopSlide, setDesktopSlide] = useState(0);
  const [mobileSlide, setMobileSlide] = useState(0);
  const desktopContent = menuSlides[desktopSlide];
  const mobileContent = menuSlides[mobileSlide];

  return (
    <section className="christmas-menu-sliders" aria-label="Menú de Navidad">
      <div className="christmas-slider-desktop">
        <div className="christmas-slider-layout">
          <div className="christmas-slider-poster">
            <Image src="/images/menu-navidad-rustibo.png" alt="Menú Cena de Navidad Rustibó" fill sizes="(max-width: 1180px) 42vw, 520px" />
          </div>
          <div className="christmas-slider-copy">
            <p className="christmas-kicker"><Sparkles size={16} /> Menú especial Rustibó</p>
            <h2>{desktopContent.title}</h2>
            <p className="christmas-slide-label">{desktopContent.label}</p>
            <MenuItems slide={desktopContent} />
            <p className="christmas-slide-note">{desktopContent.note}</p>
          </div>
        </div>
        <SlideControls activeSlide={desktopSlide} setActiveSlide={setDesktopSlide} />
      </div>

      <div className="christmas-slider-mobile">
        <div className="christmas-mobile-poster">
          <Image src="/images/menu-navidad-rustibo.png" alt="Cena de Navidad Rustibó" fill sizes="100vw" />
        </div>
        <div className="christmas-mobile-copy">
          <p className="christmas-kicker"><Sparkles size={14} /> Menú de Navidad</p>
          <p className="christmas-slide-label">{mobileContent.label}</p>
          <h2>{mobileContent.title}</h2>
          <MenuItems slide={mobileContent} />
          <p className="christmas-slide-note">{mobileContent.note}</p>
        </div>
        <SlideControls activeSlide={mobileSlide} setActiveSlide={setMobileSlide} />
      </div>
    </section>
  );
}
