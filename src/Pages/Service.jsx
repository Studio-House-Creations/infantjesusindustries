import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard } from "swiper/modules";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  Image as ImageIcon,
  Hammer,
  ShieldCheck,
  MessageCircle,
  PhoneCall,
  Ruler,
} from "lucide-react";
import "swiper/css";
import s1 from "../assets/s1.webp";
import s2 from "../assets/s2.webp";
import s3 from "../assets/s3.webp";
import s4 from "../assets/s4.webp";

// Infant Jesus Industries — cinematic metallic Services page.
// Replace illustrative remote sample images with approved client photos.
// Both portrait and landscape images remain uncropped (object-contain).
const PHONE = "919514362694";

const SERVICES = [
  {
    id: "gates",
    index: "01",
    title: "Modern Grill Gates",
    label: "ENTRANCES & GRILLS",
    summary:
      "Custom grill gates for entrances, with design options that balance security and appearance.",
    image: s1,
    imageAlt: "Illustration of a modern grill gate",
    examples: ["Entrance gates", "Grill patterns", "Custom dimensions"],
    ask: "Share the opening size, preferred gate style, and a reference image if available.",
  },
  {
    id: "truss",
    index: "02",
    title: "Steel Truss Works",
    label: "STRUCTURAL STEEL",
    summary:
      "Steel truss fabrication planned around the dimensions and requirements of each structure.",
    image: s2,
    imageAlt: "Illustration of a steel truss structure",
    examples: ["Roof structures", "Truss frameworks", "Site dimensions"],
    ask: "Share the intended application, approximate span, and any drawings you already have.",
  },
  {
    id: "stainless",
    index: "03",
    title: "Stainless Steel Works",
    label: "STAINLESS STEEL",
    summary:
      "Stainless steel fabrication with clean lines, tailored measurements, and considered finishing.",
    image: s3,
    imageAlt: "Illustration of stainless steel railing work",
    examples: ["Stainless fabrication", "Design detailing", "Finish preferences"],
    ask: "Share the type of steelwork, dimensions, and your preferred look or finish.",
  },
  {
    id: "shutters",
    index: "04",
    title: "Rolling Shutters",
    label: "SECURITY & ACCESS",
    summary:
      "Rolling shutter fabrication for suitable shopfront, commercial, and industrial openings.",
    image: s4,
    imageAlt: "Illustration of a rolling shutter",
    examples: ["Shopfront openings", "Shutter dimensions", "Access requirements"],
    ask: "Share the approximate opening width and height, location, and any preferences.",
  },
];

function getWhatsAppHref(serviceName, note = "") {
  const message = [
    "Hello Infant Jesus Industries,",
    `I would like to enquire about ${serviceName}.`,
    note.trim() ? `My requirement: ${note.trim()}` : "Please contact me with details.",
  ].join("\n");
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

/**
 * About/Contact-style arrow transition: ↗ normally, → when its own link/card
 * is hovered or keyboard-focused. The SVGs intentionally have no Lucide class,
 * so legacy global arrow-hover.css does not alter their direction.
 */
function ServiceHoverArrow({ size = 17 }) {
  const attributes = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    focusable: "false",
    "aria-hidden": "true",
  };

  return (
    <span
      aria-hidden="true"
      className="iji-services-action-arrow"
      style={{ "--iji-services-arrow-size": `${size}px` }}
    >
      <svg {...attributes} className="iji-services-action-arrow-diagonal">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
      <svg {...attributes} className="iji-services-action-arrow-straight">
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </svg>
    </span>
  );
}

// Photographs stay uncropped. A softened duplicate fills unused frame space,
// so mixed portrait/landscape sources look intentional instead of letterboxed.
function ServiceImage({ service, className = "", compact = false }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [service.image]);

  return (
    <div className={`relative isolate flex h-full w-full items-center justify-center overflow-hidden bg-[#D9DEE4] ${className}`}>
      {!failed ? (
        <>
          <img
            src={service.image}
            alt=""
            aria-hidden="true"
            draggable={false}
            onError={() => setFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-[24px] saturate-[.65]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(244,247,250,.38),rgba(41,51,61,.12))]"
          />
          <img
            key={service.image}
            src={service.image}
            alt={service.imageAlt}
            loading={compact ? "eager" : "lazy"}
            draggable={false}
            onError={() => setFailed(true)}
            className={`iji-service-actual-image relative z-10 h-full w-full select-none object-contain ${compact ? "p-[6px] sm:p-[8px]" : "p-4 sm:p-6"}`}
          />
        </>
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(140deg,#DFE3E8,#F3F5F7)] px-5 text-center">
          <span className="text-[clamp(42px,7vw,88px)] font-black leading-none tracking-tighter text-[#931D13]/15">{service.index}</span>
          <span className="text-[12px] font-bold tracking-[.13em] text-[#29333D]">{service.title}</span>
        </div>
      )}
      {!compact && (
        <span aria-hidden="true" className="pointer-events-none absolute right-5 top-3 z-20 text-[70px] font-black text-[#29333D]/[.07]">
          {service.index}
        </span>
      )}
    </div>
  );
}

export default function ServicesPage() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const heroVisualRef = useRef(null);
  const primaryRef = useRef(null);
  const secondaryRef = useRef(null);
  const lightRef = useRef(null);
  const swiperRef = useRef(null);
  const [active, setActive] = useState(0);
  const galleryProgressRef = useRef(null);

  // Cinematic entrance: steelwork photography crosses into frame from two
  // directions, then settles into a slow floating motion while in view.
  // Uses actual refs, not a GSAP context or ScrollTrigger.
  useLayoutEffect(() => {
    const root = heroRef.current;
    const primary = primaryRef.current;
    const secondary = secondaryRef.current;
    const visual = heroVisualRef.current;
    if (!root || !primary || !secondary || !visual) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const titleLines = root.querySelectorAll("[data-cinema-line]");
    const kicker = root.querySelector("[data-cinema-kicker]");
    const body = root.querySelector("[data-cinema-copy]");
    const actions = root.querySelector("[data-cinema-actions]");
    const reel = root.querySelector("[data-cinema-reel]");
    let started = false;
    let visible = false;

    // Create ambient tweens now, but only play when hero is visible.
    const floatPrimary = gsap.to(primary, {
      y: -9, rotation: -0.25, duration: 5.9, repeat: -1, yoyo: true,
      ease: "sine.inOut", paused: true,
    });
    const floatSecondary = gsap.to(secondary, {
      y: 9, rotation: 0.4, duration: 5.3, repeat: -1, yoyo: true,
      ease: "sine.inOut", paused: true,
    });
    const beam = reel ? gsap.fromTo(reel,
      { xPercent: -180 },
      { xPercent: 380, duration: 9, repeat: -1, ease: "none", paused: true }
    ) : null;

    let entrance;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        floatPrimary.pause();
        floatSecondary.pause();
        beam?.pause();
        return;
      }
      if (started) {
        if (!entrance?.isActive()) {
          floatPrimary.resume();
          floatSecondary.resume();
          beam?.resume();
        }
        return;
      }
      started = true;
      entrance = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          if (visible) {
            floatPrimary.play();
            floatSecondary.play();
            beam?.play();
          }
        },
      });
      entrance
        .fromTo(kicker, { y: 19, opacity: 0 }, { y: 0, opacity: 1, duration: .58 }, 0)
        .fromTo(titleLines,
          { yPercent: 110, opacity: 0, filter: "blur(10px)" },
          { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 1.18, stagger: .14, ease: "power4.out" }, .15)
        .fromTo([body, actions],
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: .72, stagger: .14 }, .62)
        .fromTo(primary,
          { x: -85, y: 35, rotateY: -11, opacity: 0, scale: .91, filter: "blur(12px)" },
          { x: 0, y: 0, rotateY: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.35, ease: "power4.out" }, .15)
        .fromTo(secondary,
          { x: 88, y: 90, rotateY: 13, opacity: 0, scale: .84, filter: "blur(11px)" },
          { x: 0, y: 0, rotateY: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.28, ease: "power4.out" }, .49);
    }, { threshold: .08 });

    observer.observe(root);
    return () => {
      observer.disconnect();
      entrance?.kill();
      floatPrimary.kill();
      floatSecondary.kill();
      beam?.kill();
      gsap.killTweensOf([primary, secondary, kicker, body, actions, ...titleLines]);
      gsap.set([primary, secondary, kicker, body, actions, ...titleLines].filter(Boolean), {
        clearProps: "transform,opacity,visibility,filter",
      });
    };
  }, []);

  // Spotlight reacts to pointer movement without moving the photo positions.
  useEffect(() => {
    const host = heroVisualRef.current;
    const light = lightRef.current;
    if (!host || !light) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const xTo = gsap.quickTo(light, "x", { duration: .95, ease: "power3.out" });
    const yTo = gsap.quickTo(light, "y", { duration: .95, ease: "power3.out" });
    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      xTo(event.clientX - r.left - r.width / 2);
      yTo(event.clientY - r.top - r.height / 2);
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      host.removeEventListener("pointermove", onMove);
      gsap.killTweensOf(light);
    };
  }, []);

  // Each downstream section reveals as it enters the screen. Keeping this
  // separate from the hero prevents collisions between the two sequences.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(root.querySelectorAll("[data-service-reveal]"));
    if (!items.length) return;
    const tweens = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        tweens.push(gsap.fromTo(target,
          { y: 39, opacity: 0, filter: "blur(7px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: .93,
            ease: "power3.out", overwrite: "auto", clearProps: "transform,filter" }
        ));
      });
    }, { threshold: .09, rootMargin: "0px 0px -30px 0px" });
    items.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      tweens.forEach((tween) => tween.kill());
      gsap.set(items, { clearProps: "opacity,visibility,transform,filter" });
    };
  }, []);

  // Film-cut transition within the real Swiper slide. Never animate Swiper's wrapper
  // transform itself, so drag, touch, keyboard and loop behavior stay intact.
  useLayoutEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const raf = window.requestAnimationFrame(() => {
      const current = rootRef.current?.querySelector(".iji-studio-swiper .swiper-slide-active");
      if (!current) return;
      const image = current.querySelector(".iji-service-actual-image");
      const curtain = current.querySelector("[data-film-curtain]");
      const copy = current.querySelectorAll("[data-film-copy]");
      if (image) gsap.fromTo(image,
        { scale: 1.075, filter: "blur(9px)", autoAlpha: 0.72 },
        { scale: 1, filter: "blur(0px)", autoAlpha: 1, duration: 1.24, ease: "power3.out", overwrite: true }
      );
      if (curtain) gsap.fromTo(curtain,
        { scaleX: 1 },
        { scaleX: 0, duration: 1.05, ease: "power4.inOut", transformOrigin: "right center", overwrite: true }
      );
      if (copy.length) gsap.fromTo(copy,
        { autoAlpha: 0, y: 30, filter: "blur(6px)" },
        { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.84, stagger: 0.1, delay: 0.18, ease: "power3.out", overwrite: true }
      );
    });
    return () => {
      window.cancelAnimationFrame(raf);
      const current = rootRef.current?.querySelector(".iji-studio-swiper .swiper-slide-active");
      if (!current) return;
      const nodes = current.querySelectorAll(".iji-service-actual-image, [data-film-curtain], [data-film-copy]");
      gsap.killTweensOf(nodes);
      gsap.set(nodes, { clearProps: "opacity,visibility,filter,transform" });
    };
  }, [active]);

  // Decorative ring motion only while the studio is visible; not scroll-linked.
  useLayoutEffect(() => {
    const studio = rootRef.current?.querySelector(".iji-studio");
    const ring = studio?.querySelector("[data-studio-dial]");
    if (!studio || !ring || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(ring, { rotation: 20, duration: 26, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true });
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? tween.play() : tween.pause(), { threshold: 0.05 });
    observer.observe(studio);
    return () => { observer.disconnect(); tween.kill(); };
  }, []);

  const slideTo = (index) => {
    const swiper = swiperRef.current;
    if (swiper && !swiper.destroyed) swiper.slideToLoop(index);
    else setActive(index);
  };


  return (
    <div ref={rootRef} id="expertise" className="w-full overflow-hidden bg-white font-sans text-[#29333D]">
      <style>{`
        .iji-studio-swiper .swiper-slide { height: auto; }
        .iji-studio-swiper .iji-service-actual-image { will-change: transform, filter; }
        .iji-studio button, .iji-studio a { -webkit-tap-highlight-color: transparent; }
        /* Shared arrow style, scoped to this Services page. No extra stylesheet. */
        .iji-services-action-arrow {
          position:relative; display:inline-grid; place-items:center; flex:none;
          width:var(--iji-services-arrow-size,17px);
          height:var(--iji-services-arrow-size,17px);
          pointer-events:none;
        }
        .iji-services-action-arrow svg {
          position:absolute; inset:0; width:100%; height:100%;
          pointer-events:none;
          transition:opacity .28s ease,transform .38s cubic-bezier(.22,1,.36,1);
        }
        .iji-services-action-arrow-diagonal { opacity:1; transform:translate(0,0) scale(1); }
        .iji-services-action-arrow-straight { opacity:0; transform:translate(-7px,0) scale(.82); }
        .iji-services-action-trigger:hover .iji-services-action-arrow-diagonal,
        .iji-services-action-trigger:focus-visible .iji-services-action-arrow-diagonal {
          opacity:0; transform:translate(6px,-6px) scale(.82);
        }
        .iji-services-action-trigger:hover .iji-services-action-arrow-straight,
        .iji-services-action-trigger:focus-visible .iji-services-action-arrow-straight {
          opacity:1; transform:translate(0,0) scale(1);
        }
        @media (prefers-reduced-motion: reduce) {
          .iji-studio-swiper .iji-service-actual-image,
          .iji-studio [data-film-curtain] { transition: none !important; animation: none !important; }
          .iji-services-action-arrow svg { transition:none !important; }
        }
      `}</style>
      {/* ================= HERO — CINEMATIC TWO-PHOTO COMPOSITION ================= */}
      <section
        ref={heroRef}
        id="services-top"
        className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#F2F4F6] px-0 pb-12 pt-[145px] sm:pb-16 lg:pt-[158px]"
      >
        {/* Titanium steel texture and technical drafting marks. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 67% 37%,rgba(255,255,255,.98),transparent 58%),linear-gradient(135deg,#E4E8EC,#F8F9FA 48%,#E9EDF1 100%)" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.28]"
          style={{ backgroundImage: "linear-gradient(rgba(99,111,123,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(99,111,123,.12) 1px,transparent 1px)", backgroundSize: "74px 74px", maskImage: "linear-gradient(90deg,transparent,black 38%,black 94%)" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-[8%] h-[660px] w-[660px] rounded-full border border-[#931D13]/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-[18%] h-[480px] w-[480px] rounded-full border border-[#687481]/20" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-40 w-[48%]"
          style={{ background: "linear-gradient(18deg,rgba(104,116,129,.08),transparent 72%)", clipPath: "polygon(0 22%,100% 100%,0 100%)" }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1520px] items-center gap-8 px-5 sm:gap-10 sm:px-10 lg:grid-cols-[.93fr_1.07fr] lg:gap-10 lg:px-14 xl:gap-14 xl:px-16">
          {/* Editorial headline / company positioning. */}
          <div className="relative min-w-0 max-w-[650px] lg:pb-4">
            <div data-cinema-kicker className="mb-7 inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[.26em] text-[#931D13] sm:text-[11px]">
              <span className="h-px w-10 bg-[#931D13]" /> WHAT WE FABRICATE
              <span className="ml-2 rounded-full border border-[#CBD2D9] bg-white/70 px-2.5 py-1 text-[9px] font-bold tracking-[.12em] text-[#687481]">TRICHY</span>
            </div>
            <h1 className="max-w-full font-extrabold leading-[.99] tracking-[-.075em] text-[#29333D] text-[clamp(3rem,7.6vw,6.8rem)] lg:text-[clamp(3.35rem,5.3vw,6.6rem)]">
              <span className="block overflow-hidden pb-[.07em]"><span data-cinema-line className="block">Built in <span className="text-[#931D13]">steel.</span></span></span>
              <span className="block overflow-hidden pb-[.1em]"><span data-cinema-line className="block">Made for <span className="text-[#931D13]">you.</span></span></span>
            </h1>
            <p data-cinema-copy className="mt-6 max-w-[490px] text-[14px] leading-[1.85] text-[#66727F] sm:mt-8 sm:text-[16px]">
              From modern grill gates to large steel truss structures, explore the fabrication services offered by Infant Jesus Industries in Trichy.
            </p>
            <div data-cinema-actions className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-5">
              <a href="#services-catalog" className="group inline-flex items-center gap-3 rounded-full bg-[#931D13] px-6 py-4 text-[11px] font-bold tracking-[.09em] text-white shadow-[0_14px_28px_rgba(147,29,19,.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#73160F] hover:shadow-[0_20px_36px_rgba(147,29,19,.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13]">
                EXPLORE SERVICES <ArrowDown size={17} className="transition-transform duration-300 group-hover:translate-y-1" />
              </a>
              <span className="text-[10px] font-bold uppercase tracking-[.17em] text-[#687481]">04 CORE SPECIALIZATIONS</span>
            </div>
          </div>

          {/*
            FIXED OVERLAP GEOMETRY:
            Primary frame occupies x=2..80%, y=5..83%.
            Secondary frame occupies x=48..100%, y=46..100%.
            This creates a true ~32% width and ~37% height overlap,
            with the secondary above the primary via explicit z-index.
            Both photos remain fully visible via object-contain.
          */}
          <div
            ref={heroVisualRef}
            className="relative isolate h-[390px] min-w-0 w-full [perspective:1450px] sm:h-[500px] lg:h-[clamp(400px,56svh,590px)]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-[9%_5%_6%_13%] rounded-[38px] bg-[linear-gradient(135deg,#C7CFD7,#E8ECF0_55%,#D1D8DF)] shadow-[inset_0_2px_6px_rgba(255,255,255,.85)]" />
            <div aria-hidden="true" className="pointer-events-none absolute right-[2%] top-[12%] h-[66%] w-[29%] rounded-[30px] bg-[#931D13]" />
            <div aria-hidden="true" className="pointer-events-none absolute left-[10%] top-[5%] h-[1px] w-[72%] bg-[#687481]/35" />
            <div aria-hidden="true" className="pointer-events-none absolute left-[10%] top-[5%] h-2 w-2 -translate-y-1/2 rounded-full bg-[#931D13]" />
            <div ref={lightRef} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
              style={{ background: "radial-gradient(circle,rgba(255,255,255,.94),rgba(147,29,19,.10) 45%,transparent 74%)" }}
            />
            <div ref={primaryRef} className="absolute left-[2%] top-[5%] z-10 h-[78%] w-[78%] overflow-hidden rounded-[23px] border-[5px] border-white bg-[#E3E7EC] shadow-[0_35px_85px_rgba(30,38,47,.23)] [backface-visibility:hidden] sm:rounded-[31px] sm:border-[8px]">
              <ServiceImage service={SERVICES[0]} compact />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#1D2730]/65 to-transparent" />
              <span className="absolute bottom-3 left-4 z-30 text-[10px] font-extrabold uppercase tracking-[.17em] text-white drop-shadow-md sm:bottom-5 sm:left-6">01 / MODERN GRILL GATES</span>
            </div>
            {/* The truss photograph is a real overlay, ABOVE the gate card. */}
            <div ref={secondaryRef} className="absolute bottom-0 right-0 z-30 h-[54%] w-[52%] overflow-hidden rounded-[20px] border-[5px] border-white bg-[#E3E7EC] shadow-[0_30px_75px_rgba(20,28,38,.30),0_0_0_1px_rgba(104,116,129,.14)] [backface-visibility:hidden] sm:rounded-[27px] sm:border-[8px]">
              <ServiceImage service={SERVICES[1]} compact />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#1D2730]/70 to-transparent" />
              <span className="absolute bottom-3 left-3 z-30 text-[9px] font-extrabold uppercase tracking-[.13em] text-white drop-shadow-md sm:bottom-4 sm:left-5 sm:text-[10px]">02 / TRUSS WORKS</span>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-[13%] z-0 h-20 w-[75%] rounded-[50%] bg-[#29333D]/15 blur-3xl" />
            <div data-cinema-reel aria-hidden="true" className="pointer-events-none absolute -left-[25%] top-[2%] z-[35] h-[100%] w-[20%] -skew-x-[19deg] opacity-35"
              style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.80),transparent)" }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute -right-2 top-[1%] z-40 hidden rounded-full border border-[#CBD2D9] bg-white/90 px-4 py-2 text-[9px] font-black tracking-[.16em] text-[#687481] shadow-sm sm:block">STEEL / 01—04</div>
          </div>
        </div>
      </section>

      {/* ================= FABRICATION STUDIO — CINEMATIC SERVICE SHOWCASE ================= */}
      <section id="services-catalog" className="iji-studio relative isolate scroll-mt-28 overflow-hidden bg-[#E9EDF1] px-4 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-[.27]" aria-hidden="true"
          style={{ backgroundImage: "linear-gradient(90deg,rgba(89,103,118,.14) 1px,transparent 1px),linear-gradient(rgba(89,103,118,.12) 1px,transparent 1px)", backgroundSize: "85px 85px" }} />
        <div data-studio-dial aria-hidden="true" className="pointer-events-none absolute -right-64 -top-36 h-[720px] w-[720px] rounded-full border border-[#931D13]/10">
          <div className="absolute inset-16 rounded-full border border-[#687481]/15" />
          <div className="absolute inset-40 rounded-full border border-[#931D13]/10" />
        </div>
        <div className="relative mx-auto max-w-[1480px]">
          <div data-service-reveal className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-7 lg:mb-8">
            <div>
              <p className="mb-3 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.27em] text-[#931D13] sm:text-[11px]">
                <span className="h-px w-9 bg-[#931D13]" /> THE FABRICATION STUDIO / 01
              </p>
              <h2 className="max-w-[850px] text-[clamp(2.3rem,4.8vw,5rem)] font-black leading-[.99] tracking-[-.073em] text-[#27323D]">
                The craft, <span className="font-semibold italic text-[#931D13]">up close.</span>
              </h2>
              <p className="mt-3 max-w-[520px] text-[14px] leading-7 text-[#677483] sm:text-[15px]">Choose a material discipline and explore the work, the details, and the possibilities.</p>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous service"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#B6BEC7] bg-white/80 text-[#27323D] transition-all duration-300 hover:-translate-y-1 hover:border-[#931D13] hover:text-[#931D13] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13] sm:h-12 sm:w-12"><ArrowLeft size={20}/></button>
              <button type="button" onClick={() => swiperRef.current?.slideNext()} aria-label="Next service"
                className="grid h-10 w-10 place-items-center rounded-full bg-[#931D13] text-white shadow-[0_12px_27px_rgba(147,29,19,.20)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#B82619] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13] sm:h-12 sm:w-12"><ArrowRight size={20}/></button>
            </div>
          </div>

          {/* One immersive theater, not the previous three-column directory. */}
          <div data-service-reveal className="relative overflow-hidden rounded-[25px] border border-[#CBD2D9] bg-[#26313B] shadow-[0_36px_100px_rgba(38,48,59,.20)] sm:rounded-[34px]">
            <Swiper
              modules={[Autoplay, Keyboard]}
              className="iji-studio-swiper"
              loop
              speed={950}
              slidesPerView={1}
              grabCursor
              keyboard={{ enabled: true, onlyInViewport: true }}
              autoplay={{ delay: 6200, disableOnInteraction: false, pauseOnMouseEnter: true }}
              onSwiper={(swiper) => { swiperRef.current = swiper; }}
              onRealIndexChange={(swiper) => setActive(swiper.realIndex)}
              onAutoplayTimeLeft={(_swiper, _timeLeft, progress) => {
                if (galleryProgressRef.current) galleryProgressRef.current.style.transform = `scaleX(${1 - progress})`;
              }}
            >
              {SERVICES.map((service) => (
                <SwiperSlide key={service.id}>
                  <div className="grid min-h-0 lg:min-h-[425px] lg:grid-cols-[1.13fr_.87fr] xl:min-h-[445px]">
                    {/* Full visual: main image is object-contain, never cropped. */}
                    <div className="relative h-[240px] overflow-hidden bg-[#CBD2D9] sm:h-[295px] lg:h-auto lg:min-h-0">
                      <ServiceImage service={service} compact />
                      <div data-film-curtain aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(105deg,#74808C,#DEE3E7_48%,#AAB4BF)]" />
                      <span aria-hidden="true" className="pointer-events-none absolute left-4 top-4 z-30 text-[10px] font-bold uppercase tracking-[.19em] text-[#26313B]/80 sm:left-9 sm:top-8">STEEL SERIES — {service.index}</span>
                      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-4 z-20 text-[clamp(5rem,13vw,11rem)] font-black leading-none tracking-[-.11em] text-white/20 sm:bottom-3 sm:right-10">{service.index}</span>
                      <div aria-hidden="true" className="pointer-events-none absolute inset-4 z-20 border border-white/25 sm:inset-6">
                        <span className="absolute -left-[5px] -top-[5px] h-[10px] w-[10px] border-l-2 border-t-2 border-[#931D13]" />
                        <span className="absolute -bottom-[5px] -right-[5px] h-[10px] w-[10px] border-b-2 border-r-2 border-[#931D13]" />
                      </div>
                    </div>
                    {/* Graphite information panel — built into the image theater. */}
                    <div className="relative flex min-w-0 flex-col justify-center overflow-hidden bg-[#27313B] p-5 text-white sm:p-7 lg:px-8 lg:py-6 xl:px-10">
                      <span aria-hidden="true" className="absolute -right-12 top-2 text-[190px] font-black leading-none tracking-tight text-white/[.028]">{service.index}</span>
                      <div data-film-copy className="relative mb-3 flex items-center gap-3 text-[10px] font-black uppercase tracking-[.23em] text-[#F1A09A]">
                        <span className="h-px w-8 bg-[#F1A09A]" /> {service.label}
                      </div>
                      <h3 data-film-copy className="relative max-w-[490px] text-[clamp(1.95rem,3.1vw,3.65rem)] font-bold leading-[1.02] tracking-[-.065em]">{service.title}</h3>
                      <p data-film-copy className="relative mt-3 max-w-[425px] text-[13px] leading-[1.6] text-[#C7CED6] sm:text-[15px]">{service.summary}</p>
                      <div data-film-copy className="relative mt-4 flex flex-wrap gap-2">
                        {service.examples.map((example) => (
                          <span key={example} className="rounded-full border border-white/20 bg-white/[.06] px-3 py-1.5 text-[10px] font-semibold text-[#E0E6EC] sm:text-[11px]">{example}</span>
                        ))}
                      </div>
                      <div data-film-copy className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                        <span className="text-[10px] font-semibold uppercase tracking-[.19em] text-[#9DA8B4]">FROM IDEA TO FABRICATION</span>
                        <a href={getWhatsAppHref(service.title)} target="_blank" rel="noopener noreferrer"
                          className="iji-services-action-trigger group inline-flex items-center gap-2.5 rounded-full bg-[#931D13] px-4 py-3 text-[10px] font-extrabold uppercase tracking-[.08em] text-white transition-all duration-300 hover:bg-[#B82619] hover:shadow-[0_10px_30px_rgba(147,29,19,.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                          DISCUSS THIS SERVICE <ServiceHoverArrow size={17} />
                        </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/10" aria-hidden="true">
              <span ref={galleryProgressRef} className="block h-full w-full origin-left bg-[#B82619]" style={{transform:'scaleX(0)'}} />
            </div>
          </div>

          {/* Four clickable service plates below the image, always visible. */}
          <div data-service-reveal className="mt-3 grid grid-cols-2 gap-2.5 lg:mt-4 lg:grid-cols-4 lg:gap-3" aria-label="Choose a fabrication specialization">
            {SERVICES.map((service, index) => {
              const selected = index === active;
              return (
                <button key={service.id} type="button" onClick={() => slideTo(index)} aria-current={selected ? "true" : undefined}
                  className={`iji-services-action-trigger group relative flex min-h-[72px] min-w-0 items-center gap-2 overflow-hidden rounded-[15px] border px-3 py-3 text-left transition-all duration-400 sm:min-h-[78px] sm:gap-3 sm:px-4 lg:min-h-[84px] lg:rounded-[17px] ${selected
                    ? "border-[#931D13] bg-[#931D13] text-white shadow-[0_14px_28px_rgba(147,29,19,.19)]"
                    : "border-[#CAD1D9] bg-white/85 text-[#29333D] hover:-translate-y-1 hover:border-[#931D13]/50 hover:bg-white"}`}>
                  <span aria-hidden="true" className={`text-[26px] font-black tracking-[-.08em] sm:text-[32px] ${selected ? "text-white/30" : "text-[#BBC4CC]"}`}>{service.index}</span>
                  <span className="relative z-10 min-w-0 flex-1 text-[12px] font-bold leading-[1.26] sm:text-[13px] lg:text-[14px]">{service.title}</span>
                  <span className={`hidden shrink-0 sm:inline-flex ${selected ? "text-white" : "text-[#931D13]"}`}><ServiceHoverArrow size={15} /></span>
                  {selected && <span aria-hidden="true" className="absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-white/65"/>}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SERVICE-FIRST ENQUIRY PREPARATION ================= */}
      <section className="relative overflow-hidden bg-[#EFF2F5] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1380px]">
          <div data-service-reveal className="max-w-[700px]">
            <div className="mb-3 text-[11px] font-black uppercase tracking-[.24em] text-[#931D13]">02 / BEFORE YOU ENQUIRE</div>
            <h2 className="text-[clamp(2.25rem,4.3vw,4.8rem)] font-bold leading-[1.12] tracking-[-.06em]">A few details help us<br/><span className="text-[#931D13]">understand your need.</span></h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
            {[
              { number: "01", title: "Choose a service", detail: "Tell us whether you're enquiring about gates, trusses, stainless steel, or shutters.", Icon: ClipboardList },
              { number: "02", title: "Share dimensions", detail: "Approximate measurements or a drawing can help clarify the requested work.", Icon: Ruler },
              { number: "03", title: "Send a reference", detail: "If you have a preferred style or existing photo, include it in your enquiry.", Icon: ImageIcon },
            ].map(({number, title, detail, Icon}) => (
              <article data-service-reveal key={number} className="group relative overflow-hidden rounded-[24px] border border-[#DDE3E9] bg-white p-7 shadow-[0_16px_46px_rgba(41,51,61,.07)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_23px_55px_rgba(124,12,8,.11)] lg:p-9">
                <span aria-hidden="true" className="absolute right-5 top-3 text-[84px] font-black tracking-tight text-[#931D13]/[.045]">{number}</span>
                <span className="relative mb-12 grid h-14 w-14 place-items-center rounded-2xl bg-[#931D13] text-white transition-transform duration-300 group-hover:rotate-[-7deg] group-hover:scale-110"><Icon size={24} strokeWidth={1.7}/></span>
                <h3 className="relative text-[22px] font-bold tracking-tight text-[#29333D]">{title}</h3>
                <p className="relative mt-3 max-w-[320px] text-[13px] leading-[1.9] text-[#66727F]">{detail}</p>
                <div aria-hidden="true" className="mt-8 h-[3px] w-10 bg-[#931D13] transition-all duration-500 group-hover:w-20"/>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NO FORM — DIRECT WORKSHOP CONTACT ================= */}
      <section id="service-enquiry" className="relative isolate overflow-hidden bg-[#222B35] px-5 py-20 text-white sm:px-10 lg:px-16 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -right-44 -top-60 h-[760px] w-[760px] rounded-full border border-[#AEBAC5]/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-28 h-[520px] w-[520px] rounded-full border border-[#931D13]/45" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.11]" style={{backgroundImage:'linear-gradient(rgba(255,255,255,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.18) 1px,transparent 1px)',backgroundSize:'92px 92px'}}/>
        <div className="relative mx-auto grid max-w-[1380px] gap-12 lg:grid-cols-[1fr_.93fr] lg:items-center lg:gap-20">
          <div data-service-reveal>
            <p className="mb-6 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.26em] text-[#ECA7A2]"><span className="h-px w-9 bg-[#ECA7A2]" /> 03 / THE NEXT STEP</p>
            <h2 className="max-w-[780px] text-[clamp(3.3rem,6.2vw,7.4rem)] font-black leading-[.98] tracking-[-.075em]">Your vision.<br/><span className="text-[#F0A19A]">Our steel.</span></h2>
            <p className="mt-7 max-w-[525px] text-[15px] leading-[1.9] text-[#CAD3DC]">No forms to fill. Tell us what you have in mind, share a reference photograph or measurement, and connect directly with our workshop.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={getWhatsAppHref('steel fabrication')} target="_blank" rel="noopener noreferrer"
                className="iji-services-action-trigger group inline-flex items-center gap-3 rounded-full bg-[#931D13] px-6 py-4 text-[12px] font-extrabold tracking-[.08em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B82619] hover:shadow-[0_14px_32px_rgba(147,29,19,.28)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
                <MessageCircle size={18}/> LET'S DISCUSS YOUR PROJECT <ServiceHoverArrow size={18} />
              </a>
              <a href={`tel:+${PHONE}`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-4 text-[12px] font-extrabold tracking-[.06em] text-white transition-colors hover:bg-white/10"><PhoneCall size={17}/> CALL NOW</a>
            </div>
          </div>
          {/* Creative steelwork contact plates — these are LINKS, not form fields. */}
          <div data-service-reveal className="relative overflow-hidden rounded-[28px] border border-[#65707C]/50 bg-[#303B46]/80 p-5 shadow-[0_28px_80px_rgba(0,0,0,.21)] backdrop-blur-xl sm:rounded-[34px] sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div><p className="text-[10px] font-bold uppercase tracking-[.23em] text-[#F0A19A]">DIRECT LINE / TRICHY</p><p className="mt-2 text-[20px] font-semibold tracking-tight text-white sm:text-[24px]">Choose where to begin.</p></div>
              <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/20 text-[#F0A19A]"><Hammer size={24}/></span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <a key={service.id} href={getWhatsAppHref(service.title)} target="_blank" rel="noopener noreferrer"
                  className="iji-services-action-trigger group relative min-h-[117px] overflow-hidden rounded-[17px] border border-white/10 bg-[#3D4853] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E1948E]/65 hover:bg-[#46515C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  <span className="mb-3 block text-[10px] font-black tracking-[.16em] text-[#F2AAA4]">/ {service.index}</span>
                  <span className="block max-w-[210px] pr-5 text-[15px] font-semibold leading-snug text-white">{service.title}</span>
                  <span className="absolute bottom-5 right-4 text-[#F2AAA4]"><ServiceHoverArrow size={17} /></span>
                </a>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-[#C1CBD4]">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-[#F2AAA4]"/> Direct workshop enquiry</span>
              <span>+91 95143 62694</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
