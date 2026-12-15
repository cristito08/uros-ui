"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";

export default function ScrollCarousel({
  heading,
  children,
}: Readonly<{
  heading: React.ReactNode;
  children: React.ReactNode;
}>) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const section = sectionRef.current;
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !pin || !viewport || !track) {
      return;
    }

    section.classList.add("services-scroll--active");

    let scrollDistance = 0;
    let sectionTop = 0;
    let scrollFrame = 0;

    const updatePosition = () => {
      if (scrollFrame) {
        return;
      }

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        const progress =
          scrollDistance === 0
            ? 0
            : Math.min(
                1,
                Math.max(0, (window.scrollY - sectionTop) / scrollDistance),
              );

        track.style.transform = `translate3d(${-scrollDistance * progress}px, 0, 0)`;
      });
    };

    const measure = () => {
      scrollDistance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      section.style.height = `${pin.getBoundingClientRect().height + scrollDistance}px`;
      sectionTop = section.getBoundingClientRect().top + window.scrollY;
      updatePosition();
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", updatePosition, { passive: true });

    measure();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", updatePosition);
      window.cancelAnimationFrame(scrollFrame);
      section.classList.remove("services-scroll--active");
      section.style.height = "";
      track.style.transform = "";
    };
  }, []);

  return (
    <section
      aria-labelledby="services-title"
      className="services-scroll"
      id="servicios"
      ref={sectionRef}
    >
      <div className="services-pin" ref={pinRef}>
        <div className="container services-pin__inner">
          {heading}
          <div
            aria-label="Carrusel de servicios. Desplázate hacia abajo para avanzar por las tarjetas."
            aria-roledescription="carrusel"
            className="service-carousel"
            ref={viewportRef}
            role="group"
          >
            <div className="service-track" ref={trackRef}>
              {children}
            </div>
          </div>
          <div aria-hidden="true" className="services-scroll-hint">
            DESLIZA HACIA ABAJO
            <ArrowDown size={15} strokeWidth={1.8} />
          </div>
        </div>
      </div>
    </section>
  );
}
