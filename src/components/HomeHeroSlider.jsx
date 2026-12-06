"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

const heroSlides = [
  {
    eyebrow: "Recién hecho",
    title: "Sabor Rustibo",
    highlight: "recién hecho!",
    text: "Pizzas, bocadillos, kebabs y caprichos dulces listos para llevar o recibir en casa. Tú llamas, nosotros lo preparamos.",
    image: "/images/novedades-postre-tarritos-rustibo.jpg",
    video: "/video/hero-rustibo-tarritos.mp4",
    secondaryHref: "/carta",
    secondaryLabel: "Ver carta",
  },
  {
    eyebrow: "Para llevar y domicilio",
    title: "Pide Rustibo",
    highlight: "y disfruta!",
    text: "Comida recién hecha para recoger o recibir en casa en Alzira. Llama y te lo preparamos al momento.",
    image: "/images/hero-rustibo-comidas-para-llevar.jpg",
    secondaryHref: "/carta",
    secondaryLabel: "Ver carta",
  },
  {
    eyebrow: "Nuevos postres",
    title: "Tarritos dulces",
    highlight: "para rematar!",
    text: "Kinder, carrot cake y horchata con fartons en temporada. Añade un tarrito a tu pedido y termina la cena como toca.",
    image: "/images/novedades-postre-tarritos-rustibo.jpg",
    secondaryHref: "/categoria/postres",
    secondaryLabel: "Ver postres",
  },
];

export default function HomeHeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showVideo, setShowVideo] = useState(true);
  const slides = showVideo ? heroSlides : heroSlides.filter((slide) => !slide.video);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData === true;
    if (!reduceMotion && !saveData) return;

    const frame = window.requestAnimationFrame(() => setShowVideo(false));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="home-hero group relative min-h-[520px] overflow-hidden rounded-[28px] border border-[var(--color-green-border)] bg-[var(--color-green-dark)] text-[var(--color-white)]">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`home-hero-slide ${index === activeSlide ? "is-active" : ""}`}
          inert={index !== activeSlide}
        >
          {slide.video && showVideo && index === activeSlide ? (
            <video
              className="home-hero-slide-media absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={slide.image}
              aria-hidden="true"
              onError={() => setShowVideo(false)}
            >
              <source src={slide.video} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={slide.image}
              alt=""
              fill
              preload={index === activeSlide && index === 0}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="home-hero-slide-media absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          <div className="home-hero-content relative z-10 flex min-h-[520px] max-w-lg flex-col items-start justify-center px-6 py-10 sm:px-10 lg:px-14 bg-gradient-to-r from-[var(--color-green-dark)] via-[var(--color-green-dark)]/80 to-transparent">
            <span className="font-brand-menu mb-3 inline-flex w-fit rounded-full bg-[var(--color-lime)] px-4 py-2 text-lg uppercase text-[var(--color-green-dark)]">
              {slide.eyebrow}
            </span>
            {index === 0 ? (
              <h1 className="text-4xl uppercase leading-none text-[var(--color-white)] sm:text-5xl lg:text-6xl">
                <span className="block whitespace-nowrap">{slide.title}</span>
                <span className="block text-[var(--color-lime)]">{slide.highlight}</span>
              </h1>
            ) : (
              <h2 className="text-4xl uppercase leading-none text-[var(--color-white)] sm:text-5xl lg:text-6xl">
                <span className="block whitespace-nowrap">{slide.title}</span>
                <span className="block text-[var(--color-lime)]">{slide.highlight}</span>
              </h2>
            )}
            <p className="mt-2 max-w-[410px] text-base font-semibold leading-snug text-[var(--color-white)] sm:text-lg lg:max-w-[460px]">
              {slide.text}
            </p>
            <div className="home-hero-actions mt-7 flex flex-wrap gap-4">
              <a href="tel:962413948" aria-label="Llamar ahora" tabIndex={index === activeSlide ? undefined : -1} className="order-button font-brand-menu inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-xl uppercase">
                <span className="home-hero-action-label">Llamar ahora</span>
                <Phone size={22} />
              </a>
              <Link href={slide.secondaryHref} aria-label={slide.secondaryLabel} tabIndex={index === activeSlide ? undefined : -1} className="font-brand-menu inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--color-white)] px-8 py-4 text-xl uppercase text-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-green-dark)]">
                <span className="home-hero-action-label">{slide.secondaryLabel}</span>
                <ArrowRight size={22} />
              </Link>
            </div>
          </div>
        </div>
      ))}

      <div className="home-hero-dots" aria-label="Slides del hero">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            className={`home-hero-dot ${index === activeSlide ? "is-active" : ""}`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Ver ${slide.title}`}
          />
        ))}
      </div>
    </div>
  );
}
