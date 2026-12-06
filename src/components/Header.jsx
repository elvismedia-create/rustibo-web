"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight, Home, MapPin, Menu, Phone, ShoppingBag, Star, Store } from "lucide-react";
import { categoriasData } from "@/data/menuData";

export default function Header() {
  const [isCartaOpen, setIsCartaOpen] = useState(false);
  const [isHomeHeaderHidden, setIsHomeHeaderHidden] = useState(false);
  const [noteCount, setNoteCount] = useState(0);
  const [notePulse, setNotePulse] = useState(false);
  const megaMenuRef = useRef(null);
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";

  const categorias = Object.entries(categoriasData).map(([key, data]) => ({
    slug: data.slug || data.id || key,
    ...data,
  }));

  const scrollMegaMenu = (direction) => {
    if (!megaMenuRef.current) return;
    megaMenuRef.current.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!isHome) {
      return undefined;
    }

    const onScroll = () => {
      setIsHomeHeaderHidden(window.scrollY > 120);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    const syncCount = (event) => {
      let items = event?.detail;
      if (!items) {
        try { items = JSON.parse(localStorage.getItem("rustibo-order-note") || "[]"); }
        catch { items = []; }
      }
      setNoteCount(Array.isArray(items) ? items.reduce((sum, item) => sum + (item.quantity || 0), 0) : 0);
    };
    syncCount();
    window.addEventListener("rustibo:order-note", syncCount);
    window.addEventListener("storage", syncCount);
    return () => {
      window.removeEventListener("rustibo:order-note", syncCount);
      window.removeEventListener("storage", syncCount);
    };
  }, []);

  useEffect(() => {
    let timer;
    const pulseNote = () => {
      setNotePulse(false);
      requestAnimationFrame(() => setNotePulse(true));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setNotePulse(false), 700);
    };
    window.addEventListener("rustibo:order-item-added", pulseNote);
    return () => {
      window.removeEventListener("rustibo:order-item-added", pulseNote);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <header className={`site-header top-0 z-50 border-b-2 border-[var(--color-green-border)] bg-[var(--color-white)] text-[var(--color-green-dark)] ${isHome ? "sticky is-home-header" : "relative"} ${isHomeHeaderHidden ? "is-home-header-hidden" : ""}`}>
        <div className="header-logo-shell">
          <div className="mobile-app-header mx-auto flex h-20 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
            <Link href="/" prefetch={false} className="mobile-wordmark-link flex shrink-0 items-center" aria-label="Ir a la página de inicio">
              <span className="mobile-wordmark hidden">RUSTIBO</span>
              <Image
                src="/images/rustibo_logo.png"
                alt="Rustibo"
                width={319}
                height={97}
                priority
                className="desktop-logo h-14 w-auto object-contain md:h-16"
              />
            </Link>

            <div className="mobile-header-actions hidden">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Carrer%20Pastora%2C%209%2C%20Alzira"
                className="mobile-header-location"
                target="_blank"
                rel="noreferrer"
                aria-label="Ver Rustibo en Google Maps"
              >
                <MapPin size={18} strokeWidth={2.5} />
              </a>
              <a href="tel:962413948" className="mobile-header-phone" aria-label="Llamar a Rustibo">
                <Phone size={18} strokeWidth={2.5} />
              </a>
            </div>

            <nav className="desktop-main-nav font-brand-menu ml-auto hidden items-center gap-8 text-xl uppercase lg:flex">
              <div
                className="relative flex h-20 items-center"
                onMouseEnter={() => setIsCartaOpen(true)}
                onMouseLeave={() => setIsCartaOpen(false)}
              >
                <Link
                  href="/carta"
                  prefetch={false}
                  className="flex items-center gap-2 text-[var(--color-green-dark)] hover:text-[var(--color-green-nav)]"
                  aria-expanded={isCartaOpen}
                >
                  <Menu size={18} />
                  Carta
                  <ChevronDown size={15} className={`transition-transform ${isCartaOpen ? "rotate-180" : ""}`} />
                </Link>

                <div className={`fixed left-0 right-0 top-20 overflow-hidden border-b border-t border-[var(--color-green-border)] bg-[var(--color-white)] ${isCartaOpen ? "block" : "hidden"}`}>
                  <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
                    <button
                      type="button"
                      onClick={() => scrollMegaMenu(-1)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-green-border)] text-[var(--color-green-dark)] hover:bg-[var(--color-green-bg)]"
                      aria-label="Ver categorías anteriores"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <div
                      ref={megaMenuRef}
                      className="flex flex-1 gap-3 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                    {categorias.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/categoria/${cat.slug}`}
                        prefetch={false}
                        className="group flex min-w-[190px] shrink-0 flex-col rounded-xl border border-[var(--color-green-border)] bg-[var(--color-white)] p-2 hover:bg-[var(--color-green-bg)]"
                      >
                        <span
                          className="h-24 w-full shrink-0 rounded-lg bg-cover bg-center"
                          style={{ backgroundImage: `url('${cat.imagenPrincipal}')` }}
                        />
                        <span className="mt-3">
                          <span className="font-brand-menu block text-2xl uppercase leading-tight text-[var(--color-green-dark)] group-hover:text-[var(--color-green-nav)]">
                            {cat.titulo}
                          </span>
                        </span>
                      </Link>
                    ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollMegaMenu(1)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-green-border)] text-[var(--color-green-dark)] hover:bg-[var(--color-green-bg)]"
                      aria-label="Ver más categorías"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
              <Link href="/promociones" prefetch={false} className="flex items-center gap-2 hover:text-[var(--color-green-nav)]">
                <Star size={18} />
                Promos
              </Link>
              <Link href="/novedades" prefetch={false} className="flex items-center gap-2 hover:text-[var(--color-green-nav)]">
                <Store size={18} />
                Novedades
              </Link>
              <a href="tel:962413948" className="flex items-center gap-2 hover:text-[var(--color-green-nav)]">
                <Phone size={18} />
                Pedir
              </a>
            </nav>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Carrer%20Pastora%2C%209%2C%20Alzira"
              target="_blank"
              rel="noreferrer"
              className="desktop-address-link ml-auto hidden min-w-0 items-center gap-3 rounded-xl border border-[var(--color-green-border)] bg-[var(--color-green-bg)] px-4 py-2 text-left lg:flex lg:max-w-xs"
            >
              <MapPin size={22} className="shrink-0 text-[var(--color-green-dark)]" />
              <span className="min-w-0">
                <span className="font-brand-menu block text-base uppercase leading-none text-[var(--color-green-dark)]">Domicilio o recogida</span>
                <span className="block truncate text-sm text-[var(--color-green-medium)]">Carrer Pastora, 9, Alzira</span>
              </span>
            </a>
          </div>
        </div>

        <div className="mobile-delivery-row flex items-center gap-3 border-b border-[var(--color-green-border)] bg-[var(--color-green-bg)] px-4 py-3 text-left lg:hidden">
          <Link href="/carta" prefetch={false} className="mobile-delivery-address flex min-w-0 flex-1 items-center gap-3">
            <MapPin size={22} className="shrink-0 text-[var(--color-green-dark)]" />
            <span className="min-w-0">
              <span className="font-brand-menu block text-base uppercase leading-none text-[var(--color-green-dark)]">Domicilio o recogida</span>
              <span className="block truncate text-sm text-[var(--color-green-medium)]">Carrer Pastora, 9, Alzira</span>
            </span>
          </Link>
          <a
            href="tel:962413948"
            className="mobile-delivery-phone flex shrink-0 items-center justify-center rounded-xl bg-[var(--color-lime)] text-[var(--color-green-dark)]"
            aria-label="Llamar a Rustibo"
          >
            <Phone size={24} strokeWidth={2.5} />
          </a>
        </div>

        <nav className="mobile-category-nav lg:hidden" aria-label="Categorías principales">
          <div className="mobile-category-scroll">
            <Link
              href="/promociones"
              prefetch={false}
              className={`mobile-category-link mobile-category-promo-link ${pathname === "/promociones" || pathname === "/promociones/" ? "is-active" : ""}`}
            >
              <Star size={15} strokeWidth={2.7} />
              Promo
            </Link>
            {categorias.map((cat) => {
              const href = `/categoria/${cat.slug}`;
              const isActive = pathname === href || pathname === `${href}/`;

              return (
                <Link
                  key={cat.slug}
                  href={href}
                  prefetch={false}
                  className={`mobile-category-link ${isActive ? "is-active" : ""}`}
                >
                  {cat.titulo}
                </Link>
              );
            })}
          </div>
        </nav>

      </header>

      <nav className="mobile-order-dock lg:hidden" aria-label="Acciones rápidas de pedido">
        <Link href="/carta" prefetch={false} className="mobile-order-dock-secondary">
          <ShoppingBag size={20} strokeWidth={2.5} />
          Carta
        </Link>
        <Link href="/promociones" prefetch={false} className="mobile-order-dock-secondary pwa-only-action pwa-promos">
          <Star size={19} strokeWidth={2.5} />
          Promos
        </Link>
        <a href="tel:962413948" className="mobile-order-dock-secondary pwa-only-action pwa-call">
          <Phone size={19} strokeWidth={2.5} />
          Llamar
        </a>
        <button type="button" className={`mobile-order-dock-primary ${notePulse ? "order-note-trigger-pulse" : ""}`} onClick={() => window.dispatchEvent(new Event("rustibo:open-order-note"))}>
          <ShoppingBag size={21} strokeWidth={2.6} />
          Mi nota{noteCount > 0 ? ` · ${noteCount}` : ""}
        </button>
      </nav>

      <nav className="pwa-app-nav" aria-label="Navegación de la aplicación">
        <Link href="/" prefetch={false} className={`pwa-app-nav-link ${isHome ? "is-active" : ""}`} aria-current={isHome ? "page" : undefined}>
          <Home size={21} strokeWidth={2.4} />
          <span>Inicio</span>
        </Link>
        <Link href="/carta" prefetch={false} className={`pwa-app-nav-link ${pathname.startsWith("/carta") || pathname.startsWith("/categoria/") ? "is-active" : ""}`} aria-current={pathname.startsWith("/carta") || pathname.startsWith("/categoria/") ? "page" : undefined}>
          <ShoppingBag size={21} strokeWidth={2.4} />
          <span>Carta</span>
        </Link>
        <Link href="/promociones" prefetch={false} className={`pwa-app-nav-link ${pathname.startsWith("/promociones") ? "is-active" : ""}`} aria-current={pathname.startsWith("/promociones") ? "page" : undefined}>
          <Star size={21} strokeWidth={2.4} />
          <span>Promos</span>
        </Link>
        <Link href="/novedades" prefetch={false} className={`pwa-app-nav-link ${pathname.startsWith("/novedades") || pathname.startsWith("/blog") ? "is-active" : ""}`} aria-current={pathname.startsWith("/novedades") || pathname.startsWith("/blog") ? "page" : undefined}>
          <Store size={21} strokeWidth={2.4} />
          <span>Novedades</span>
        </Link>
      </nav>

      <button
        type="button"
        className={`pwa-note-fab ${notePulse ? "order-note-trigger-pulse" : ""}`}
        onClick={() => window.dispatchEvent(new Event("rustibo:open-order-note"))}
        aria-label={`Abrir mi nota${noteCount > 0 ? `, ${noteCount} productos` : ""}`}
      >
        <ShoppingBag size={21} strokeWidth={2.6} />
        <span>Mi nota{noteCount > 0 ? ` · ${noteCount}` : ""}</span>
      </button>
    </>
  );
}
