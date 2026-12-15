"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Menu } from "lucide-react";

const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
  "Hola, quiero cotizar un servicio industrial con UROS.",
)}`;

const navigationItems = [
  { label: "INICIO", href: "#inicio" },
  { label: "SERVICIOS", href: "#servicios" },
  { label: "QUIÉNES SOMOS", href: "#nosotros" },
  { label: "COTIZAR", href: whatsappUrl, external: true },
  { label: "CONTACTO", href: "#contacto" },
];

export default function SiteHeader({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const toggle = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const links = Array.from(
        menuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [],
      );
      const firstLink = links[0];
      const lastLink = links.at(-1);

      if (event.shiftKey && document.activeElement === firstLink) {
        event.preventDefault();
        lastLink?.focus();
      } else if (!event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        firstLink?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      toggle?.focus();
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          {children}
          <div className="site-header__actions">
            <a
              aria-label="Escríbenos por WhatsApp"
              className="whatsapp-button"
              href={whatsappUrl}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" size={25} strokeWidth={2.2} />
            </a>
            <button
              aria-controls="site-menu-panel"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              className="menu-toggle"
              onClick={() => setIsOpen((open) => !open)}
              ref={toggleRef}
              type="button"
            >
              <span className="menu-toggle__label">
                {isOpen ? "CERRAR" : "MENÚ"}
              </span>
              <Menu
                aria-hidden="true"
                className="menu-toggle__icon"
                size={25}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!isOpen}
        className={`menu-overlay${isOpen ? " menu-overlay--open" : ""}`}
        id="site-menu-panel"
        ref={menuRef}
      >
        <nav aria-label="Navegación principal" className="menu-overlay__links">
          {navigationItems.map((item) => (
            <a
              href={item.href}
              key={item.label}
              onClick={closeMenu}
              rel={item.external ? "noreferrer" : undefined}
              target={item.external ? "_blank" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="menu-contact">
          <p className="menu-contact__heading">CONTACTO DIRECTO</p>
          <a
            className="menu-contact__link"
            href={whatsappUrl}
            onClick={closeMenu}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={19} />
            Escríbenos por WhatsApp
          </a>
          <p className="menu-contact__location">Torreón y La Laguna, México</p>
        </div>
      </div>
    </>
  );
}
