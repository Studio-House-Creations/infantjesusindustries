import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import service1 from "../../assets/service1.webp";
import service2 from "../../assets/service2.webp";
import service3 from "../../assets/service3.webp";
import service4 from "../../assets/service4.webp";

/**
 * INFANT JESUS INDUSTRIES — CINEMATIC FORGED CARDS
 * Redesigned forged-steel cards + React + Tailwind CSS + GSAP + real Swiper.
 * No ScrollTrigger or gsap.context() required.
 * The four image URLs below are illustrative; replace with approved project photos.
 */
const services = [
  {
    id: "grill-gates", number: "01", tag: "ENTRANCE FABRICATION",
    title: "Modern Grill Gates",
    description: "Custom-designed grill gates for residential and commercial entrances.",
    image: service1,
  },
  {
    id: "truss-works", number: "02", tag: "STRUCTURAL STEEL",
    title: "Truss Works",
    description: "Steel framework and roof-truss fabrication for varied project requirements.",
    image: service2,
  },
  {
    id: "stainless-steel", number: "03", tag: "PRECISION FABRICATION",
    title: "Stainless Steel Works",
    description: "Made-to-measure stainless-steel fabrication with clean detailing.",
    image: service3,
  },
  {
    id: "rolling-shutters", number: "04", tag: "SECURITY & ACCESS",
    title: "Rolling Shutters",
    description: "Fabricated rolling shutters for shops, workshops, and other properties.",
    image: service4,
  },
];

function Arrow({ left = false }) {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={left ? { transform: "rotate(180deg)" } : undefined}>
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

function ServiceCard({ service }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [service.image]);

  // A very restrained mouse-responsive 3D tilt. It animates the card only,
  // leaving Swiper's slide transforms entirely under Swiper's control.
  const moveCard = (event) => {
    if (event.pointerType !== "mouse" || motionIsReduced()) return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const dx = (event.clientX - box.left) / box.width - 0.5;
    const dy = (event.clientY - box.top) / box.height - 0.5;
    gsap.to(card, {
      rotationY: dx * 3.4,
      rotationX: -dy * 2.6,
      transformPerspective: 1300,
      duration: 0.48,
      ease: "power2.out",
      overwrite: "auto",
    });
    card.style.setProperty("--forge-pointer-x", `${((dx + 0.5) * 100).toFixed(1)}%`);
    card.style.setProperty("--forge-pointer-y", `${((dy + 0.5) * 100).toFixed(1)}%`);
  };

  const resetCard = (event) => {
    if (event.pointerType !== "mouse") return;
    gsap.to(event.currentTarget, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <article
      onPointerMove={moveCard}
      onPointerLeave={resetCard}
      className="iji-forge-card group relative flex h-full min-h-0 flex-col overflow-hidden rounded-[14px] bg-[#252D36] text-white shadow-[0_24px_70px_rgba(31,39,49,.20)] sm:rounded-[28px]"
    >
      {/* Architectural picture frame: image is always fully visible. */}
      <div className="iji-forge-image relative min-h-0 flex-1 overflow-hidden bg-[#E8EBEF]">
        <div aria-hidden="true" className="absolute inset-0"
          style={{ background: "radial-gradient(circle at 56% 43%,#FFFFFF 0%,#EEF0F3 55%,#D2D7DD 100%)" }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50"
          style={{ backgroundImage: "linear-gradient(90deg,rgba(101,112,122,.09) 1px,transparent 1px),linear-gradient(rgba(101,112,122,.07) 1px,transparent 1px)", backgroundSize: "42px 42px" }} />
        <div aria-hidden="true" className="iji-forge-crosshair pointer-events-none absolute inset-0 z-[2]">
          <span className="absolute left-[18px] top-[18px] h-[24px] w-[24px] border-l border-t border-[#931D13]/50" />
          <span className="absolute bottom-[18px] right-[18px] h-[24px] w-[24px] border-b border-r border-[#931D13]/50" />
        </div>
        <div className="iji-forge-visual absolute inset-0 flex items-center justify-center p-[10px] sm:p-[14px]">
          {failed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center text-[#59636E]">
              <span className="text-7xl font-extralight tracking-[-.08em] text-[#931D13]/30">{service.number}</span>
              <span className="max-w-[220px] text-[12px] font-bold uppercase tracking-[.14em]">{service.title}</span>
              <span className="text-[10px] text-[#737F8A]">Add an approved project photograph</span>
            </div>
          ) : (
            <img
              src={service.image}
              alt={`${service.title} fabrication example`}
              draggable={false}
              loading="lazy"
              onError={() => setFailed(true)}
              className="iji-forge-photo h-full w-full select-none object-contain"
            />
          )}
        </div>

        <div aria-hidden="true" className="iji-forge-hoverlight pointer-events-none absolute inset-0 z-[3] opacity-0"
          style={{ background: "radial-gradient(ellipse at var(--forge-pointer-x,50%) var(--forge-pointer-y,40%),rgba(255,255,255,.7),transparent 52%)" }} />

        <div aria-hidden="true" className="iji-forge-shutter pointer-events-none absolute inset-0 z-[5] origin-right scale-x-0"
          style={{ background: "linear-gradient(100deg,#9DA8B2 0%,#E5E8EC 41%,#BCC4CC 100%)" }} />
        <div aria-hidden="true" className="iji-forge-scan pointer-events-none absolute -left-1/3 -top-[18%] z-[6] h-[140%] w-[26%] -skew-x-[19deg] opacity-0"
          style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.73),transparent)" }} />

        {/* Serial number is part of the photographic frame, not a floating pill. */}
        <div className="absolute left-4 top-4 z-[7] flex items-center gap-2.5 sm:left-5 sm:top-5">
          <span className="grid h-9 w-9 place-items-center bg-[#931D13] text-[13px] font-extrabold text-white shadow-[0_5px_15px_rgba(147,29,19,.27)]">{service.number}</span>
          <span className="text-[9px] font-extrabold uppercase tracking-[.22em] text-[#34414D]">IJI / WORKS</span>
        </div>
        <span className="absolute right-4 top-5 z-[7] text-[9px] font-extrabold uppercase tracking-[.19em] text-[#61707D] sm:right-5">
          STEEL SERIES
        </span>

        <div aria-hidden="true" className="iji-forge-calibration pointer-events-none absolute bottom-0 left-0 z-[7] h-[4px] w-full origin-left bg-[#931D13]" />
      </div>

      {/* Forged-steel information plate with a distinctive diagonal chamfer. */}
      <div className="iji-forge-info relative shrink-0 overflow-hidden bg-[#252D36] px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rotate-45 border border-white/[.07]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-[54px] w-[54px] bg-[#931D13]"
          style={{ clipPath: "polygon(100% 0,100% 100%,0 0)" }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.12]"
          style={{ backgroundImage: "repeating-linear-gradient(95deg,transparent 0px,transparent 3px,rgba(255,255,255,.11) 4px,transparent 5px)" }} />
        <div className="iji-forge-caption relative z-10">
          <div data-forge-reveal className="mb-2 flex items-center gap-2.5">
            <span className="inline-block h-[2px] w-6 bg-[#D35A4D]" />
            <span className="text-[9px] font-bold uppercase tracking-[.19em] text-[#BFC7D0]">{service.tag}</span>
          </div>
          <h3 data-forge-reveal className="iji-atlas-card-title font-semibold leading-[1.07] tracking-[-.045em] text-white">{service.title}</h3>
          <p data-forge-reveal className="iji-atlas-card-description mt-2 max-w-[360px] leading-[1.55] text-[#C3CBD3]">{service.description}</p>
          <div data-forge-reveal className="mt-3 flex items-center justify-between gap-3 border-t border-white/[.13] pt-3">
            <span className="text-[9px] font-semibold uppercase tracking-[.16em] text-[#94A1AE]">FABRICATION / {service.number}</span>
            <a
              href="/contact"
              aria-label={`Enquire about ${service.title}`}
              className="iji-forge-cta group/link inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.13em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Enquire
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#E0A09A]/55 bg-[#931D13] transition-[transform,background-color] duration-300 group-hover/link:translate-x-1 group-hover/link:bg-[#BD2B20]">
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function motionIsReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const railRef = useRef(null);
  const ambientRef = useRef(null);
  const radarRef = useRef(null);
  const swiperRef = useRef(null);
  const progressRef = useRef(null);
  const [swiperReady, setSwiperReady] = useState(false);
  const [active, setActive] = useState(0);
  const [manuallyPaused, setManuallyPaused] = useState(false);

  // Honor the existing fixed, floating navbar's actual height.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const surface = document.querySelector(".iji-nav-surface");
    if (!section || !surface) return;
    const header = surface.closest("header");
    if (!header || getComputedStyle(header).position !== "fixed") return;
    const update = () => {
      const top = header.getBoundingClientRect().top;
      const inset = surface.offsetParent === header
        ? surface.offsetTop
        : Math.max(0, surface.getBoundingClientRect().top - top);
      section.style.setProperty("--iji-nav-bottom", `${Math.ceil(Math.max(0, top + inset + surface.offsetHeight))}px`);
    };
    update();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(surface);
    observer?.observe(header);
    window.addEventListener("resize", update);
    return () => { observer?.disconnect(); window.removeEventListener("resize", update); section.style.removeProperty("--iji-nav-bottom"); };
  }, []);

  // CINEMATIC ENTRY: copy rises like film titles; gallery is revealed through a
  // perspective pull-in. One native observer, no ScrollTrigger or GSAP scope.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const intro = introRef.current;
    const rail = railRef.current;
    if (!section || !intro || !rail || motionIsReduced() || typeof IntersectionObserver === "undefined") return;
    const lines = intro.querySelectorAll("[data-atlas-line]");
    const details = intro.querySelectorAll("[data-atlas-reveal]");
    const shutter = section.querySelector("[data-atlas-shutter]");
    const introTargets = Array.from(lines).concat(Array.from(details));

    gsap.set(lines, { yPercent: 115, autoAlpha: 0 });
    gsap.set(details, { y: 24, autoAlpha: 0 });
    gsap.set(rail, { x: 70, rotationY: -7, opacity: 0, filter: "blur(14px)", transformPerspective: 1200 });
    if (shutter) gsap.set(shutter, { scaleX: 1, opacity: 1, transformOrigin: "right center" });

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    tl.to(lines, { yPercent: 0, autoAlpha: 1, duration: 1.05, stagger: 0.13 }, 0)
      .to(details, { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.10 }, 0.33)
      .to(rail, { x: 0, rotationY: 0, opacity: 1, filter: "blur(0px)", duration: 1.4, ease: "power4.out" }, 0.26);
    if (shutter) tl.to(shutter, { scaleX: 0, duration: 1.25, ease: "power4.inOut" }, 0.35);

    let revealed = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !revealed) {
        revealed = true;
        tl.play();
        observer.disconnect();
      }
    }, { threshold: 0.09, rootMargin: "0px 0px -5% 0px" });
    observer.observe(section);
    return () => {
      observer.disconnect();
      tl.kill();
      gsap.killTweensOf([...introTargets, rail, shutter].filter(Boolean));
      gsap.set([...introTargets, rail, shutter].filter(Boolean), { clearProps: "all" });
    };
  }, []);

  // Subtle engineering-dial movement, active only while the section is visible.
  useEffect(() => {
    const section = sectionRef.current;
    const ambient = ambientRef.current;
    const radar = radarRef.current;
    if (!section || motionIsReduced()) return;
    const t1 = ambient && gsap.to(ambient, { x: 24, y: -10, duration: 13, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true });
    const t2 = radar && gsap.to(radar, { rotation: 360, duration: 65, ease: "none", repeat: -1, paused: true, transformOrigin: "50% 50%" });
    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { t1?.play(); t2?.play(); }
        else { t1?.pause(); t2?.pause(); }
      }, { threshold: 0.01 });
      observer.observe(section);
    } else { t1?.play(); t2?.play(); }
    return () => { observer?.disconnect(); t1?.kill(); t2?.kill(); };
  }, []);

  // Keep a real Swiper; pause autoplay if this section is off-screen or user
  // activates the pause button. Swiper's native hover pause remains enabled.
  useEffect(() => {
    const swiper = swiperRef.current;
    const section = sectionRef.current;
    if (!swiperReady || !swiper || !section || swiper.destroyed) return;
    if (motionIsReduced() || manuallyPaused) {
      swiper.autoplay?.stop();
      if (progressRef.current) progressRef.current.style.transform = "scaleX(0)";
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      swiper.autoplay?.start();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (swiper.destroyed) return;
      if (entry.isIntersecting) swiper.autoplay?.start();
      else swiper.autoplay?.stop();
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [swiperReady, manuallyPaused]);

  // FILM REVEAL: active slide opens like a steel shutter. Image, label and
  // calibration rail arrive on staggered beats rather than all moving together.
  const animateSlide = (swiper) => {
    if (motionIsReduced() || !swiper?.slides?.length) return;
    const slide = swiper.slides[swiper.activeIndex];
    if (!slide) return;
    const photo = slide.querySelector(".iji-forge-photo");
    const plate = slide.querySelector(".iji-forge-info");
    const caption = slide.querySelector(".iji-forge-caption");
    const textPieces = slide.querySelectorAll("[data-forge-reveal]");
    const shutter = slide.querySelector(".iji-forge-shutter");
    const scan = slide.querySelector(".iji-forge-scan");
    const calibration = slide.querySelector(".iji-forge-calibration");
    const card = slide.querySelector(".iji-forge-card");
    const nodes = [photo, plate, caption, shutter, scan, calibration, card, ...textPieces].filter(Boolean);
    // Reset previous text if a user swipes again before the reveal ends.
    swiper.slides.forEach((otherSlide) => {
      if (otherSlide === slide) return;
      const otherPieces = otherSlide.querySelectorAll("[data-forge-reveal]");
      gsap.killTweensOf(otherPieces);
      gsap.set(otherPieces, { clearProps: "opacity,visibility,transform" });
    });
    gsap.killTweensOf(nodes);
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (card) {
      tl.fromTo(card, { scale: 0.972 }, { scale: 1, duration: 1.0, ease: "power3.out" }, 0);
    }
    if (shutter) {
      tl.fromTo(shutter, { scaleX: 1, transformOrigin: "right center" },
        { scaleX: 0, duration: 0.94, ease: "power4.inOut" }, 0.03);
    }
    if (photo) {
      tl.fromTo(photo, { scale: 1.095, filter: "blur(7px) saturate(.8)" },
        { scale: 1, filter: "blur(0px) saturate(1)", duration: 1.25 }, 0.12);
    }
    if (plate) {
      tl.fromTo(plate, { backgroundColor: "#3A4652" },
        { backgroundColor: "#252D36", duration: 1.15 }, 0.17);
    }
    if (textPieces.length) {
      tl.fromTo(textPieces, { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.68, stagger: 0.10 }, 0.26);
    }
    if (calibration) {
      tl.fromTo(calibration, { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.95, ease: "power2.out" }, 0.14);
    }
    if (scan) {
      tl.fromTo(scan, { xPercent: -150, opacity: 0 },
        { xPercent: 510, opacity: 0.6, duration: 1.3, ease: "power2.inOut" }, 0.52)
        .to(scan, { opacity: 0, duration: 0.15 }, 1.65);
    }
  };

  // Clean up slide-local tweens when this section is removed by React Router.
  useEffect(() => {
    const section = sectionRef.current;
    return () => {
      section?.querySelectorAll(".iji-forge-photo,.iji-forge-info,.iji-forge-caption,.iji-forge-shutter,.iji-forge-scan,.iji-forge-calibration,.iji-forge-card,[data-forge-reveal]")
        .forEach((element) => gsap.killTweensOf(element));
    };
  }, []);

  const prev = () => swiperRef.current?.slidePrev();
  const next = () => swiperRef.current?.slideNext();
  const currentService = services[active] || services[0];

  return (
    <section id="expertise" ref={sectionRef} aria-labelledby="iji-atlas-heading"
      className="iji-atlas relative isolate w-full overflow-hidden bg-[#EFF1F3] text-[#28313B]">
      <style>{`
        .iji-atlas [data-atlas-shutter] { opacity: 0; }
        .iji-atlas { --iji-nav-bottom: 108px; min-height: 680px; height: 100vh; height: 100dvh;
          padding-top: calc(var(--iji-nav-bottom) + clamp(8px,1.8dvh,20px)); padding-bottom: clamp(12px,2.3dvh,26px); }
        .iji-atlas-inner,.iji-atlas-layout { height: 100%; min-height: 0; }
        .iji-atlas-layout { display:grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0,1fr);
          gap: clamp(14px,2.5dvh,27px); }
        .iji-atlas-rail { display:flex; flex-direction:column; min-height:0; height:100%; perspective:1250px; }
        .iji-atlas-swiper { width:100%; min-height:0; flex:1 1 0%; }
        .iji-atlas-swiper .swiper-wrapper,.iji-atlas-swiper .swiper-slide { height:100%; min-height:0; }
        .iji-forge-card { transform-style: preserve-3d; backface-visibility: hidden; }
        .iji-atlas-swiper .swiper-slide { perspective:1400px; }
        .iji-forge-info { min-height: clamp(146px,22dvh,210px); }
        .iji-atlas-card-title { font-size:clamp(20px,min(2.4vw,3.6dvh),32px); }
        .iji-atlas-card-description { font-size:clamp(11px,1.67dvh,13px); }
        .iji-forge-hoverlight { transition: opacity .55s ease; mix-blend-mode:screen; }
        .iji-forge-card:hover .iji-forge-hoverlight { opacity:.40; }
        .iji-forge-card:hover { box-shadow:0 32px 92px rgba(31,39,49,.32); }
        .iji-atlas-swiper .swiper-slide:not(.swiper-slide-active) .iji-forge-photo { filter:saturate(.75) contrast(.98); }
        .iji-atlas-swiper .swiper-slide:not(.swiper-slide-active) .iji-forge-card { opacity:.87; }
        .iji-atlas-swiper .swiper-slide-active .iji-forge-card { opacity:1; }
        .iji-atlas-heading { font-size:clamp(36px,min(6.5vw,7.9dvh),88px); line-height:1.02; }
        .iji-atlas-description { font-size:clamp(12px,1.85dvh,15px); line-height:1.7; }
        .iji-atlas-rail-controls { padding-top:clamp(8px,1.4dvh,15px); }
        @media (min-width:1024px) {
          .iji-atlas-layout { grid-template-columns:minmax(0,.9fr) minmax(0,1.55fr); grid-template-rows:minmax(0,1fr); gap:clamp(22px,3.5vw,66px); align-items:center; }
          .iji-atlas-heading { font-size:clamp(48px,min(5.4vw,9.5dvh),92px); }
        }
        @media (max-width:1023px) {
          .iji-atlas { min-height:760px; }
          .iji-atlas-heading { font-size:clamp(34px,5.4dvh,54px); }
          .iji-atlas-description { max-width:700px; }
        }
        @media (max-width:639px) {
          .iji-atlas { min-height:760px; height:auto; padding-top:calc(var(--iji-nav-bottom) + 24px); padding-bottom:30px; }
          .iji-atlas-layout { height:auto; grid-template-rows:auto auto; }
          .iji-atlas-rail { height:520px; }
          .iji-atlas-heading { font-size:clamp(35px,10vw,53px); }
          .iji-atlas-description { font-size:12px; }
          .iji-atlas-card-title { font-size:22px; }
          .iji-atlas-card-description { font-size:12px; }
          .iji-forge-info { min-height: 166px; padding: 15px 16px 16px; }
          .iji-forge-image { min-height: 300px; }
          .iji-forge-card { transform-style:flat; }
        }
        @media (max-height:690px) and (min-width:1024px) { .iji-atlas-description { display:none; } }
        @media (prefers-reduced-motion:reduce) {
          .iji-atlas * { scroll-behavior:auto !important; animation:none !important; }
          .iji-forge-card,.iji-forge-hoverlight,.iji-forge-photo { transition:none !important; }
        }
      `}</style>

      {/* Architectural drafting surface + slow kinetic engineering sculpture. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 83% 37%,rgba(255,255,255,.95),transparent 56%),linear-gradient(115deg,#F6F7F8 0%,#E7EAED 54%,#D3D8DD 100%)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-65"
        style={{ backgroundImage: "linear-gradient(rgba(87,98,109,.065) 1px,transparent 1px),linear-gradient(90deg,rgba(87,98,109,.065) 1px,transparent 1px)", backgroundSize: "76px 76px", maskImage: "linear-gradient(90deg,transparent,black 40%,black)", WebkitMaskImage: "linear-gradient(90deg,transparent,black 40%,black)" }} />
      <div ref={ambientRef} aria-hidden="true" className="pointer-events-none absolute -right-[19%] -top-[10%] h-[105%] w-[59%]"
        style={{ background: "linear-gradient(122deg,transparent 0%,rgba(255,255,255,.72) 26%,rgba(118,130,141,.20) 43%,rgba(255,255,255,.35) 65%,transparent 85%)", clipPath: "polygon(15% 0,100% 0,80% 100%,0 100%)" }} />
      <div ref={radarRef} aria-hidden="true" className="pointer-events-none absolute -left-[220px] bottom-[-240px] h-[550px] w-[550px] rounded-full border border-[#931D13]/15">
        <div className="absolute inset-[75px] rounded-full border border-[#697684]/15" />
        <div className="absolute inset-[150px] rounded-full border border-[#931D13]/10" />
        <span className="absolute left-1/2 top-0 h-[8px] w-[8px] rounded-full bg-[#931D13]/70" />
        <span className="absolute right-0 top-1/2 h-[5px] w-[5px] rounded-full bg-[#697684]/80" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute left-[43%] top-0 h-full w-px bg-[#768390]/10" />

      <div className="iji-atlas-inner relative z-10 mx-auto max-w-[1510px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="iji-atlas-layout">
          <div ref={introRef} className="relative flex min-w-0 flex-col justify-center lg:pb-8">
            <div data-atlas-reveal className="mb-4 flex items-center gap-3 sm:mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD0D6] bg-white/75 px-3 py-2 text-[9px] font-bold uppercase tracking-[.21em] text-[#931D13] sm:text-[10px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#931D13] motion-reduce:animate-none" /> OUR EXPERTISE
              </span>
              <span className="text-[10px] font-bold tracking-[.18em] text-[#8A949E]">IJI / 04</span>
            </div>
            <h2 id="iji-atlas-heading" className="iji-atlas-heading font-semibold tracking-[-.075em]">
              <span className="block overflow-hidden pb-1"><span data-atlas-line className="block whitespace-nowrap">Built in <span className="text-[#931D13]">steel.</span></span></span>
              <span className="block overflow-hidden pb-1"><span data-atlas-line className="block whitespace-nowrap text-[#687481]">Made for you.</span></span>
            </h2>
            <p data-atlas-reveal className="iji-atlas-description mt-5 max-w-[375px] text-[#66717D] sm:mt-6">
              From entrance gates to structural steelwork, explore what Infant Jesus Industries creates.
            </p>
            <div data-atlas-reveal className="mt-6 flex items-center gap-3 sm:mt-9">
              <button type="button" onClick={prev} aria-label="Previous service"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#B6BEC6] bg-white text-[#931D13] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#931D13] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13] sm:h-12 sm:w-12"><Arrow left /></button>
              <button type="button" onClick={next} aria-label="Next service"
                className="grid h-11 w-11 place-items-center rounded-full bg-[#931D13] text-white shadow-[0_8px_26px_rgba(147,29,19,.24)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#B82619] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13] sm:h-12 sm:w-12"><Arrow /></button>
              <span aria-live="polite" className="ml-2 text-sm font-bold tabular-nums tracking-[.06em] text-[#931D13]">
                {String(active + 1).padStart(2, "0")} <span className="mx-1 text-[#B1BAC3]">/</span><span className="text-[#87919C]">04</span>
              </span>
            </div>
            <div data-atlas-reveal className="mt-6 max-w-[365px] border-t border-[#C5CBD1] pt-4 sm:mt-9">
              <p className="text-[9px] font-bold uppercase tracking-[.21em] text-[#9AA2AA]">NOW EXPLORING</p>
              <div className="mt-1 flex items-center gap-2 text-[13px] font-semibold text-[#35414D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#931D13]" /> {currentService.title}
              </div>
            </div>
          </div>

          <div ref={railRef} className="iji-atlas-rail relative min-w-0">
            {/* Horizontal shutter reveals the right-side stage during entrance. */}
            <div data-atlas-shutter aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-l from-[#F6F7F8] via-[#CBD0D5] to-[#9CA7B2]" />
            <div className="mb-2 flex shrink-0 items-center justify-between px-1 text-[9px] font-extrabold uppercase tracking-[.20em] text-[#75808C] sm:mb-3">
              <span>THE FABRICATION COLLECTION</span>
              <span className="text-[#931D13]">01 — 04</span>
            </div>
            <Swiper modules={[Autoplay, Keyboard, A11y]} className="iji-atlas-swiper !overflow-hidden"
              loop speed={950} grabCursor watchSlidesProgress
              slidesPerView={1.04} spaceBetween={14}
              breakpoints={{ 640: { slidesPerView: 1.18, spaceBetween: 18 }, 900: { slidesPerView: 1.28, spaceBetween: 20 }, 1200: { slidesPerView: 1.44, spaceBetween: 22 } }}
              autoplay={{ delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true }}
              keyboard={{ enabled: true, onlyInViewport: true }} a11y={{ enabled: true }}
              onSwiper={(swiper) => { swiperRef.current = swiper; setSwiperReady(true); }}
              onRealIndexChange={(swiper) => setActive(swiper.realIndex)}
              onSlideChangeTransitionStart={animateSlide}
              onAutoplayTimeLeft={(_swiper, _time, progress) => {
                if (progressRef.current && !manuallyPaused) progressRef.current.style.transform = `scaleX(${1 - progress})`;
              }}>
              {services.map((service) => (
                <SwiperSlide key={service.id} className="!h-full !py-1">
                  <ServiceCard service={service} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="iji-atlas-rail-controls flex shrink-0 items-center gap-3">
              <span className="text-[9px] font-bold uppercase tracking-[.17em] text-[#89929D]">AUTO SHOWCASE</span>
              <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#CAD0D5]">
                <span ref={progressRef} className="absolute inset-0 origin-left bg-[#931D13]" style={{ transform: "scaleX(0)" }} />
              </div>
              <button type="button" onClick={() => setManuallyPaused((p) => !p)} aria-label={manuallyPaused ? "Resume automatic sliding" : "Pause automatic sliding"} aria-pressed={manuallyPaused}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#BFC6CE] bg-white text-[#931D13] transition-colors hover:bg-[#E3E6EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13]">
                {manuallyPaused ? (
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="m4 2 10 6-10 6z" /></svg>
                ) : (
                  <svg width="13" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3" height="12" rx="1"/><rect x="10" y="2" width="3" height="12" rx="1"/></svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
