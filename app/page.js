"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

/* ─── CONSTANTS ─────────────────────────────────────────────── */
const GOLD = "#D4AF37";
const OBSIDIAN = "#1A1A1A";
const CREAM = "#FAFAF8";
const STONE = "#5F5E5A";
const CHAMPAGNE = "#F5EDD6";

const navLinks = ["Colecciones", "Proceso", "Blog", "Galería", "Contacto"];

const collections = [
  {
    icon: "◇",
    name: "Clásica",
    tagline: "La esencia de la eternidad",
    desc: "Piezas atemporales inspiradas en la orfebrería europea del siglo XIX. Oro amarillo de 18 quilates y diamantes seleccionados a mano para aquellos que valoran la tradición.",
    detail: "Desde 2.400 €",
    img: "/images/joya2.webp",
    imgAlt: "Joya clásica SANJURJO en oro amarillo 18 quilates",
  },
  {
    icon: "◈",
    name: "Contemporánea",
    tagline: "Geometría del deseo",
    desc: "Líneas limpias que dialogan con la arquitectura moderna. Oro blanco, platino y piedras de color para el espíritu que no teme innovar sin renunciar al lujo.",
    detail: "Desde 1.800 €",
    img: "/images/joya3.webp",
    imgAlt: "Joya contemporánea SANJURJO en oro blanco y platino",
  },
  {
    icon: "◉",
    name: "Personalizada",
    tagline: "Tu historia hecha joya",
    desc: "Cada amor merece un símbolo irrepetible. Trabajamos contigo desde el primer boceto hasta la entrega de tu pieza única, creada exclusivamente para ti.",
    detail: "Consulta sin compromiso",
    img: "/images/joya4.webp",
    imgAlt: "Joya personalizada SANJURJO diseño exclusivo a medida",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Consulta",
    desc: "Una conversación privada donde escuchamos tu historia, tus deseos y el momento que quieres inmortalizar.",
    img: "/images/joya5.webp",
    imgAlt: "Consulta privada de joyería SANJURJO",
  },
  {
    num: "02",
    title: "Diseño",
    desc: "Nuestros maestros dibujantes traducen tu visión en bocetos y renders tridimensionales hasta que cada curva sea perfecta.",
    img: "/images/joya6.webp",
    imgAlt: "Diseño artesanal de joya SANJURJO",
  },
  {
    num: "03",
    title: "Gemas",
    desc: "Seleccionamos cada piedra preciosa personalmente, garantizando el color, la talla y la pureza que tu pieza merece.",
    img: "/images/joya7.webp",
    imgAlt: "Selección de gemas preciosas SANJURJO",
  },
  {
    num: "04",
    title: "Fabricación",
    desc: "Artesanos con décadas de oficio dan vida al metal con técnicas transmitidas de generación en generación.",
    img: "/images/joya8.webp",
    imgAlt: "Fabricación artesanal de joyería SANJURJO",
  },
  {
    num: "05",
    title: "Entrega",
    desc: "Tu joya llega en un estuche exclusivo SANJURJO, acompañada de su certificado de autenticidad y garantía de por vida.",
    img: "/images/joya9.webp",
    imgAlt: "Entrega de joya SANJURJO en estuche exclusivo",
  },
];

const testimonials = [
  {
    name: "Isabel & Marcos",
    location: "Santiago de Compostela",
    stars: 5,
    text: "Cuando Marcos me propuso matrimonio con el anillo que habíamos diseñado juntos en SANJURJO, entendí que algunas decisiones definen una vida. Cada vez que miro mi mano, recuerdo ese instante.",
    piece: "Anillo de compromiso · Diamante cushion 1.8ct · Oro blanco 18k",
    img: "/images/joya10.webp",
    imgAlt: "Anillo de compromiso SANJURJO diamante cushion oro blanco",
  },
  {
    name: "Carmen Vidal",
    location: "Madrid",
    stars: 5,
    text: "Encargué un collar para el 40 aniversario de mis padres. SANJURJO creó algo tan personal, tan lleno de significado, que mi madre lloró al verlo. Eso no tiene precio.",
    piece: "Collar · Zafiro birmano · Platino",
    img: "/images/joya11.webp",
    imgAlt: "Collar SANJURJO zafiro birmano en platino",
  },
  {
    name: "Roberto Fontán",
    location: "A Coruña",
    stars: 5,
    text: "Llevo comprando en SANJURJO desde hace veinte años. La calidad es impecable, pero lo que les hace únicos es el trato: te hacen sentir que cada joya es la más importante del mundo.",
    piece: "Gemelos · Ónix negro · Oro amarillo 18k",
    img: "/images/joya12.webp",
    imgAlt: "Gemelos SANJURJO ónix negro en oro amarillo 18 quilates",
  },
];

const blogPosts = [
  {
    category: "Guía de Diamantes",
    title: "Las 4C que todo amante de las joyas debería conocer",
    excerpt:
      "Color, corte, claridad y quilates: los cuatro pilares que determinan el valor y la belleza de un diamante. Te explicamos cómo leerlos sin ser un experto.",
    readTime: "5 min",
    date: "Marzo 2024",
    img: "/images/joya13.webp",
    imgAlt: "Diamante de alta pureza seleccionado por SANJURJO",
  },
  {
    category: "Anillos de Compromiso",
    title: "Cómo elegir el anillo perfecto para tu propuesta",
    excerpt:
      "Desde la elección de la piedra hasta el estilo del engarce, una guía íntima para tomar la decisión más importante de tu vida con total confianza.",
    readTime: "7 min",
    date: "Febrero 2024",
    img: "/images/joya14.webp",
    imgAlt: "Anillo de compromiso SANJURJO para propuesta de matrimonio",
  },
  {
    category: "El Oro y sus Secretos",
    title: "Oro blanco, amarillo o rosa: cuál es el ideal para ti",
    excerpt:
      "Cada tono del oro cuenta una historia diferente. Descubre las propiedades de cada aleación y cuál realza mejor la personalidad de quien la lleva.",
    readTime: "4 min",
    date: "Enero 2024",
    img: "/images/joya15.webp",
    imgAlt: "Comparativa de oro blanco amarillo y rosa SANJURJO",
  },
];

const portfolioItems = [
  { img: "/images/joya1.webp",  alt: "Joya SANJURJO — anillo de oro y diamantes" },
  { img: "/images/joya2.webp",  alt: "Joya SANJURJO — colección clásica" },
  { img: "/images/joya3.webp",  alt: "Joya SANJURJO — colección contemporánea" },
  { img: "/images/joya4.webp",  alt: "Joya SANJURJO — diseño personalizado" },
  { img: "/images/joya5.webp",  alt: "Joya SANJURJO — detalle artesanal" },
  { img: "/images/joya6.webp",  alt: "Joya SANJURJO — orfebrería en oro" },
  { img: "/images/joya7.webp",  alt: "Joya SANJURJO — piedras preciosas" },
  { img: "/images/joya8.webp",  alt: "Joya SANJURJO — maestría artesanal" },
];

const faqs = [
  {
    q: "¿Qué significa el quilataje del oro y cuál debería elegir?",
    a: "El quilataje indica la pureza del oro: 18k significa un 75% de oro puro, la aleación más utilizada en joyería de calidad por su equilibrio entre pureza, durabilidad y color. El oro de 24k, aunque más puro, es demasiado blando para uso cotidiano. En SANJURJO trabajamos exclusivamente con oro de 18 quilates certificado.",
  },
  {
    q: "¿Mis joyas incluyen certificado de autenticidad?",
    a: "Sí. Cada pieza SANJURJO está acompañada de un certificado de autenticidad que detalla los materiales, el peso del metal, las características de las piedras preciosas y la garantía vitalicia. Los diamantes de más de 0.30ct incluyen además su certificado GIA o IGI independiente.",
  },
  {
    q: "¿Realizáis reparaciones y mantenimiento de joyas?",
    a: "Ofrecemos un servicio completo de restauración y mantenimiento, tanto de piezas SANJURJO como de joyas de otras procedencias. Esto incluye limpieza profesional, reengaste de piedras, rodio para oro blanco, y restauración de antigüedades familiares con la misma delicadeza que dedicamos a nuestras propias creaciones.",
  },
  {
    q: "¿Cuál es el plazo para una joya personalizada?",
    a: "Una pieza personalizada requiere entre 4 y 8 semanas desde la aprobación del diseño definitivo. Para pedidas de matrimonio u otras fechas especiales, recomendamos iniciar el proceso con al menos 10 semanas de antelación. Trabajamos con cita previa para garantizarte la atención exclusiva que mereces.",
  },
  {
    q: "¿Qué garantía ofrecéis en vuestras joyas?",
    a: "Todas las joyas SANJURJO incluyen garantía de por vida frente a defectos de fabricación. Ofrecemos revisión anual gratuita que incluye limpieza profesional, comprobación de engastes y ajuste de tamaño si fuera necesario. Tu joya debe brillar hoy, mañana y dentro de cincuenta años.",
  },
  {
    q: "¿Realizáis envíos fuera de Galicia?",
    a: "Realizamos envíos a toda España y Europa con seguro a todo riesgo y seguimiento en tiempo real. Para pedidos internacionales fuera de la UE, contacta con nosotros directamente. El envío es completamente gratuito para compras superiores a 1.500€. Todas las piezas viajan en nuestro packaging exclusivo.",
  },
];

/* ─── HOOKS ─────────────────────────────────────────────────── */
function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─── HELPERS ────────────────────────────────────────────────── */
function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-2">
      <div style={{ width: 40, height: 1, background: GOLD, opacity: 0.5 }} />
      <div style={{ width: 6, height: 6, background: GOLD, transform: "rotate(45deg)" }} />
      <div style={{ width: 40, height: 1, background: GOLD, opacity: 0.5 }} />
    </div>
  );
}

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5" style={{ color: GOLD }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-sm">★</span>
      ))}
    </div>
  );
}

/* JewelImg — wrapper that gives <Image fill> a proper positioned container */
function JewelImg({ src, alt, height = 240, style = {} }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height,
        overflow: "hidden",
        ...style,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
    </div>
  );
}

/* ─── NAVBAR ─────────────────────────────────────────────────── */
function Navbar() {
  const scrolled = useScrolled(60);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(26,26,26,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212,175,55,0.15)" : "none",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
<a href="#hero" className="flex-none cursor-pointer select-none" style={{ position: "relative", width: 60, height: 50 }}>
  <Image
    src="/images/logo.webp"
    alt="SANJURJO Joyería de Alta Distinción"
    fill
    sizes="60px"
    style={{ objectFit: "contain" }}
    priority
  />
</a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}`}
                className="text-sm tracking-[0.12em] transition-colors duration-300"
                style={{ color: "#d4d4d4", fontFamily: "var(--font-lora)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = GOLD)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#d4d4d4")}
              >
                {link.toUpperCase()}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex">
            <a
              href="#contacto"
              className="text-sm tracking-[0.15em] px-6 py-2.5 transition-all duration-300"
              style={{ border: `1px solid ${GOLD}`, color: GOLD, fontFamily: "var(--font-lora)", textDecoration: "none" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = OBSIDIAN; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = GOLD; }}
            >
              CONSULTA PRIVADA
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 flex flex-col gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú"
          >
            {[0, 1, 2].map((i) => (
              <span key={i} className="block transition-all duration-300" style={{
                width: 22, height: 1.5, background: GOLD,
                opacity: mobileOpen && i === 1 ? 0 : 1,
                transform: mobileOpen
                  ? i === 0 ? "rotate(45deg) translate(2px, 4px)"
                  : i === 2 ? "rotate(-45deg) translate(2px, -4px)" : "none"
                  : "none",
              }} />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className="md:hidden overflow-hidden transition-all duration-500" style={{
        maxHeight: mobileOpen ? 340 : 0,
        background: "rgba(26,26,26,0.98)",
        borderTop: mobileOpen ? "1px solid rgba(212,175,55,0.15)" : "none",
      }}>
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a key={link}
              href={`#${link.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}`}
              className="text-sm tracking-[0.15em]"
              style={{ color: "#d4d4d4", fontFamily: "var(--font-lora)" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.toUpperCase()}
            </a>
          ))}
          <a href="#contacto"
            className="text-sm tracking-[0.15em] px-6 py-3 text-center mt-2"
            style={{ border: `1px solid ${GOLD}`, color: GOLD }}
            onClick={() => setMobileOpen(false)}
          >
            CONSULTA PRIVADA
          </a>
        </div>
      </div>
    </header>
  );
}

/* ─── HERO ───────────────────────────────────────────────────── */
function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

 return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-visible"
      style={{ 
        paddingTop: 280,
        paddingBottom: 60,
        background: `radial-gradient(ellipse at 60% 40%, #2a2010 0%, ${OBSIDIAN} 55%, #0d0d0d 100%)`
      }}
    >
      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }} />

      {/* Decorative circles */}
      {[
        { size: 400, top: "10%", left: "-5%" },
        { size: 300, bottom: "5%", right: "-8%" },
        { size: 180, top: "30%", right: "8%" },
      ].map((c, i) => (
        <div key={i} className="absolute rounded-full border" style={{
          width: c.size, height: c.size,
          top: c.top, left: c.left, bottom: c.bottom, right: c.right,
          borderColor: "rgba(212,175,55,0.12)",
        }} />
      ))}

      {/* Fine grid */}
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
      }} />

      {/* Jewelry image — right side, desktop only */}
      <div className="absolute right-0 top-0 bottom-0 hidden lg:block" style={{ width: "36%", zIndex: 1 }}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <Image
            src="/images/joya1.webp"
            alt="Joya de alta distinción SANJURJO"
            fill
            sizes="36vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
          />
          {/* Blend left edge into dark bg */}
          <div className="absolute inset-0" style={{
            background: "linear-gradient(to right, #1A1A1A 0%, rgba(26,26,26,0.3) 45%, transparent 100%)",
          }} />
          <div className="absolute top-0 left-0 right-0" style={{ height: 140, background: "linear-gradient(to bottom, #1A1A1A, transparent)" }} />
          <div className="absolute bottom-0 left-0 right-0" style={{ height: 200, background: "linear-gradient(to top, #0d0d0d, transparent)" }} />
        </div>
      </div>

      {/* Content — always centered */}
      <div
        className="relative z-10 text-center px-6 max-w-3xl mx-auto w-full lg:max-w-2xl lg:mx-auto"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 1.2s ease, transform 1.2s ease",
          /* On desktop, shift content left of the image */
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <p className="tracking-[0.5em] text-xs mb-8" style={{ color: GOLD, fontFamily: "var(--font-lora)", opacity: 0.8 }}>
          BERGONDO · LA CORUÑA · DESDE 1959
        </p>

        <h1 className="font-display font-black mb-4 leading-tight" style={{
          fontSize: "clamp(3rem, 10vw, 8rem)",
          background: "linear-gradient(135deg, #b8960c 0%, #D4AF37 35%, #F5E192 60%, #D4AF37 80%, #b8960c 100%)",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          letterSpacing: "-0.02em",
          animation: "shimmer 5s linear infinite",
        }}>
          SANJURJO
        </h1>

        <GoldDivider />

        <h2 className="font-display italic mt-6 mb-8" style={{
          fontSize: "clamp(1.1rem, 3vw, 1.8rem)",
          color: "#e8e8e8",
          fontWeight: 400,
          letterSpacing: "0.02em",
        }}>
          Joyas que trascienden el tiempo
        </h2>

        <p className="max-w-lg mx-auto mb-12 leading-relaxed" style={{ color: "#9a9895", fontFamily: "var(--font-lora)", fontSize: "1rem" }}>
          Orfebrería de alta distinción creada a mano en Galicia. Cada pieza nace
          de un momento irrepetible y está destinada a perdurar más allá de quienes la llevan.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#colecciones"
            className="inline-block px-10 py-4 text-sm tracking-[0.2em] transition-all duration-300"
            style={{ background: GOLD, color: OBSIDIAN, fontFamily: "var(--font-lora)", fontWeight: 600 }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#c9a430"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(212,175,55,0.4)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = GOLD; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            DESCUBRIR COLECCIONES
          </a>
          <a href="#contacto"
            className="inline-block px-10 py-4 text-sm tracking-[0.2em] transition-all duration-300"
            style={{ border: "1px solid rgba(212,175,55,0.5)", color: "#e8e8e8", fontFamily: "var(--font-lora)" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.5)"; e.currentTarget.style.color = "#e8e8e8"; }}
          >
            CONSULTA PRIVADA
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.3em]" style={{ color: STONE }}>DESCUBRIR</span>
        <div className="w-px h-10" style={{ background: `linear-gradient(to bottom, ${GOLD}, transparent)`, animation: "float 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

/* ─── INTRO ──────────────────────────────────────────────────── */
function Intro() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} className="py-32 px-6" style={{ background: CREAM }}>
      <div className="max-w-4xl mx-auto text-center transition-all duration-1000"
        style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(32px)" }}>
        <p className="tracking-[0.4em] text-xs mb-6" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
          NUESTRA FILOSOFÍA
        </p>
        <h2 className="font-display font-bold mb-8 leading-tight"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: OBSIDIAN }}>
          El lujo es aquello que persiste.
        </h2>
        <GoldDivider />
        <p className="mt-10 mb-8 leading-[2] text-lg" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
          Hay objetos que se poseen, y hay joyas que se heredan. En SANJURJO
          creemos en la segunda categoría: piezas nacidas de una conversación
          íntima, construidas por manos que conocen el peso de la responsabilidad
          y diseñadas para existir mucho más allá de quien las encarga.
        </p>
        <p className="leading-[2] text-lg" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
          Desde 1959, tres generaciones de la familia Sanjurjo han forjado su
          legado en el corazón de Galicia. Sesenta y cinco años de oficio, de
          escucha, de silencio creativo y de la convicción de que una joya
          verdadera no necesita justificarse. Solo necesita durar.
        </p>
        <div className="grid grid-cols-3 gap-8 mt-16">
          {[{ num: "+65", label: "Años de tradición" }, { num: "+3.400", label: "Joyas creadas" }, { num: "3ª", label: "Generación familiar" }].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display font-bold mb-2" style={{ fontSize: "2.5rem", color: GOLD }}>{s.num}</div>
              <div className="text-xs tracking-[0.15em]" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COLLECTIONS ────────────────────────────────────────────── */
function Collections() {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(null);

  return (
    <section id="colecciones" ref={ref} className="py-32 px-6" style={{ background: OBSIDIAN }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
            NUESTRAS COLECCIONES
          </p>
          <h2 className="font-display font-bold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: CREAM }}>
            Tres mundos, una sola maestría
          </h2>
          <GoldDivider />
        </div>

        <div className="grid md:grid-cols-3 gap-px" style={{ background: "rgba(212,175,55,0.1)" }}>
          {collections.map((col, i) => (
            <div
              key={col.name}
              className="cursor-pointer overflow-hidden transition-all duration-500"
              style={{
                background: hovered === i ? "rgba(212,175,55,0.06)" : "rgba(26,26,26,0.95)",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s, background 0.4s`,
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div style={{ position: "relative", width: "100%", height: 260, overflow: "hidden" }}>
                <Image
                  src={col.img}
                  alt={col.imgAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                    transform: hovered === i ? "scale(1.06)" : "scale(1)",
                    transition: "transform 0.7s ease",
                  }}
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(26,26,26,0.7) 0%, transparent 60%)" }} />
                <div className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center"
                  style={{ background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.4)", color: GOLD, fontSize: "1.1rem", backdropFilter: "blur(4px)" }}>
                  {col.icon}
                </div>
              </div>

              {/* Text */}
              <div className="p-8 lg:p-10">
                <p className="text-xs tracking-[0.3em] mb-2" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
                  {col.tagline.toUpperCase()}
                </p>
                <h3 className="font-display font-bold text-2xl mb-5" style={{ color: CREAM }}>
                  {col.name}
                </h3>
                <p className="leading-relaxed mb-6 text-sm" style={{ color: "#8a8986", fontFamily: "var(--font-lora)" }}>
                  {col.desc}
                </p>
                <div className="text-xs tracking-[0.15em] pb-0.5 inline-block"
                  style={{ color: GOLD, borderBottom: "1px solid rgba(212,175,55,0.3)", fontFamily: "var(--font-lora)" }}>
                  {col.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PROCESS ────────────────────────────────────────────────── */
/*
  Clean vertical layout — no alternating left/right that caused text duplication.
  Each step: [image+number column] | [title+description column], all centered.
*/
function Process() {
  const [ref, inView] = useInView();

  return (
    <section id="proceso" ref={ref} className="py-32 px-6" style={{ background: CHAMPAGNE }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
            EL PROCESO
          </p>
          <h2 className="font-display font-bold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: OBSIDIAN }}>
            Del sueño a la realidad
          </h2>
          <GoldDivider />
          <p className="mt-8 max-w-xl mx-auto leading-relaxed" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
            Crear una joya es un acto de fe compartida. Nosotros acompañamos cada
            paso del camino con la misma atención que pondríamos en nuestra propia obra maestra.
          </p>
        </div>

        {/* Vertical line — visible on md+ */}
        <div className="relative">
          <div className="absolute left-[44px] top-0 bottom-0 w-px hidden md:block"
            style={{ background: `linear-gradient(to bottom, transparent, ${GOLD}, transparent)` }} />

          <div className="flex flex-col gap-10">
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                className="flex items-center gap-6 md:gap-10"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-24px)",
                  transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`,
                }}
              >
                {/* Left column: image + step number */}
                <div className="flex-none flex flex-col items-center gap-2" style={{ width: 88 }}>
                  <div style={{ position: "relative", width: 88, height: 88, overflow: "hidden", border: `2px solid ${GOLD}`, flexShrink: 0 }}>
                    <Image
                      src={step.img}
                      alt={step.imgAlt}
                      fill
                      sizes="88px"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  </div>
                  <div className="flex items-center justify-center font-display font-bold text-xs z-10"
                    style={{ width: 32, height: 32, background: GOLD, color: OBSIDIAN, borderRadius: "50%", flexShrink: 0 }}>
                    {step.num}
                  </div>
                </div>

                {/* Right column: text (rendered once, no duplicate) */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-xl mb-2" style={{ color: OBSIDIAN }}>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ───────────────────────────────────────────── */
function Testimonials() {
  const [ref, inView] = useInView();

  return (
    <section className="py-32 px-6" style={{ background: CREAM }} ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
            HISTORIAS DE AMOR
          </p>
          <h2 className="font-display font-bold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: OBSIDIAN }}>
            Momentos que perduran
          </h2>
          <GoldDivider />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={t.name}
              className="group overflow-hidden transition-all duration-500"
              style={{
                background: "white",
                borderTop: `3px solid ${GOLD}`,
                boxShadow: "0 4px 40px rgba(0,0,0,0.06)",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s`,
              }}
            >
              {/* Piece image */}
              <div style={{ position: "relative", width: "100%", height: 200, overflow: "hidden" }}>
                <Image
                  src={t.img}
                  alt={t.imgAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                    transition: "transform 0.6s ease",
                    transform: "scale(1)",
                  }}
                  className="group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(255,255,255,0.5) 0%, transparent 60%)" }} />
              </div>

              <div className="p-8">
                <Stars count={t.stars} />
                <blockquote className="mt-5 mb-5 leading-[1.9] italic text-sm" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
                  &ldquo;{t.text}&rdquo;
                </blockquote>
                <div className="pt-4" style={{ borderTop: "1px solid rgba(212,175,55,0.2)" }}>
                  <p className="font-display font-semibold" style={{ color: OBSIDIAN, fontSize: "1rem" }}>{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>{t.location}</p>
                  <p className="text-xs mt-3 italic" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>{t.piece}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── BLOG ───────────────────────────────────────────────────── */
function Blog() {
  const [ref, inView] = useInView();

  return (
    <section id="blog" ref={ref} className="py-32 px-6" style={{ background: OBSIDIAN }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
            SABER Y ELEGIR
          </p>
          <h2 className="font-display font-bold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: CREAM }}>
            El conocimiento es el mejor ornamento
          </h2>
          <GoldDivider />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <article key={post.title} className="group cursor-pointer" style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(32px)",
              transition: `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s`,
            }}>
              {/* Image */}
              <div style={{ position: "relative", width: "100%", height: 220, overflow: "hidden" }} className="mb-6">
                <Image
                  src={post.img}
                  alt={post.imgAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                    transition: "transform 0.7s ease",
                  }}
                  className="group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(26,26,26,0.5) 0%, transparent 70%)" }} />
                <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: GOLD, opacity: 0.4 }} />
              </div>

              <p className="text-xs tracking-[0.2em] mb-3" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
                {post.category.toUpperCase()}
              </p>
              <h3 className="font-display font-semibold text-xl mb-3 leading-snug" style={{ color: CREAM }}>
                {post.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "#6a6966", fontFamily: "var(--font-lora)" }}>
                {post.excerpt}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
                  {post.date} · {post.readTime} lectura
                </span>
                <span className="text-xs tracking-[0.15em]" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
                  LEER →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PORTFOLIO ──────────────────────────────────────────────── */
function Portfolio() {
  const [ref, inView] = useInView(0.06);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const ROW_H = 240;

  return (
    <section id="galeria" ref={ref} className="py-32 px-6" style={{ background: CREAM }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
            GALERÍA
          </p>
          <h2 className="font-display font-bold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: OBSIDIAN }}>
            Obra seleccionada
          </h2>
          <GoldDivider />
          <p className="mt-6 max-w-xl mx-auto leading-relaxed" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
            Una muestra de las piezas que han pasado por nuestras manos y han
            encontrado su hogar en momentos irrepetibles.
          </p>
        </div>

        {/*
          Grid: 4 columns on md+, 2 on mobile.
          Items 0 and 5 span 2 rows; the rest span 1 row.
          gridAutoRows defines the base row height so span-2 cells are 2× tall.
        */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
          style={{ gridAutoRows: ROW_H }}
        >
          {portfolioItems.map((item, i) => {
            const tall = i === 0 || i === 5;
            return (
              <div
                key={i}
                className="overflow-hidden cursor-pointer"
                style={{
                  position: "relative",
                  gridRow: tall ? "span 2" : "span 1",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "scale(1)" : "scale(0.96)",
                  transition: `opacity 0.6s ease ${i * 0.06}s, transform 0.6s ease ${i * 0.06}s`,
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                    transform: hoveredIdx === i ? "scale(1.08)" : "scale(1)",
                    transition: "transform 0.6s ease",
                  }}
                />

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex items-end p-4"
                  style={{
                    background: hoveredIdx === i
                      ? "linear-gradient(to top, rgba(26,26,26,0.75) 0%, transparent 60%)"
                      : "transparent",
                    opacity: hoveredIdx === i ? 1 : 0,
                    transition: "opacity 0.3s",
                  }}
                >
                  <span className="text-xs tracking-[0.2em]" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
                    VER DETALLE →
                  </span>
                </div>

                {/* Corner accents */}
                {hoveredIdx === i && <>
                  <div className="absolute top-0 left-0" style={{ width: 20, height: 20, borderTop: `2px solid ${GOLD}`, borderLeft: `2px solid ${GOLD}` }} />
                  <div className="absolute bottom-0 right-0" style={{ width: 20, height: 20, borderBottom: `2px solid ${GOLD}`, borderRight: `2px solid ${GOLD}` }} />
                </>}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a href="#contacto"
            className="inline-block text-xs tracking-[0.2em] px-8 py-3 transition-all duration-300"
            style={{ border: "1px solid rgba(212,175,55,0.4)", color: STONE, fontFamily: "var(--font-lora)", textDecoration: "none" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.4)"; e.currentTarget.style.color = STONE; }}
          >
            SOLICITAR PIEZA PERSONALIZADA
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── NEWSLETTER ─────────────────────────────────────────────── */
function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [ref, inView] = useInView();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.match(/^[^@]+@[^@]+\.[^@]+$/)) { setStatus("error"); return; }
    setStatus("loading");
    setTimeout(() => { setStatus("success"); setEmail(""); }, 1200);
  };

  return (
    <section className="py-24 px-6" style={{ background: CHAMPAGNE }} ref={ref}>
      <div className="max-w-2xl mx-auto text-center transition-all duration-1000"
        style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)" }}>
        <div className="text-3xl mb-6" style={{ color: GOLD, opacity: 0.5 }}>◇</div>
        <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
          CARTA PRIVADA
        </p>
        <h2 className="font-display font-bold mb-4" style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: OBSIDIAN }}>
          Mantente al tanto de nuestra obra
        </h2>
        <p className="mb-10 leading-relaxed" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
          Nuevas colecciones, invitaciones a eventos privados y artículos sobre el arte de la joyería. Sin ruido, solo belleza.
        </p>

        {status === "success" ? (
          <div className="py-6 px-8" style={{ border: "1px solid rgba(212,175,55,0.4)", color: STONE, fontFamily: "var(--font-lora)", fontSize: "0.95rem" }}>
            Gracias por unirte. Tu primera carta llegará pronto.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
              placeholder="Tu correo electrónico"
              className="flex-1 px-6 py-4 text-sm outline-none"
              style={{ background: "white", color: OBSIDIAN, border: `1px solid ${status === "error" ? "#c0392b" : "rgba(212,175,55,0.3)"}`, borderRight: "none", fontFamily: "var(--font-lora)" }}
            />
            <button type="submit" disabled={status === "loading"}
              className="flex-none px-8 py-4 text-sm tracking-[0.2em]"
              style={{ background: GOLD, color: OBSIDIAN, fontFamily: "var(--font-lora)", fontWeight: 600, border: "none", cursor: status === "loading" ? "not-allowed" : "pointer", opacity: status === "loading" ? 0.7 : 1 }}>
              {status === "loading" ? "..." : "SUSCRIBIRSE"}
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="mt-3 text-xs" style={{ color: "#c0392b", fontFamily: "var(--font-lora)" }}>
            Por favor, introduce un email válido.
          </p>
        )}
      </div>
    </section>
  );
}

/* ─── FAQ ────────────────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState(null);
  const [ref, inView] = useInView();

  return (
    <section className="py-32 px-6" style={{ background: CREAM }} ref={ref}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
            RESPUESTAS
          </p>
          <h2 className="font-display font-bold" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: OBSIDIAN }}>
            Preguntas frecuentes
          </h2>
          <GoldDivider />
        </div>

        <div>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              borderBottom: "1px solid rgba(212,175,55,0.2)",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`,
            }}>
              <button
                className="w-full text-left py-6 flex items-center justify-between gap-4"
                onClick={() => setOpen(open === i ? null : i)}
                style={{ background: "transparent", border: "none", cursor: "pointer" }}
              >
                <span className="font-display font-semibold leading-snug"
                  style={{ color: open === i ? GOLD : OBSIDIAN, fontSize: "1rem", transition: "color 0.3s" }}>
                  {faq.q}
                </span>
                <span className="flex-none text-lg transition-all duration-300"
                  style={{ color: GOLD, transform: open === i ? "rotate(45deg)" : "none" }}>
                  +
                </span>
              </button>
              <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: open === i ? 300 : 0 }}>
                <p className="pb-6 text-sm leading-[1.9]" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SOCIAL ─────────────────────────────────────────────────── */
function Social() {
  const socials = [
    { name: "Instagram", handle: "@sanjurjo_joyeria", icon: "◈", url: "https://instagram.com", desc: "Inspiración y obra en curso" },
    { name: "Facebook",  handle: "SANJURJO Joyería",  icon: "◇", url: "https://facebook.com",  desc: "Eventos y colecciones" },
    { name: "Pinterest", handle: "sanjurjo.joyas",    icon: "◉", url: "https://pinterest.com", desc: "Moodboards de diseño" },
    { name: "YouTube",   handle: "SANJURJO Atelier",  icon: "▷", url: "https://youtube.com",   desc: "El arte detrás de la joya" },
  ];
  const [ref, inView] = useInView();

  return (
    <section className="py-24 px-6" style={{ background: OBSIDIAN }} ref={ref}>
      <div className="max-w-5xl mx-auto">
        {/* Banner image with header text */}
        <div className="relative mb-14 overflow-hidden" style={{ height: 280 }}>
          <Image
            src="/images/joya16.webp"
            alt="Colección de joyería SANJURJO — síguenos en redes sociales"
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 40%" }}
          />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(to bottom, rgba(26,26,26,0.45) 0%, rgba(26,26,26,0.2) 50%, rgba(26,26,26,0.45) 100%)",
          }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="tracking-[0.4em] text-xs mb-3" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
              SÍGUENOS
            </p>
            <h2 className="font-display font-bold" style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: CREAM }}>
              Acompáñanos en el proceso
            </h2>
            <div className="mt-3"><GoldDivider /></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socials.map((s, i) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center text-center p-6 group"
              style={{
                border: "1px solid rgba(212,175,55,0.15)",
                textDecoration: "none",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.06)"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.4)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(212,175,55,0.15)"; }}
            >
              <span className="text-3xl mb-3" style={{ color: GOLD }}>{s.icon}</span>
              <span className="font-display font-semibold text-sm mb-1" style={{ color: CREAM }}>{s.name}</span>
              <span className="text-xs mb-2" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>{s.handle}</span>
              <span className="text-xs italic" style={{ color: "#4a4a48", fontFamily: "var(--font-lora)" }}>{s.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ────────────────────────────────────────────────── */
function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "El nombre es obligatorio.";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Email inválido.";
    if (!form.message.trim() || form.message.length < 20) e.message = "El mensaje debe tener al menos 20 caracteres.";
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus("loading");
    setTimeout(() => { setStatus("success"); setForm({ name: "", email: "", phone: "", message: "" }); }, 1500);
  };

  const inputStyle = (field) => ({
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${errors[field] ? "#c0392b" : "rgba(212,175,55,0.2)"}`,
    color: CREAM,
    padding: "14px 18px",
    fontFamily: "var(--font-lora)",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.3s",
  });

  return (
    <section id="contacto" ref={ref} className="py-32 px-6" style={{ background: OBSIDIAN }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="tracking-[0.4em] text-xs mb-4" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>
            COMIENZA AQUÍ
          </p>
          <h2 className="font-display font-bold" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: CREAM }}>
            Tu joya te espera
          </h2>
          <GoldDivider />
          <p className="mt-8 max-w-xl mx-auto leading-relaxed" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
            Cuéntanos tu historia. La primera conversación no compromete a nada, y puede ser el inicio de algo que dure para siempre.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16"
          style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(32px)", transition: "opacity 1s ease, transform 1s ease" }}>

          {/* Info column */}
          <div>
            {/* Atelier image */}
            <div className="mb-10 overflow-hidden" style={{ position: "relative", width: "100%", height: 240 }}>
              <Image
                src="/images/joya17.webp"
                alt="Atelier SANJURJO Bergondo La Coruña — joyería de lujo"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(26,26,26,0.85) 100%)" }} />
              <div className="absolute bottom-5 left-5">
                <p className="text-xs tracking-[0.25em]" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>BERGONDO · LA CORUÑA</p>
                <p className="font-display font-semibold text-lg mt-1" style={{ color: CREAM }}>Atelier SANJURJO</p>
              </div>
            </div>

            <div className="mb-12">
              <p className="text-xs tracking-[0.3em] mb-5" style={{ color: GOLD, fontFamily: "var(--font-lora)" }}>ATELIER</p>
              {[
                { label: "Dirección", value: "Bergondo, La Coruña, Galicia" },
                { label: "Teléfono", value: "+34 981 791 638" },
                { label: "Email",    value: "info@sanjurjo.es" },
                { label: "Horario",  value: "Lun–Sáb · 10:00 – 19:30 h" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 mb-4 pb-4" style={{ borderBottom: "1px solid rgba(212,175,55,0.08)" }}>
                  <span className="text-xs tracking-[0.1em] mt-0.5 flex-none w-20" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
                    {item.label.toUpperCase()}
                  </span>
                  <span className="text-sm" style={{ color: CREAM, fontFamily: "var(--font-lora)" }}>{item.value}</span>
                </div>
              ))}
            </div>

            <a href="https://wa.me/34981791638?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20una%20consulta%20privada%20en%20SANJURJO"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.15em] transition-all duration-300"
              style={{ background: "#25D366", color: "white", fontFamily: "var(--font-lora)", fontWeight: 600, textDecoration: "none" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#1da851"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#25D366"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              CONSULTAR POR WHATSAPP
            </a>
          </div>

          {/* Form column */}
          <div>
            {status === "success" ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-10"
                style={{ border: "1px solid rgba(212,175,55,0.2)" }}>
                <div className="text-4xl mb-4" style={{ color: GOLD }}>◈</div>
                <h3 className="font-display font-bold text-2xl mb-3" style={{ color: CREAM }}>Mensaje recibido</h3>
                <p className="text-sm leading-relaxed" style={{ color: STONE, fontFamily: "var(--font-lora)" }}>
                  Nos pondremos en contacto contigo en menos de 24 horas. Mientras tanto, te invitamos a explorar nuestra obra.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input type="text" placeholder="Nombre completo" value={form.name}
                      onChange={handleChange("name")} style={inputStyle("name")}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = errors.name ? "#c0392b" : "rgba(212,175,55,0.2)")} />
                    {errors.name && <p className="text-xs mt-1" style={{ color: "#e74c3c", fontFamily: "var(--font-lora)" }}>{errors.name}</p>}
                  </div>
                  <div>
                    <input type="email" placeholder="Correo electrónico" value={form.email}
                      onChange={handleChange("email")} style={inputStyle("email")}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = errors.email ? "#c0392b" : "rgba(212,175,55,0.2)")} />
                    {errors.email && <p className="text-xs mt-1" style={{ color: "#e74c3c", fontFamily: "var(--font-lora)" }}>{errors.email}</p>}
                  </div>
                </div>
                <input type="tel" placeholder="Teléfono (opcional)" value={form.phone}
                  onChange={handleChange("phone")} style={inputStyle("phone")}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.5)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.2)")} />
                <div>
                  <textarea placeholder="Cuéntanos tu proyecto, la ocasión, o el momento que quieres inmortalizar..."
                    rows={5} value={form.message} onChange={handleChange("message")}
                    style={{ ...inputStyle("message"), resize: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(212,175,55,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = errors.message ? "#c0392b" : "rgba(212,175,55,0.2)")} />
                  {errors.message && <p className="text-xs mt-1" style={{ color: "#e74c3c", fontFamily: "var(--font-lora)" }}>{errors.message}</p>}
                </div>
                <button type="submit" disabled={status === "loading"}
                  className="py-4 text-sm tracking-[0.2em] transition-all duration-300 mt-2"
                  style={{ background: GOLD, color: OBSIDIAN, fontFamily: "var(--font-lora)", fontWeight: 600, border: "none", cursor: status === "loading" ? "not-allowed" : "pointer", opacity: status === "loading" ? 0.7 : 1 }}
                  onMouseEnter={(e) => { if (status !== "loading") { e.currentTarget.style.background = "#c9a430"; e.currentTarget.style.transform = "translateY(-1px)"; } }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = GOLD; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  {status === "loading" ? "ENVIANDO..." : "ENVIAR MENSAJE"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="py-16 px-6" style={{ background: "#0d0d0d", borderTop: "1px solid rgba(212,175,55,0.1)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="font-display font-bold tracking-[0.3em] text-lg" style={{ color: GOLD }}>SANJURJO</span>
              <br />
              <span className="text-[9px] tracking-[0.2em]" style={{ color: STONE }}>JOYERÍA DE ALTA DISTINCIÓN</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "#4a4a48", fontFamily: "var(--font-lora)" }}>
              Tres generaciones creando joyas que trascienden el tiempo en el corazón de Galicia, desde 1959.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-[0.25em] mb-5" style={{ color: GOLD }}>EXPLORAR</p>
            {["Colecciones", "El Proceso", "Blog", "Galería", "Contacto"].map((l) => (
              <a key={l}
                href={`#${l.split(" ").pop().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}`}
                className="block text-xs mb-3 transition-colors duration-300"
                style={{ color: "#4a4a48", fontFamily: "var(--font-lora)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = GOLD)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4a4a48")}
              >
                {l}
              </a>
            ))}
          </div>

          <div>
            <p className="text-xs tracking-[0.25em] mb-5" style={{ color: GOLD }}>ATELIER</p>
            {["Bergondo, A Coruña", "Galicia, España", "+34 981 791 638", "info@sanjurjo.es", "Lun–Sáb · 10:00–19:30"].map((l) => (
              <p key={l} className="text-xs mb-2" style={{ color: "#4a4a48", fontFamily: "var(--font-lora)" }}>{l}</p>
            ))}
          </div>

          <div>
            <p className="text-xs tracking-[0.25em] mb-5" style={{ color: GOLD }}>GARANTÍAS</p>
            {["Oro certificado 18k", "Diamantes GIA / IGI", "Garantía de por vida", "Envío asegurado", "Confidencialidad total"].map((l) => (
              <p key={l} className="text-xs mb-2 flex items-center gap-2" style={{ color: "#4a4a48", fontFamily: "var(--font-lora)" }}>
                <span style={{ color: GOLD, fontSize: "8px" }}>◈</span>{l}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(212,175,55,0.08)" }}>
          <p className="text-xs" style={{ color: "#2e2e2c", fontFamily: "var(--font-lora)" }}>
            © {new Date().getFullYear()} SANJURJO Joyería S.L. · Todos los derechos reservados
          </p>
          <p className="text-xs italic" style={{ color: "#2e2e2c", fontFamily: "var(--font-lora)" }}>
            Forjando belleza desde 1959
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────── */
export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Intro />
      <Collections />
      <Process />
      <Testimonials />
      <Blog />
      <Portfolio />
      <Newsletter />
      <FAQ />
      <Social />
      <Contact />
      <Footer />
    </main>
  );
}
