import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Droplet,
  Factory,
  Gauge,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Waves,
} from "lucide-react";
import ScrollReveal from "./scroll-reveal";
import ScrollCarousel from "./scroll-carousel";
import SiteHeader from "./site-header";

const services = [
  {
    title: "Limpieza de fosas",
    description:
      "Succión y limpieza profunda para fosas sépticas, cárcamos y sistemas de almacenamiento.",
    icon: Droplet,
    image: "/images/uros-img-limpieza-fosa.png",
    className: "service-card--wide",
  },
  {
    title: "Equipos tipo Vactor",
    description:
      "Unidades de alto rendimiento para atender operaciones exigentes, con seguridad y precisión.",
    icon: Truck,
    image: "/images/uros-img-vactor.png",
    className: "",
  },
  {
    title: "Desazolve de drenajes",
    description:
      "Limpieza especializada y mantenimiento preventivo de líneas y redes de drenaje.",
    icon: Waves,
    image: "/images/uros-img-desazolve.png",
    className: "",
  },
  {
    title: "Trampas de grasa",
    description:
      "Retiro responsable de residuos y mantenimiento para mantener tus instalaciones operando.",
    icon: Gauge,
    image: "/images/uros-img-trampas-grasa.png",
    className: "",
  },
  {
    title: "Plantas de tratamiento",
    description:
      "Atención operativa y soluciones para el manejo y tratamiento de aguas residuales.",
    icon: Factory,
    image: "/images/uros-img-planta-tratamiento.png",
    className: "service-card--wide",
  },
];

const trustPoints = [
  "Personal capacitado",
  "Equipo especializado",
  "Atención a empresas",
  "Servicio programado",
];

function UrosLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      aria-label="UROS - Inicio"
      className={`brand${compact ? " brand--compact" : ""}`}
      href="#inicio"
    />
  );
}

function QuoteLink({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const message = encodeURIComponent(
    "Hola, quiero cotizar un servicio industrial con UROS.",
  );

  return (
    <a
      className={`button button--primary ${className}`}
      href={`https://wa.me/?text=${message}`}
      rel="noreferrer"
      target="_blank"
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={17} />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader>
        <UrosLogo compact />
      </SiteHeader>
      <main>
        <ScrollReveal />

      <section aria-labelledby="hero-title" className="hero" id="inicio">
        <div className="hero__image">
          <Image
            alt=""
            className="hero__image-asset"
            fetchPriority="high"
            fill
            preload
            sizes="100vw"
            src="/images/uros-img-01.png"
          />
        </div>
        <div className="container hero__content" data-reveal="up">
          <p className="eyebrow hero__eyebrow">
            <span className="eyebrow__line" />
            SOLUCIONES INDUSTRIALES · TORREÓN Y LA LAGUNA
          </p>
          <h1 id="hero-title">
            Resolvemos lo que
            <br />
            <span>mantiene tu industria</span>
            <br />
            en movimiento.
          </h1>
          <p className="hero__copy">
            Servicios especializados de limpieza, succión y saneamiento para
            operaciones que no pueden detenerse.
          </p>
          <div className="hero__actions">
            <QuoteLink>Hablemos de tu proyecto</QuoteLink>
            <a className="text-link" href="#servicios">
              Conoce nuestros servicios <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
          <div className="hero__location">
            <MapPin aria-hidden="true" size={15} />
            Torreón y La Laguna, México
          </div>
        </div>
        <div aria-hidden="true" className="hero__vertical-label">
          UROS · SERVICIOS INDUSTRIALES
        </div>
        <div aria-hidden="true" className="hero__index">
          <span>01</span> / 05
        </div>
      </section>

      <section aria-label="Ventajas de UROS" className="trust-strip">
        <div className="container trust-strip__inner">
          <span className="trust-strip__label">RESPALDO EN CADA SERVICIO</span>
          {trustPoints.map((point) => (
            <span className="trust-point" data-reveal="up" key={point}>
              <Check aria-hidden="true" size={15} />
              {point}
            </span>
          ))}
        </div>
      </section>

      <ScrollCarousel
        heading={
          <div className="section-heading" data-reveal="up">
            <div>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                LO QUE HACEMOS
              </p>
              <h2 id="services-title">
                Soluciones para
                <br />
                <span>trabajar sin pausa.</span>
              </h2>
            </div>
            <p className="section-heading__copy">
              Experiencia y capacidad operativa para resolver los retos de
              saneamiento y manejo de residuos de tu empresa.
            </p>
          </div>
        }
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article
              className={`service-card ${service.className}`}
              key={service.title}
            >
              <Image
                alt=""
                className="service-card__image"
                fill
                loading="lazy"
                sizes="(max-width: 464px) 84vw, (max-width: 640px) 390px, (max-width: 872px) 78vw, (max-width: 900px) 680px, (max-width: 1000px) 76vw, 760px"
                src={service.image}
              />
              <div className="service-card__top">
                <Icon aria-hidden="true" size={21} />
              </div>
              <div className="service-card__content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  aria-label={`Solicitar cotización: ${service.title}`}
                  href={`https://wa.me/?text=${encodeURIComponent(`Hola, quiero cotizar: ${service.title}.`)}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  Cotizar servicio <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </article>
          );
        })}
      </ScrollCarousel>

      <section aria-labelledby="about-title" className="about section" id="nosotros">
        <div className="container about__grid">
          <div className="about__visual" data-reveal="left">
            <div className="about__photo">
              <Image
                alt=""
                className="about__photo-image"
                fill
                loading="lazy"
                sizes="(max-width: 640px) calc(100vw - 68px), (max-width: 900px) 40vw, (max-width: 1296px) calc(46.84vw - 87px), 520px"
                src="/images/uros-img-operacion-confiable.png"
              />
            </div>
            <div className="about__stamp">
              <ShieldCheck aria-hidden="true" size={27} />
              <span>
                OPERACIÓN
                <strong>CONFIABLE</strong>
              </span>
            </div>
            <span aria-hidden="true" className="about__photo-caption">
              UROS / OPERACIONES EN CAMPO
            </span>
          </div>
          <div className="about__content" data-reveal="right">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              RESPUESTA QUE SE NOTA
            </p>
            <h2 id="about-title">
              Tu operación
              <br />
              <span>en buenas manos.</span>
            </h2>
            <p className="about__copy">
              En UROS entendemos que cada hora cuenta. Combinamos equipo
              especializado, procesos responsables y personal preparado para
              atender las necesidades de tu instalación.
            </p>
            <div className="about__facts">
              <div>
                <strong>01</strong>
                <span>Atención cercana y soluciones a la medida</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Equipo adecuado para cada desafío</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Compromiso con el manejo responsable</span>
              </div>
            </div>
            <a className="text-link about__link" href="#contacto">
              Conoce UROS <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="contact" id="contacto">
        <div className="container contact__inner">
          <div data-reveal="left">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              ¿LISTOS PARA EMPEZAR?
            </p>
            <h2 id="contact-title">
              Cuéntanos qué
              <br />
              <span>necesita tu operación.</span>
            </h2>
            <p className="contact__copy">
              Nuestro equipo te ayuda a encontrar la solución adecuada.
            </p>
          </div>
          <div className="contact__action" data-reveal="right">
            <QuoteLink>
              <Phone aria-hidden="true" size={16} />
              Solicitar una cotización
            </QuoteLink>
            <span>Atención directa por WhatsApp</span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__top">
          <div>
            <UrosLogo compact />
            <p>Soluciones especializadas para la industria.</p>
          </div>
          <nav aria-label="Navegación del pie de página" className="footer-nav">
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a className="footer-location" href="#inicio">
            <MapPin aria-hidden="true" size={15} />
            Torreón y La Laguna, México
          </a>
        </div>
        <div className="container site-footer__bottom">
          <span>© {new Date().getFullYear()} UROS Servicios Industriales</span>
          <span>Hecho para mantener tu industria en movimiento.</span>
        </div>
      </footer>
      </main>
    </>
  );
}
