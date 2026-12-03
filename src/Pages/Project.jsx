import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, MessageCircle, X } from "lucide-react";
import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";
import service4 from "../assets/service4.webp";
import service5 from "../assets/service5.webp";
import service6 from "../assets/service6.webp";
import service7 from "../assets/service7.webp";
import service8 from "../assets/service8.webp";
import service9 from "../assets/service9.webp";
import s1 from "../assets/s1.webp";
import s2 from "../assets/s2.webp";
import s3 from "../assets/s3.webp";
import s4 from "../assets/s4.webp";
import s5 from "../assets/s5.webp";
import s6 from "../assets/s6.webp";
import s7 from "../assets/s7.webp";
import s8 from "../assets/s8.webp";
import ss1 from "../assets/ss1.webp";
import ss2 from "../assets/ss2.webp";
import ss3 from "../assets/ss3.webp";
import ss4 from "../assets/ss4.webp";
import ss5 from "../assets/ss5.webp";
import ss6 from "../assets/ss6.webp";
import ss7 from "../assets/ss7.webp";

/**
 * INFANT JESUS INDUSTRIES — IMAGE-FIRST ADAPTIVE PROJECT GALLERY
 * React + Tailwind CSS + GSAP + lucide-react (no extra CSS file).
 *
 * Current image entries are design references, not verified completed client work.
 * Match captions with the actual imagery and replace with approved client photos.
 * Cards follow each source photo's intrinsic aspect ratio (no fixed height,
 * no object-cover crop, no letterbox or white mat). Mixed portrait and
 * landscape photographs naturally produce different-height cards.
 *
 * Uses your existing .webp asset imports.
 * Replace src/Pages/Project.jsx; no additional CSS file required.
 * Mobile background only changes below 768px; desktop appearance is preserved.
 */

const WHATSAPP = "919514362694";
const PROJECTS = [
  {
    id: "modern-grill-gate",
    title: "Modern Grill Gates",
    category: "Grill Gates",
    subtitle: "Architectural entrance fabrication",
    image: s1,
    detail: "A design reference showing contemporary metal gate fabrication, clean horizontal lines, and architectural detailing.",
  },
  {
    id: "truss-works",
    title: "Steel Truss Works",
    category: "Truss Works",
    subtitle: "Roof structures and steel framework",
    image: s2,
    detail: "A design reference showing a metal roof canopy with visible triangular steel trusses and structural supports.",
  },
  {
    id: "stainless-steel",
    title: "Stainless Steel Works",
    category: "Stainless Steel",
    subtitle: "Railings and polished fabrication",
    image: s3,
    detail: "A design reference featuring polished stainless-steel railings, detailed joints, and precise architectural finishing.",
  },
  {
    id: "rolling-shutters",
    title: "Rolling Shutters",
    category: "Rolling Shutters",
    subtitle: "Commercial access solutions",
    image: s4,
    detail: "A design reference featuring metallic rolling shutters on a modern commercial frontage.",
  },
   {
    id: "modern-grill-gate-service",
    title: "Modern Grill Gates",
    category: "Grill Gates",
    subtitle: "Architectural entrance fabrication",
    image: service1,
    detail: "A design reference showing contemporary metal gate fabrication, clean horizontal lines, and architectural detailing.",
  },
  {
    id: "truss-works-service",
    title: "Steel Truss Works",
    category: "Truss Works",
    subtitle: "Roof structures and steel framework",
    image: service2,
    detail: "A design reference showing a metal roof canopy with visible triangular steel trusses and structural supports.",
  },
  {
    id: "stainless-steel-service",
    title: "Stainless Steel Works",
    category: "Stainless Steel",
    subtitle: "Railings and polished fabrication",
    image: service3,
    detail: "A design reference featuring polished stainless-steel railings, detailed joints, and precise architectural finishing.",
  },
  {
    id: "rolling-shutters-service",
    title: "Rolling Shutters",
    category: "Rolling Shutters",
    subtitle: "Commercial access solutions",
    image: service4,
    detail: "A design reference featuring metallic rolling shutters on a modern commercial frontage.",
  },
{
  id: "modern-grill-gate-floral",
  title: "Modern Grill Gates",
  category: "Grill Gates",
  subtitle: "Contemporary entrance gate with floral detailing",
  image: service5,
  detail:
    "A modern residential entrance gate featuring a charcoal-grey metal frame, sleek horizontal slats, and three elegant white floral cut-out panels. The design combines decorative craftsmanship with clean architectural lines, creating a stylish and sophisticated entrance.",
},
{
  id: "modern-architectural-gate",
  title: "Modern Architectural Grill Gate",
  category: "Grill Gates",
  subtitle: "Premium entrance gate with decorative laser-cut panels",
  image: service6,
  detail:
    "A modern residential entrance gate featuring an ivory-colored metal frame, rich wood-finish horizontal panels, and elegant laser-cut deer and nature-inspired designs on both sides. The gate combines contemporary geometric styling, decorative metal studs, and sleek vertical handles to create a premium architectural entrance.",
},

{
  id: "modern-wood-finish-gate",
  title: "Modern Wood-Finish Grill Gate",
  category: "Grill Gates",
  subtitle: "Contemporary entrance gate with geometric detailing",
  image: s5,
  detail:
    "A modern residential entrance featuring a charcoal-grey steel frame, rich wood-finish vertical panels, and decorative terracotta-orange geometric laser-cut patterns along the top. The gate includes a separate pedestrian entrance, double-leaf main gate, and metallic stud detailing, combining contemporary design with a premium architectural appearance.",
},

{
  id: "industrial-steel-cladding-s6",
  title: "Industrial Steel Cladding",
  category: "Truss Works",
  subtitle: "Industrial shed exterior and metal sheet cladding",
  image: s6,
  detail:
    "A large industrial shed featuring charcoal-black corrugated metal sheet cladding, a structural steel framework, and a sloped metal roof. The exterior showcases uniform vertical panels, clean finishing, and a modern industrial appearance, highlighting steel fabrication and exterior cladding work.",
},
{
  id: "industrial-steel-cladding-service7",
  title: "Industrial Steel Cladding",
  category: "Truss Works",
  subtitle: "Industrial shed exterior and metal sheet cladding",
  image: service7,
  detail:
    "A large industrial shed featuring charcoal-black corrugated metal sheet cladding, a structural steel framework, and a sloped metal roof. The exterior showcases uniform vertical panels, clean finishing, and a modern industrial appearance, highlighting steel fabrication and exterior cladding work.",
},
{
  id: "industrial-steel-cladding-service8",
  title: "Industrial Steel Cladding",
  category: "Truss Works",
  subtitle: "Industrial shed exterior and metal sheet cladding",
  image: service8,
  detail:
    "A large industrial shed featuring charcoal-black corrugated metal sheet cladding, a structural steel framework, and a sloped metal roof. The exterior showcases uniform vertical panels, clean finishing, and a modern industrial appearance, highlighting steel fabrication and exterior cladding work.",
},
 {
    id: "yellow-grill-gate",
    title: "Modern Yellow Grill Gate",
    category: "Grill Gates",
    subtitle: "Residential entrance with geometric steel detailing",
    image: s7,
    detail:
      "A contemporary residential entrance gate featuring a vibrant yellow metal frame, clean vertical and horizontal bars, and a symmetrical double-leaf design. The bold color and structured geometric pattern create a distinctive entrance with a modern architectural appearance.",
  },

  // IMAGE 2 — Wood-Finish Gate
  {
    id: "wood-finish-stainless-gate",
    title: "Wood-Finish Entrance Gate",
    category: "Grill Gates",
    subtitle: "Metal fabrication with wood-textured panels",
    image: s8,
    detail:
      "A modern entrance gate combining polished silver-toned metal framing with rich wood-finish panels. Decorative floral cut-out panels on both sides, metallic stud detailing, and a narrow integrated pedestrian door give the design an elegant residential appearance.",
  },

  // IMAGE 3 — Ornamental Gate
  {
    id: "ornamental-steel-gate",
    title: "Decorative Ornamental Gate",
    category: "Grill Gates",
    subtitle: "Traditional scrollwork with modern metal finishing",
    image: service9,
    detail:
      "An ornamental double-leaf entrance gate featuring maroon vertical panels, polished silver-colored metal borders, and intricate floral scrollwork along the top, bottom, and sides. The detailed decorative patterns create a grand entrance with a traditional aesthetic.",
  },

  // IMAGE 4 — Compact Architectural Gate
  {
    id: "compact-architectural-gate",
    title: "Architectural Entrance Gate",
    category: "Grill Gates",
    subtitle: "Compact pedestrian gate with nature-inspired cutouts",
    image: ss1,
    detail:
      "A compact double-leaf pedestrian gate featuring an ivory-colored metal frame, horizontal slats, contrasting dark panels, and decorative deer and foliage cut-out designs on both sides. Vertical handles and metallic stud accents complete the contemporary entrance.",
  },

  // IMAGE 5 — Staircase Metal Partition
  {
    id: "staircase-metal-partition",
    title: "Staircase Metal Railing",
    category: "Stainless Steel",
    subtitle: "Floor-to-ceiling stairwell railing with linear detailing",
    image: ss2,
    detail:
      "An interior stairwell featuring a tall silver-toned metal railing with closely spaced vertical bars, integrated rectangular detailing, and a diagonal handrail. The linear metalwork complements the concrete staircase and modern architectural surroundings.",
  },

  // IMAGE 6 — Window Grill
  {
    id: "geometric-window-grill",
    title: "Geometric Window Grill",
    category: "Window Grills",
    subtitle: "Contemporary window protection with geometric patterns",
    image: ss3,
    detail:
      "A decorative window grill featuring a burgundy-colored metal frame and an arrangement of interlocking rectangular patterns. The symmetrical design combines clean straight lines with an elegant geometric appearance, complementing the surrounding window structure.",
  },

  // IMAGE 7 — Double Security Door
  {
    id: "decorative-security-door",
    title: "Decorative Security Door",
    category: "Security Doors",
    subtitle: "Double-leaf metal entrance with geometric grillwork",
    image: ss4,
    detail:
      "A double-leaf metal security door featuring a reddish-brown finish, structured rectangular grill patterns across the upper sections, and solid lower panels. The design complements the carved wooden entrance door behind it, combining a traditional appearance with modern metalwork.",
  },

  // IMAGE 8 — Black Geometric Door
  {
    id: "black-geometric-security-door",
    title: "Modern Geometric Security Door",
    category: "Security Doors",
    subtitle: "Black metal entrance with precision-cut patterns",
    image: ss5,
    detail:
      "A modern single-leaf security door featuring a charcoal-black metal frame, repeating geometric grill patterns, and vertical bars through the center. The lower section has a dark wood-finish panel with metallic stud accents, creating a clean contemporary entrance design.",
  },

  // IMAGE 9 — Outdoor Steel Staircase
  {
    id: "outdoor-steel-staircase",
    title: "Outdoor Steel Staircase",
    category: "Steel Fabrication",
    subtitle: "Rooftop access staircase with metal railings",
    image: ss6,
    detail:
      "An outdoor rooftop staircase featuring a black metal framework, open slatted steps, horizontal safety railings, and decorative spherical post caps. The staircase includes a turning landing and diagonal support structure, presenting a practical industrial-inspired design.",
  },

  {
    id: "rolling-shutters-service",
    title: "Rolling Shutters",
    category: "Rolling Shutters",
    subtitle: "Commercial access solutions",
    image: ss7,
    detail: "A design reference featuring metallic rolling shutters on a modern commercial frontage.",
  },
  
];

// Every visible filter corresponds to a real project category.
// Additional categories (Window Grills, Security Doors, Steel Fabrication)
// are added automatically so those projects do not get misclassified.
const FILTERS = [
  "All Works",
  ...["Grill Gates", "Truss Works", "Stainless Steel", "Rolling Shutters"].filter(
    (category) => PROJECTS.some((project) => project.category === category)
  ),
  ...[...new Set(PROJECTS.map((project) => project.category))].filter(
    (category) => !["Grill Gates", "Truss Works", "Stainless Steel", "Rolling Shutters"].includes(category)
  ),
];
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const whatsappFor = (name) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hello Infant Jesus Industries, I would like to enquire about a project similar to ${name}.`
  )}`;

// Same About-section arrow behavior: diagonal ↗ becomes horizontal → on hover.
// Both icons are inline SVG, so old global Lucide selectors do not affect them.
function HoverArrow({ size = 20 }) {
  return (
    <span className="iji-pg-hover-arrow" style={{ "--iji-pg-arrow-size": `${size}px` }} aria-hidden="true">
      <svg className="iji-pg-arrow-diagonal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
      <svg className="iji-pg-arrow-straight" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </svg>
    </span>
  );
}

// A photograph sizes its own frame. With width:100% and height:auto, any
// future portrait, square or landscape image creates a matching card height.
function ProjectImage({ project, priority = false }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [project.image]);
  return failed ? (
    <div className="grid min-h-[230px] w-full place-items-center bg-[#D6DBE0] px-7 py-20 text-center font-serif text-2xl text-[#29333D]">
      {project.title}
    </div>
  ) : (
    <img
      src={project.image}
      alt={project.title}
      draggable={false}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className="block h-auto w-full max-w-full select-none"
      style={{ objectFit: "contain" }}
    />
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <article data-pg-card className="group mb-10 inline-block w-full min-w-0 break-inside-avoid align-top sm:mb-14">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${project.title} in full-screen gallery`}
        className="iji-pg-arrow-trigger block w-full min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#98140E]"
      >
        {/* Image is the card. Its natural height sets the frame: no padding or fixed ratio. */}
        <div className="relative isolate w-full overflow-hidden rounded-[14px] bg-[#D7DDE3] shadow-[0_18px_45px_rgba(30,42,53,.16)] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-[5px] group-hover:shadow-[0_29px_58px_rgba(30,42,53,.23)]">
          <ProjectImage project={project} priority={index < 2} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111A23]/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-10 flex translate-y-3 items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <span>View full image</span><Expand size={18} />
          </div>
          <span className="absolute right-4 top-4 z-10 rounded-md border border-white/55 bg-white/90 px-3 py-2 font-mono text-[10px] font-bold tracking-[.14em] text-[#27323D] backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="mt-5 flex min-w-0 items-start justify-between gap-4 px-1 sm:mt-6">
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#98140E]">
              {project.category} <span className="px-2 text-[#B2BAC2]">/</span> {project.subtitle}
            </p>
            <h3 className="mt-2 font-serif text-[clamp(1.55rem,2.25vw,2.25rem)] leading-[1.12] tracking-[-.045em] text-[#29333D]">
              {project.title}
            </h3>
          </div>
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#CAD1D8] text-[#98140E] transition-colors duration-300 group-hover:border-[#98140E] group-hover:bg-[#98140E] group-hover:text-white">
            <HoverArrow size={19} />
          </span>
        </div>
      </button>
    </article>
  );
}

function Viewer({ project, index, total, items, onClose, onMove, onSelect }) {
  const closeRef = useRef(null);
  const imageRef = useRef(null);
  const mobileImageRef = useRef(null);
  const mobileCloseRef = useRef(null);
  const mobileScrollRef = useRef(null);
  const swipeX = useRef(null);

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    (mobile ? mobileCloseRef : closeRef).current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") { event.preventDefault(); onMove(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); onMove(1); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", onKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose, onMove]);

  useLayoutEffect(() => {
    // Animate both layouts separately. The large-screen stage retains its
    // existing focus pull; the mobile photo has a subtler image-only entrance.
    const desktop = imageRef.current;
    const mobile = mobileImageRef.current;
    mobileScrollRef.current && (mobileScrollRef.current.scrollTop = 0);
    if (reducedMotion()) return;
    const tweens = [];
    if (desktop) tweens.push(gsap.fromTo(desktop,
      { opacity: 0.4, scale: 1.028, filter: "blur(12px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.75, ease: "power3.out", clearProps: "opacity,transform,filter" }
    ));
    if (mobile) tweens.push(gsap.fromTo(mobile,
      { opacity: 0.52, y: 11, filter: "blur(7px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.58, ease: "power3.out", clearProps: "opacity,transform,filter" }
    ));
    return () => {
      tweens.forEach((tween) => tween.kill());
      [desktop, mobile].filter(Boolean).forEach((node) => gsap.set(node, { clearProps: "opacity,transform,filter" }));
    };
  }, [project.id]);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${project.title} — project photo viewer`}
      className="fixed inset-0 z-[9999] block overflow-hidden bg-[#121A22] text-white md:flex md:min-h-0 md:flex-col">
      {/* Enlarged, blurred copy makes any empty area atmospheric rather than flat gray. */}
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block" aria-hidden="true">
        <img src={project.image} alt="" className="h-full w-full scale-[1.17] object-cover opacity-[.20] blur-[65px]" />
        <div className="absolute inset-0 bg-[#111B25]/55" />
      </div>

      {/* MOBILE IMAGE-FIRST VIEWER: Desktop markup below remains visually unchanged. */}
      <div ref={mobileScrollRef} className="relative z-20 h-full overflow-y-auto overscroll-contain bg-[#F0F2F4] pt-[max(18px,env(safe-area-inset-top))] text-[#29333D] md:hidden">
        <div className="flex min-h-full flex-col">
          <header className="flex shrink-0 items-center justify-between gap-3 bg-[#1C2731] px-4 pb-3 pt-3 text-white">
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[.22em] text-[#C6CFD6]">
                {project.category} <span className="mx-1.5 text-[#E18C81]">/</span> {String(index + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
              </p>
              <h2 className="mt-1 truncate font-serif text-[22px] leading-tight tracking-[-.03em] text-white">{project.title}</h2>
            </div>
            <button ref={mobileCloseRef} type="button" onClick={onClose} aria-label="Close project viewer"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white text-[#98140E] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <X size={21} />
            </button>
          </header>

          <div className="relative w-full shrink-0 overflow-hidden bg-[#DCE1E6]"
            onTouchStart={(event) => { swipeX.current = event.touches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
              if (swipeX.current === null) return;
              const delta = (event.changedTouches[0]?.clientX ?? 0) - swipeX.current;
              if (Math.abs(delta) > 65) onMove(delta < 0 ? 1 : -1);
              swipeX.current = null;
            }}>
            <div ref={mobileImageRef} className="w-full">
              {/* Intrinsic aspect ratio: entire portrait/landscape image is visible. */}
              <img key={project.id} src={project.image} alt={project.title} draggable={false}
                decoding="async" className="block h-auto w-full max-w-full object-contain" />
            </div>
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-[#202B35]/85 px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[.2em] text-white backdrop-blur-sm">
              Project frame / {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Controls are BELOW the image, never obstructing the workmanship. */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#D2D8DE] bg-white px-4 py-3">
            <button type="button" onClick={() => onMove(-1)} aria-label="Previous project"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#D6DCE2] px-3.5 text-[10px] font-extrabold uppercase tracking-[.10em] text-[#29333D] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#98140E]">
              <ChevronLeft size={19} /> Prev
            </button>
            <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5" aria-label={`Project ${index + 1} of ${total}`}>
              {items.map((item, i) => <span key={item.id} aria-hidden="true" className={`h-[3px] max-w-[20px] flex-1 rounded-full ${i === index ? "bg-[#98140E]" : "bg-[#C9D0D7]"}`} />)}
            </div>
            <button type="button" onClick={() => onMove(1)} aria-label="Next project"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#98140E] px-3.5 text-[10px] font-extrabold uppercase tracking-[.10em] text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-[#98140E]">
              Next <ChevronRight size={19} />
            </button>
          </div>

          <div className="shrink-0 bg-[#F8FAFB] px-5 pb-5 pt-5">
            <p className="text-[10px] font-extrabold uppercase tracking-[.20em] text-[#98140E]">{project.subtitle}</p>
            <p className="mt-2 text-[13px] leading-[1.65] text-[#5B6875]">{project.detail}</p>
          </div>

          {/* Compact project filmstrip fills spare screen space with useful navigation. */}
          <div className="shrink-0 border-t border-[#CFD6DC] bg-[#E7EBEF] px-4 pb-4 pt-3.5">
            <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[.18em] text-[#667580]">Explore other projects</p>
              <span className="font-mono text-[9px] tracking-[.1em] text-[#98140E]">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {items.map((item, i) => (
                <button type="button" key={item.id} onClick={() => onSelect(item.id)}
                  aria-label={`View ${item.title}${index === i ? ", currently selected" : ""}`}
                  aria-pressed={index === i}
                  className={`relative h-[63px] w-[86px] shrink-0 overflow-hidden rounded-[6px] border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98140E] ${index === i ? "border-[#98140E]" : "border-transparent"}`}>
                  <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  {i === index && <span className="absolute inset-x-0 bottom-0 h-1 bg-[#98140E]" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>

          <footer className="mt-auto shrink-0 bg-[#1C2731] px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3.5">
            <a href={whatsappFor(project.title)} target="_blank" rel="noopener noreferrer"
              className="iji-pg-arrow-trigger inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#98140E] px-5 py-4 text-[11px] font-bold uppercase tracking-[.07em] text-white transition-colors hover:bg-[#B72D22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <MessageCircle size={18} /> Enquire about similar work <HoverArrow size={17} />
            </a>
          </footer>
        </div>
      </div>

      {/* DESKTOP VIEWER — markup/classes are preserved at md and above. */}
      <header className="relative z-10 hidden shrink-0 items-center justify-between gap-4 border-b border-white/15 bg-[#151E27]/75 px-5 py-4 backdrop-blur-lg sm:px-10 sm:py-5 md:flex">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.21em] text-[#BCC6CF]">
            {project.category} <span className="mx-2 text-[#DA7B72]">/</span> {String(index + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
          </p>
          <h2 className="mt-1 truncate font-serif text-[clamp(1.3rem,2.6vw,2rem)] text-white">{project.title}</h2>
        </div>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image viewer" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/95 text-[#98140E] transition-transform hover:rotate-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><X size={21}/></button>
      </header>

      <div className="relative z-10 hidden min-h-0 flex-1 items-center justify-center px-12 py-5 sm:px-20 sm:py-6 md:flex"
        onTouchStart={(event) => { swipeX.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => { if (swipeX.current === null) return; const delta = event.changedTouches[0]?.clientX - swipeX.current; if (Math.abs(delta) > 65) onMove(delta < 0 ? 1 : -1); swipeX.current = null; }}
      >
        <div ref={imageRef} className="relative flex h-full max-h-full w-full max-w-[1180px] items-center justify-center">
          <img key={project.id} src={project.image} alt={project.title} draggable={false}
            className="block max-h-full max-w-full rounded-[8px] border-[5px] border-white/90 object-contain shadow-[0_25px_90px_rgba(0,0,0,.47)] sm:border-[7px]"
            style={{
              // Size by both viewport dimensions, not the file's native 659px width.
              width: "min(1080px, 78vw, calc((100dvh - 290px) * 1.44835))",
              maxHeight: "100%",
              height: "auto",
            }} />
        </div>
        <button type="button" onClick={() => onMove(-1)} aria-label="Previous project" className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-[#98140E] shadow-lg transition-colors hover:bg-[#98140E] hover:text-white sm:left-7 sm:h-12 sm:w-12"><ChevronLeft size={23}/></button>
        <button type="button" onClick={() => onMove(1)} aria-label="Next project" className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-[#98140E] shadow-lg transition-colors hover:bg-[#98140E] hover:text-white sm:right-7 sm:h-12 sm:w-12"><ChevronRight size={23}/></button>
      </div>

      <footer className="relative z-10 hidden shrink-0 flex-col gap-3 border-t border-white/15 bg-[#151E27]/80 px-5 py-4 backdrop-blur-lg sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-10 md:flex">
        <p className="max-w-[770px] text-[12px] leading-[1.6] text-[#CCD4DC] sm:text-[13px]">{project.detail}</p>
        <a href={whatsappFor(project.title)} target="_blank" rel="noopener noreferrer" className="iji-pg-arrow-trigger inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#98140E] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[.07em] text-white transition-colors hover:bg-[#B72D22] sm:self-auto">
          <MessageCircle size={16} /> Enquire about this work <HoverArrow size={17}/>
        </a>
      </footer>
    </div>, document.body
  );
}

export default function ProjectsPage() {
  const rootRef = useRef(null);
  const photoRef = useRef(null);
  const shutterARef = useRef(null);
  const shutterBRef = useRef(null);
  const lightRef = useRef(null);
  const [featured, setFeatured] = useState(0);
  const [filter, setFilter] = useState("All Works");
  const [viewerId, setViewerId] = useState(null);

  // One dataset powers the featured hero, gallery AND fullscreen viewer.
  const filteredProjects = useMemo(
    () => filter === "All Works" ? PROJECTS : PROJECTS.filter((item) => item.category === filter),
    [filter]
  );
  const selected = filteredProjects[featured] ?? filteredProjects[0];
  const viewerProjects = filteredProjects;
  const viewerIndex = viewerProjects.findIndex((item) => item.id === viewerId);

  const chooseFilter = useCallback((category) => {
    setFilter(category);
    setFeatured(0);        // Reset the featured photo to the selected category.
    setViewerId(null);    // Never retain a viewer from the previous category.
  }, []);

  const closeViewer = useCallback(() => setViewerId(null), []);
  const moveViewer = useCallback((step) => {
    setViewerId((previous) => {
      const collection = filteredProjects;
      const index = collection.findIndex((item) => item.id === previous);
      if (index < 0) return collection[0]?.id ?? null;
      return collection[(index + step + collection.length) % collection.length].id;
    });
  }, [filteredProjects]);

  useLayoutEffect(() => {
    if (!rootRef.current || reducedMotion()) return;
    const elements = rootRef.current.querySelectorAll("[data-pg-intro]");
    const timeline = gsap.fromTo(elements,
      { opacity: 0, y: 34, filter: "blur(7px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: .95, stagger: .10, ease: "power3.out", clearProps: "opacity,transform,filter" });
    return () => { timeline.kill(); gsap.set(elements, { clearProps: "opacity,transform,filter" }); };
  }, []);

  // Steel-blade reveal only within the featured photograph, not its navigation.
  useLayoutEffect(() => {
    const photo = photoRef.current;
    const a = shutterARef.current;
    const b = shutterBRef.current;
    const beam = lightRef.current;
    if (!photo || !a || !b || !beam) return;
    if (reducedMotion()) { gsap.set([a, b, beam], { opacity: 0 }); return; }
    const timeline = gsap.timeline();
    timeline
      .set([a, b], { yPercent: 0, opacity: 1 }, 0)
      .set(beam, { xPercent: -160, opacity: 0 }, 0)
      .fromTo(photo, { scale: 1.045, filter: "blur(9px)" }, { scale: 1, filter: "blur(0px)", duration: 1.1, ease: "power3.out" }, 0)
      .to(a, { yPercent: -103, duration: .85, ease: "power4.inOut" }, .08)
      .to(b, { yPercent: 103, duration: .85, ease: "power4.inOut" }, .08)
      .to(beam, { xPercent: 450, opacity: .48, duration: 1.1, ease: "power2.inOut" }, .18)
      .to(beam, { opacity: 0, duration: .17 }, 1.15);
    return () => { timeline.kill(); gsap.set([photo, a, b, beam], { clearProps: "transform,filter,opacity" }); };
  }, [selected.id]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion() || typeof IntersectionObserver === "undefined") return;
    const cards = Array.from(root.querySelectorAll("[data-pg-card]"));
    const tweens = [];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        tweens.push(gsap.fromTo(entry.target,
          { opacity: 0, y: 36, rotateX: 5, filter: "blur(4px)" },
          { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: .85, ease: "power3.out", clearProps: "opacity,transform,filter" }));
      }
    }, { threshold: .08 });
    cards.forEach((card) => observer.observe(card));
    return () => { observer.disconnect(); tweens.forEach((t) => t.kill()); cards.forEach((card) => gsap.set(card, { clearProps: "opacity,transform,filter" })); };
  }, [filter]);

  return (
    <main ref={rootRef} id="showcase" className="iji-pg w-full overflow-hidden bg-[#F0F2F4] text-[#29333D]">
      <style>{`
        .iji-pg-hover-arrow { --iji-pg-arrow-size:20px; position:relative; display:inline-block; width:var(--iji-pg-arrow-size); height:var(--iji-pg-arrow-size); flex:none; }
        .iji-pg-hover-arrow svg { position:absolute; inset:0; display:block; width:100%; height:100%; pointer-events:none; transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .26s ease; }
        .iji-pg-arrow-diagonal { transform:translate(0,0) scale(1); opacity:1; }
        .iji-pg-arrow-straight { transform:translate(-6px,0) scale(.82); opacity:0; }
        .iji-pg-arrow-trigger:hover .iji-pg-arrow-diagonal,.iji-pg-arrow-trigger:focus-visible .iji-pg-arrow-diagonal { transform:translate(6px,-6px) scale(.82); opacity:0; }
        .iji-pg-arrow-trigger:hover .iji-pg-arrow-straight,.iji-pg-arrow-trigger:focus-visible .iji-pg-arrow-straight { transform:translate(0,0) scale(1); opacity:1; }
        .iji-pg-grid { background-image:linear-gradient(rgba(94,110,124,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(94,110,124,.07) 1px,transparent 1px); background-size:100px 100px; }
        /* MOBILE ONLY: pearl-metal engineering blueprint. The desktop hero is untouched. */
        .iji-pg-mobile-blueprint {
          background:
            radial-gradient(ellipse at 102% 17%, rgba(154,37,31,.23) 0%, rgba(154,37,31,.055) 31%, transparent 54%),
            radial-gradient(ellipse at 4% 42%, rgba(255,255,255,.96) 0%, rgba(255,255,255,.43) 45%, transparent 75%),
            linear-gradient(143deg, #F4F6F8 0%, #EDF0F3 49%, #D9DEE4 100%);
        }
        .iji-pg-mobile-blueprint:before {
          content:"";
          position:absolute;
          inset:0;
          background-image:
            linear-gradient(rgba(89,106,121,.085) 1px, transparent 1px),
            linear-gradient(90deg,rgba(89,106,121,.085) 1px, transparent 1px);
          background-size:39px 39px;
          opacity:.62;
          -webkit-mask-image:linear-gradient(180deg,transparent 0%,black 12%,black 86%,transparent 100%);
          mask-image:linear-gradient(180deg,transparent 0%,black 12%,black 86%,transparent 100%);
        }
        .iji-pg-mobile-glow { transform-origin:80% 20%; animation:iji-pg-mobile-breathe 13s ease-in-out infinite alternate; }
        .iji-pg-mobile-orbit { transform-origin:80% 22%; animation:iji-pg-mobile-orbit 28s ease-in-out infinite alternate; }
        @keyframes iji-pg-mobile-breathe { from {opacity:.50;transform:scale(.91)} to {opacity:.90;transform:scale(1.09)} }
        @keyframes iji-pg-mobile-orbit { from {transform:translate(0,0) rotate(-3deg)} to {transform:translate(-10px,13px) rotate(4deg)} }
        @media (prefers-reduced-motion:reduce) {
          .iji-pg-hover-arrow svg {transition:none!important}
          .iji-pg-mobile-glow,.iji-pg-mobile-orbit {animation:none!important}
        }
        @media (prefers-reduced-motion:reduce) { .iji-pg-hover-arrow svg{transition:none!important} }
      `}</style>

      {/* CINEMATIC FEATURED PROJECT */}
      <section className="relative isolate overflow-hidden bg-[#E9EDF1] px-5 pb-16 pt-[155px] sm:px-9 sm:pb-20 lg:px-14 lg:pb-24 lg:pt-[170px]">
        {/* Original desktop background stays unchanged at 768px and above. */}
        <div aria-hidden="true" className="iji-pg-grid pointer-events-none absolute inset-0 -z-10 hidden opacity-75 md:block" />
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 -z-10 hidden h-[58%] w-[32%] bg-[#29333D] md:block" />

        {/* MOBILE ONLY: the approved platinum blueprint background. Decorative only.
            No raster screenshot behind the hero: text, photo, and links remain real UI. */}
        <div aria-hidden="true" className="iji-pg-mobile-blueprint pointer-events-none absolute inset-0 -z-10 overflow-hidden md:hidden">
          <div className="iji-pg-mobile-glow absolute -right-[44%] top-[-4%] h-[58%] w-[90%] rounded-full bg-[radial-gradient(ellipse,rgba(164,29,21,.22)_0%,rgba(164,29,21,.06)_43%,transparent_73%)] blur-[20px]" />
          {/* Architectural surveying circles and fine precision markings. */}
          <svg className="iji-pg-mobile-orbit absolute -right-[51%] top-[4%] h-auto w-[143%] opacity-[.63]" viewBox="0 0 520 520" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="394" cy="220" r="174" stroke="#8894A0" strokeOpacity=".55" strokeWidth=".85" />
            <circle cx="394" cy="220" r="143" stroke="#931D13" strokeOpacity=".32" strokeWidth=".65" strokeDasharray="2 5" />
            <circle cx="394" cy="220" r="111" stroke="#FFFFFF" strokeOpacity=".95" strokeWidth="1.15" />
            <path d="M191 220H218M394 17V43M394 398V421M565 220H582" stroke="#84919C" strokeOpacity=".55" strokeWidth="1" />
            <path d="M383 220H405M394 209V231" stroke="#86929D" strokeOpacity=".44" strokeWidth=".75" />
          </svg>
          {/* Soft brushed-steel diagonal fold at the bottom right. */}
          <svg className="absolute -bottom-[2px] right-0 h-[48%] w-full opacity-[.87]" viewBox="0 0 400 480" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ijiProjectMobileSteel" x1="250" y1="110" x2="360" y2="490" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FAFBFC" stopOpacity=".83" />
                <stop offset=".48" stopColor="#C6CED7" stopOpacity=".55" />
                <stop offset="1" stopColor="#EDF0F3" stopOpacity=".4" />
              </linearGradient>
            </defs>
            <path d="M400 15L400 480H0L400 15Z" fill="url(#ijiProjectMobileSteel)" />
            <path d="M400 15L0 480" stroke="#FFFFFF" strokeOpacity=".94" strokeWidth="2.2" />
            <path d="M400 49L33 480" stroke="#8A97A4" strokeOpacity=".14" strokeWidth=".8" />
          </svg>
          <svg className="absolute -bottom-[20%] -left-[66%] h-auto w-[118%] opacity-[.39]" viewBox="0 0 450 450" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="225" cy="225" r="200" stroke="#768491" strokeOpacity=".5" strokeWidth="1" />
            <circle cx="225" cy="225" r="166" stroke="#931D13" strokeOpacity=".36" strokeDasharray="3 7" strokeWidth=".8" />
          </svg>
        </div>
        <div className="relative mx-auto grid max-w-[1460px] items-center gap-10 lg:grid-cols-[.83fr_1.17fr] lg:gap-14">
          <div data-pg-intro className="max-w-[670px]">
            <div className="mb-7 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.25em] text-[#98140E]">
              <span className="h-[2px] w-10 bg-[#98140E]" /> INFANT JESUS INDUSTRIES / SELECTED WORK
            </div>
            <h1 className="font-semibold text-[clamp(3.5rem,6.4vw,7rem)] leading-[.92] tracking-[-.078em] text-[#29333D]">
              Built to<br /><span className="font-serif font-normal italic text-[#98140E]">stand out.</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[15px] leading-[1.9] text-[#677583] sm:mt-8 sm:text-[16px]">
              Explore our range of metal fabrication projects. Every detail deserves a closer look.
            </p>
            <a href="#project-gallery" className="iji-pg-arrow-trigger mt-8 inline-flex items-center gap-5 rounded-full bg-[#98140E] px-6 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-white shadow-[0_14px_34px_rgba(152,20,14,.22)] transition-transform hover:-translate-y-1 sm:mt-10">
              Explore the gallery <HoverArrow size={19} />
            </a>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[.16em] text-[#8D99A4]">Fabrication projects / Trichy, Tamil Nadu</p>
          </div>
          <div data-pg-intro className="min-w-0">
            <div className="relative overflow-hidden rounded-[14px] bg-[#D8DEE4] shadow-[0_32px_80px_rgba(29,40,50,.22)]">
              <div className="relative w-full overflow-hidden">
                <div ref={photoRef} className="relative w-full"><ProjectImage project={selected} priority /></div>
                <div ref={shutterARef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/2 bg-gradient-to-br from-[#8894A0] to-[#34414D]" />
                <div ref={shutterBRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-br from-[#34414D] to-[#8894A0]" />
                <div ref={lightRef} aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-[36%] z-20 w-[30%] -skew-x-[19deg] bg-gradient-to-r from-transparent via-white/65 to-transparent opacity-0" />
                <span className="absolute left-5 top-5 z-30 rounded-md bg-white/95 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[.17em] text-[#29333D]">Featured / {String(featured + 1).padStart(2, "0")}</span>
                <button type="button" onClick={() => setViewerId(selected.id)} aria-label={`Open ${selected.title} photo`} className="absolute right-5 top-5 z-30 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-[#98140E] shadow-md transition-transform hover:scale-110"><Expand size={19}/></button>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#98140E]">{selected.category}</p>
                <h2 className="mt-1 truncate font-serif text-[clamp(1.4rem,2.3vw,2.05rem)] tracking-[-.03em] text-[#29333D]">{selected.title}</h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => setFeatured((i) => (i - 1 + filteredProjects.length) % filteredProjects.length)} aria-label="Previous featured project" className="grid h-11 w-11 place-items-center rounded-full border border-[#C8D0D7] bg-white text-[#29333D] transition-colors hover:bg-[#98140E] hover:text-white"><ArrowLeft size={18}/></button>
                <button type="button" onClick={() => setFeatured((i) => (i + 1) % filteredProjects.length)} aria-label="Next featured project" className="grid h-11 w-11 place-items-center rounded-full bg-[#98140E] text-white transition-colors hover:bg-[#B72D22]"><ArrowRight size={18}/></button>
              </div>
            </div>
            <div className="mt-5 flex gap-[5px]" aria-label="Choose featured image">
              {filteredProjects.map((item, i) => <button key={item.id} type="button" aria-label={`Feature ${item.title}`} aria-pressed={i === featured} onClick={() => setFeatured(i)} className={`h-[3px] flex-1 transition-colors ${i === featured ? "bg-[#98140E]" : "bg-[#BCC5CD] hover:bg-[#788591]"}`} />)}
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN, CONSISTENT PHOTO GALLERY */}
      <section id="project-gallery" className="relative mx-auto max-w-[1460px] scroll-mt-[90px] px-5 pb-24 pt-20 sm:px-9 sm:pt-24 lg:px-14 lg:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-7">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#98140E]">The collection / Our works</p>
            <h2 className="mt-4 font-semibold text-[clamp(2.5rem,5.2vw,5.5rem)] leading-[1] tracking-[-.065em] text-[#29333D]">Our <span className="font-serif font-normal italic text-[#98140E]">craft.</span></h2>
          </div>
          <p className="max-w-[380px] text-[14px] leading-[1.8] text-[#71808D]">A focused look at metalwork. Select any photograph to inspect its details.</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-[#CCD3D9] py-5 sm:mt-12 sm:gap-3">
          {FILTERS.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => chooseFilter(item)} className={`rounded-full border px-4 py-3 text-[10px] font-bold uppercase tracking-[.09em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#98140E] ${filter === item ? "border-[#98140E] bg-[#98140E] text-white" : "border-[#CFD6DD] bg-white text-[#667480] hover:border-[#98140E] hover:text-[#98140E]"}`}>{item}</button>)}
          <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[.15em] text-[#84909B] sm:block">{String(filteredProjects.length).padStart(2, "0")} selected</span>
        </div>
        {/* Masonry columns let every card have its own intrinsic photo height. */}
        <div className="mt-10 columns-1 gap-x-8 sm:mt-12 md:columns-2 lg:gap-x-10">
          {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} index={PROJECTS.indexOf(project)} onOpen={() => setViewerId(project.id)} />)}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#29333D] px-5 py-20 text-white sm:px-9 lg:px-14 lg:py-24">
        <div className="relative mx-auto flex max-w-[1350px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div><p className="text-[10px] font-bold uppercase tracking-[.23em] text-[#C8D2DB]">Have a project in mind?</p><h2 className="mt-6 text-[clamp(2.7rem,5.2vw,5.6rem)] font-semibold leading-[.98] tracking-[-.065em]">Let's shape <span className="font-serif font-normal italic text-white/85">what's next.</span></h2></div>
          <a href={whatsappFor("metal fabrication work")} target="_blank" rel="noopener noreferrer" className="iji-pg-arrow-trigger inline-flex items-center gap-4 rounded-full bg-[#98140E] px-6 py-4 text-[12px] font-bold uppercase tracking-[.10em] text-white transition-colors hover:bg-[#B72D22]"><MessageCircle size={18}/> Enquire on WhatsApp <HoverArrow size={18}/></a>
        </div>
      </section>

      {viewerIndex >= 0 && <Viewer project={viewerProjects[viewerIndex]} index={viewerIndex} total={viewerProjects.length} items={viewerProjects} onSelect={setViewerId} onClose={closeViewer} onMove={moveViewer} />}
    </main>
  );
}
