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
    const mobileViewport = window.matchMedia("(max-width: 640px)");

    if (!section || !pin || !viewport || !track) {
      return;
    }

    section.classList.add("services-scroll--active");

    let scrollDistance = 0;
    let sectionTop = 0;
    let scrollFrame = 0;
    let currentOffset = 0;
    let lastFrameTime = 0;
    let hasPositioned = false;

    const renderPosition = (time: number) => {
      scrollFrame = 0;
      const progress =
        scrollDistance === 0
          ? 0
          : Math.min(
              1,
              Math.max(0, (window.scrollY - sectionTop) / scrollDistance),
            );
      const targetOffset = -scrollDistance * progress;

      if (!hasPositioned || !mobileViewport.matches) {
        currentOffset = targetOffset;
        lastFrameTime = 0;
        hasPositioned = true;
      } else {
        const elapsed = lastFrameTime === 0 ? 16 : time - lastFrameTime;
        const smoothing = 1 - Math.exp(-elapsed / 45);
        currentOffset += (targetOffset - currentOffset) * smoothing;
        lastFrameTime = time;

        if (Math.abs(targetOffset - currentOffset) < 0.5) {
          currentOffset = targetOffset;
          lastFrameTime = 0;
        } else {
          scrollFrame = window.requestAnimationFrame(renderPosition);
        }
      }

      track.style.transform = `translate3d(${currentOffset}px, 0, 0)`;
    };

    const updatePosition = () => {
      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(renderPosition);
      }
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
