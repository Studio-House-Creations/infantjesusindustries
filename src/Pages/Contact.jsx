import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  MessageCircle,
  PhoneCall,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import c1 from "../assets/c1.webp";
import c2 from "../assets/c2.webp";
import c3 from "../assets/c3.webp";
import c4 from "../assets/c4.webp";
import c5 from "../assets/c5.webp";
import c6 from "../assets/c6.webp";

/**
 * INFANT JESUS INDUSTRIES — CONTACT PAGE
 * React + Tailwind CSS + GSAP + lucide-react + react-icons
 *
 * Keep your approved Navbar and Footer separate.
 * All photographs supplied here are illustrative demo images, NOT confirmed
 * Infant Jesus Industries projects. Replace in public/images/contact/.
 * No ScrollTrigger or gsap.context(): avoids previous scope errors.
 * The enquiry form opens WhatsApp and does not save data to a backend.
 */

const reducedMotion = () => typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const WHATSAPP = "919514362694";
// Exact Google Maps pin supplied by the client for the workshop.
const MAPS_LINK = "https://www.google.com/maps/place/Infant+Jesus+Industries/@10.7740815,78.7348504,17z/data=!3m1!4b1!4m6!3m5!1s0x3baa8b0051fc1981:0x79c2e5b2b3c60f98!8m2!3d10.7740815!4d78.7348504!16s%2Fg%2F11ltcpcl86?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

// Official social profiles shared by Infant Jesus Industries.
const SOCIAL_LINKS = [
  {
    name: "Instagram",
    handle: "@infant_jesus_industries",
    icon: FaInstagram,
    href: "https://www.instagram.com/infant_jesus_industries?utm_source=qr",
  },
  {
    name: "Facebook",
    handle: "Infant Jesus Industries",
    icon: FaFacebookF,
    href: "https://www.facebook.com/share/19BXFMcC4f/?mibextid=wwXIfr",
  },
  {
    name: "YouTube",
    handle: "@infantjesusindustries-trichy",
    icon: FaYoutube,
    href: "https://youtube.com/@infantjesusindustries-trichy?si=okhvsqY5oFxQtJSo",
  },
];

const works = [
  { title: "Modern Grill Gates", image: c1, type: "landscape" },
  { title: "Stainless Steel Railings", image: c2, type: "portrait" },
  { title: "Structural Truss Work", image: c3, type: "landscape" },
  { title: "Rolling Shutters", image: c4, type: "landscape" },
  { title: "Stainless Steel Fabrication", image: c5, type: "landscape" },
  { title: "Architectural Gates", image: c6, type: "portrait" },
];
const serviceOptions = [
  "Modern Grill Gates",
  "Truss Works",
  "Stainless Steel Works",
  "Rolling Shutters",
  "Shed Work",
  "Compound Gates",
  "Other Fabrication Enquiry",
];

function WorkImage({ work, className = "", priority = false }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [work.image]);

  return (
    <div className={`relative isolate h-full w-full overflow-hidden bg-[#DDE2E7] ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#F7F9FA_4%,#CCD3DB_100%)]" />
      {!failed ? (
        <>
          {/* Only the softly blurred backdrop may crop; the actual image never does. */}
          <img src={work.image} alt="" aria-hidden="true" draggable={false}
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-[0.14] blur-2xl" />
          <img src={work.image} alt={work.title} loading={priority ? "eager" : "lazy"}
            decoding="async" draggable={false} onError={() => setFailed(true)}
            className="iji-contact-hero-photo-img relative z-10 h-full w-full object-contain object-center" />
        </>
      ) : (
        <div className="relative z-10 flex h-full items-center justify-center p-6 text-center font-serif text-xl text-[#98140E]">
          {work.title}
        </div>
      )}
    </div>
  );
}

/**
 * Reliable two-state arrow. Uses two plain SVG paths (not Lucide classes),
 * so an older global arrow-hover.css cannot override this interaction.
 * The hovered link itself triggers the change: diagonal ↗ becomes straight →.
 */
function AboutHoverArrow({ size = 17, framed = false }) {
  const icon = {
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
      className={`iji-contact-arrow${framed ? " iji-contact-arrow--framed" : ""}`}
      style={{ "--iji-arrow-size": `${size}px` }}
    >
      <svg {...icon} className="iji-contact-arrow-diagonal">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
      <svg {...icon} className="iji-contact-arrow-horizontal">
        <path d="M4 12h16m-6-6 6 6-6 6" />
      </svg>
    </span>
  );
}

function DetailLine({ icon: Icon, eyebrow, children, href, external = false }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="iji-contact-arrow-trigger group relative flex min-w-0 items-start gap-3 rounded-[18px] px-3 py-5 outline-none transition-[background-color,transform,box-shadow] duration-500 ease-out hover:-translate-y-[2px] hover:bg-white/80 hover:shadow-[0_12px_30px_rgba(41,51,61,.08)] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#98140E] sm:gap-4 sm:px-5"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#E3E7EB] text-[#98140E] transition-[background-color,color,transform] duration-300 group-hover:scale-105 group-hover:bg-[#98140E] group-hover:text-white group-focus-visible:bg-[#98140E] group-focus-visible:text-white">
        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="mb-1 block text-[10px] font-bold uppercase tracking-[.23em] text-[#87929E]">
          {eyebrow}
        </span>
        <span className="block break-words text-sm font-medium leading-relaxed text-[#29333D] sm:text-base">
          {children}
        </span>
      </span>
      {/* About-style 45° hover rotation inside the existing red circular action button. */}
      <span
        aria-hidden="true"
        className="relative ml-auto mt-0.5 grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-transparent text-[#98140E] transition-[background-color,color,transform,box-shadow] duration-300 ease-out group-hover:translate-x-[3px] group-hover:bg-[#98140E] group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(152,20,14,.22)] group-focus-visible:bg-[#98140E] group-focus-visible:text-white"
      >
        <AboutHoverArrow size={20} />
      </span>
    </a>
  );
}

export default function ContactPage() {
  const rootRef = useRef(null);
  const geometryRef = useRef(null);
  const heroRef = useRef(null);
  const scannerRef = useRef(null);
  const galleryRef = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });

  // CINEMATIC ARRIVAL: three image shutters slide away while the hero copy
  // and photos rise into focus. All GSAP instances clean up on unmount.
  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero || reducedMotion()) return;
    const copy = hero.querySelectorAll("[data-contact-intro]");
    const frames = hero.querySelectorAll("[data-contact-hero-photo]");
    const shutters = hero.querySelectorAll("[data-contact-shutter]");
    const images = hero.querySelectorAll(".iji-contact-hero-photo-img");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(copy,
      { autoAlpha: 0, y: 38, filter: "blur(11px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.95, stagger: .13 }, 0.05)
      .fromTo(frames,
        { autoAlpha: 0, y: 65, scale: .93, rotationY: -7 },
        { autoAlpha: 1, y: 0, scale: 1, rotationY: 0, duration: 1.2, stagger: .15, ease: "power4.out" }, .30)
      .to(shutters, { xPercent: 103, duration: .96, stagger: .14, ease: "power4.inOut" }, .80);
    return () => {
      tl.kill();
      gsap.killTweensOf([...copy, ...frames, ...shutters, ...images]);
      gsap.set([...copy, ...frames, ...shutters], { clearProps: "opacity,visibility,transform,filter" });
    };
  }, []);

  // Moving metallic scanner, paused outside the hero for performance.
  useLayoutEffect(() => {
    const hero = heroRef.current, scanner = scannerRef.current;
    if (!hero || !scanner || reducedMotion()) return;
    const scan = gsap.fromTo(scanner, { xPercent: -150 },
      { xPercent: 450, duration: 15, ease: "none", repeat: -1, paused: true });
    const orbit = geometryRef.current ? gsap.to(geometryRef.current,
      { rotation: 16, duration: 17, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }) : null;
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { scan.play(); orbit?.play(); }
        else { scan.pause(); orbit?.pause(); }
      }, { threshold: .06 }) : null;
    observer?.observe(hero);
    if (!observer) { scan.play(); orbit?.play(); }
    return () => { observer?.disconnect(); scan.kill(); orbit?.kill(); };
  }, []);

  // An understated mouse-responsive camera shift makes the photo collage
  // feel layered, without moving the actual photos out of their frames.
  useEffect(() => {
    const collage = galleryRef.current;
    if (!collage || reducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const goX = gsap.quickTo(collage, "x", { duration: .9, ease: "power3.out" });
    const goY = gsap.quickTo(collage, "y", { duration: .9, ease: "power3.out" });
    const move = (event) => {
      const bounds = collage.getBoundingClientRect();
      goX((event.clientX - bounds.left - bounds.width / 2) * .016);
      goY((event.clientY - bounds.top - bounds.height / 2) * .016);
    };
    const reset = () => { goX(0); goY(0); };
    collage.addEventListener("pointermove", move, { passive: true });
    collage.addEventListener("pointerleave", reset);
    return () => {
      collage.removeEventListener("pointermove", move);
      collage.removeEventListener("pointerleave", reset);
      gsap.killTweensOf(collage);
    };
  }, []);

  // Reveal the lower sections when they enter the viewport.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = [...root.querySelectorAll("[data-contact-reveal]")];
    const activeTweens = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        const tween = gsap.fromTo(entry.target, { opacity: 0, y: 42, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: .95,
            ease: "power3.out", clearProps: "transform,opacity,filter" });
        activeTweens.push(tween);
      });
    }, { threshold: 0.10 });
    nodes.forEach((node) => observer.observe(node));
    return () => { observer.disconnect(); activeTweens.forEach((t) => t.kill()); };
  }, []);

  const completedFields = [form.name.trim(), form.phone.trim(), form.service, form.message.trim()]
    .filter(Boolean).length;
  function updateField(key, value) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function sendEnquiry(event) {
    event.preventDefault();
    const lines = [
      "Hello Infant Jesus Industries,",
      "I would like to enquire about a fabrication project.",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Requirement: ${form.message.trim() || "I would like to discuss the details."}`,
    ];
    const href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <main ref={rootRef} id="contact" className="overflow-hidden bg-[#EEF1F4] text-[#29333D]">
      <style>{`
        /* Self-contained arrow interaction — no external CSS import needed.
           We swap two glyphs rather than rotate a globally styled Lucide icon. */
        .iji-contact-arrow {
          width:var(--iji-arrow-size,17px);
          height:var(--iji-arrow-size,17px);
          display:inline-grid;
          flex:none;
          place-items:center;
          position:relative;
          overflow:visible;
        }
        .iji-contact-arrow--framed {
          width:32px;
          height:32px;
          border:1px solid rgba(255,255,255,.42);
          border-radius:7px;
        }
        .iji-contact-arrow svg {
          position:absolute;
          left:50%;top:50%;
          margin-left:calc(var(--iji-arrow-size,17px) / -2);
          margin-top:calc(var(--iji-arrow-size,17px) / -2);
          width:var(--iji-arrow-size,17px);
          height:var(--iji-arrow-size,17px);
          pointer-events:none;
          transition:opacity .26s ease, transform .38s cubic-bezier(.22,1,.36,1);
        }
        .iji-contact-arrow-diagonal {opacity:1;transform:translate(0,0) scale(1)}
        .iji-contact-arrow-horizontal {opacity:0;transform:translate(-7px,0) scale(.8)}
        .iji-contact-arrow-trigger:hover .iji-contact-arrow-diagonal,
        .iji-contact-arrow-trigger:focus-visible .iji-contact-arrow-diagonal {
          opacity:0;transform:translate(6px,-6px) scale(.8);
        }
        .iji-contact-arrow-trigger:hover .iji-contact-arrow-horizontal,
        .iji-contact-arrow-trigger:focus-visible .iji-contact-arrow-horizontal {
          opacity:1;transform:translate(0,0) scale(1);
        }
        .iji-contact-technical-grid {
          background-image: linear-gradient(rgba(96,108,120,.075) 1px,transparent 1px),
            linear-gradient(90deg,rgba(96,108,120,.075) 1px,transparent 1px);
          background-size: 78px 78px;
        }
        .iji-contact-mobile-grid {
          background-image: linear-gradient(rgba(90,106,122,.065) 1px,transparent 1px),
            linear-gradient(90deg,rgba(90,106,122,.065) 1px,transparent 1px);
          background-size: 57px 57px;
          -webkit-mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.53) 62%,transparent 100%);
          mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.53) 62%,transparent 100%);
        }
        .iji-contact-mobile-steel {
          background:linear-gradient(145deg,transparent 28%,rgba(151,163,176,.12) 28.2%,rgba(255,255,255,.08) 58%,transparent 86%);
          clip-path:polygon(0 35%,100% 0,100% 100%,0 100%);
        }
        .iji-contact-hero-photo-img { transition: transform 1.15s cubic-bezier(.22,1,.36,1); }
        .group:hover .iji-contact-hero-photo-img { transform: scale(1.035); }
        @media (prefers-reduced-motion: reduce) {
          [data-contact-shutter] { display:none !important; }
          .iji-contact-hero-photo-img { transition: none !important; }
          .iji-contact-arrow svg { transition: none !important; }
        }
      `}</style>
      {/* =========================== HERO =========================== */}
      <section ref={heroRef} id="contact-top" className="relative isolate overflow-hidden bg-[#EDF0F3] pt-[145px] pb-16 sm:pt-[168px] lg:min-h-[790px] lg:pb-24">
        {/* MOBILE ONLY: warm platinum/white architectural backdrop. The approved
            metallic gray desktop composition below remains byte-for-byte the same. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 md:hidden"
          style={{ background: "radial-gradient(ellipse at 97% 19%,rgba(152,20,14,.095) 0%,transparent 38%),radial-gradient(ellipse at 10% 72%,rgba(118,131,145,.14) 0%,transparent 43%),linear-gradient(142deg,#FBFCFD 0%,#F0F2F4 50%,#F8F9FA 100%)" }} />
        <div aria-hidden="true" className="iji-contact-mobile-grid pointer-events-none absolute inset-0 z-0 md:hidden" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-[160px] top-[225px] z-0 h-[420px] w-[420px] rounded-full border border-[#98140E]/[.12] md:hidden" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-[120px] top-[264px] z-0 h-[345px] w-[345px] rounded-full border border-[#697582]/[.11] md:hidden" />
        <div aria-hidden="true" className="iji-contact-mobile-steel pointer-events-none absolute inset-x-0 bottom-[7%] z-0 h-[27%] md:hidden" />
        {/* Kinetic architecture: original desktop-only brushed steel and scanner. */}
        <div aria-hidden="true" className="iji-contact-technical-grid pointer-events-none absolute inset-0 hidden opacity-60 md:block" />
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 hidden h-[82%] w-[43%] bg-[linear-gradient(135deg,#DAE0E6,#A6B0BB_55%,#65727F)] opacity-80 md:block" style={{ clipPath:"polygon(29% 0,100% 0,100% 100%,0 78%)" }} />
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-[-120px] hidden h-80 w-80 rounded-full bg-[#98140E]/[.07] blur-[70px] md:block" />
        <div aria-hidden="true" ref={geometryRef} className="pointer-events-none absolute -right-20 top-1/4 hidden h-96 w-96 rounded-full border border-[#98140E]/20 md:block" />
        <div ref={scannerRef} aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-[25%] hidden w-[37%] -skew-x-[17deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.65),rgba(152,20,14,.06),transparent)] opacity-65 md:block" />
        <div className="relative z-10 mx-auto grid w-full max-w-[1480px] gap-12 px-5 sm:px-10 lg:grid-cols-[.86fr_1.14fr] lg:items-center lg:gap-8 lg:px-16">
          <div className="max-w-[630px]">
            <div data-contact-intro className="mb-8 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[.30em] text-[#98140E]">
              <span className="h-[2px] w-11 bg-[#98140E]" /> Let's connect
            </div>
            <h1 data-contact-intro className="font-sans text-[clamp(3.8rem,6.7vw,7.4rem)] font-black leading-[.94] tracking-[-.075em] text-[#29333D]">
              Let's build<br /><span className="font-serif font-normal italic text-[#98140E]">your vision.</span>
            </h1>
            <p data-contact-intro className="mt-8 max-w-[465px] text-[15px] leading-[1.9] text-[#657380] sm:text-[17px]">
              Planning a gate, a steel structure, stainless-steel work, or a rolling shutter? Tell us what you have in mind and we'll start the conversation.
            </p>
            <div data-contact-intro className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#contact-enquiry" className="iji-contact-arrow-trigger group inline-flex min-h-14 items-center gap-6 rounded-full bg-[#98140E] px-7 py-4 text-xs font-bold uppercase tracking-[.11em] text-white transition-all hover:-translate-y-1 hover:bg-[#710B07] hover:shadow-[0_15px_40px_rgba(152,20,14,.20)]">
                Start an enquiry <AboutHoverArrow size={17} framed />
              </a>
              <a href="tel:+919514362694" className="inline-flex min-h-14 items-center gap-2 px-3 text-sm font-semibold text-[#98140E] hover:underline">
                <PhoneCall size={18} /> Call the workshop
              </a>
            </div>
            <div data-contact-intro className="mt-16 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-[#7D8994]">
              <span className="h-px w-8 bg-[#98140E]/40" /> Trichy, Tamil Nadu
            </div>
          </div>

          <div ref={galleryRef} className="relative hidden h-[440px] min-w-0 [perspective:1500px] md:block sm:h-[580px] lg:h-[600px]" aria-label="Illustrative steel fabrication gallery">
            <div data-contact-hero-photo className="group absolute left-[3%] top-[1%] z-10 h-[62%] w-[77%] overflow-hidden rounded-[18px] border-[8px] border-white bg-white shadow-[0_30px_70px_rgba(40,51,61,.24)] sm:rounded-[25px] sm:border-[11px]">
              <WorkImage work={works[0]} priority />
              <span aria-hidden="true" data-contact-shutter className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(110deg,#DDE2E7,#8E9BA7_55%,#29333D)]" />
            </div>
            <div data-contact-hero-photo className="group absolute right-[0%] top-[31%] z-20 h-[59%] w-[40%] overflow-hidden rounded-[18px] border-[8px] border-white bg-white shadow-[0_26px_60px_rgba(40,51,61,.28)] sm:rounded-[25px] sm:border-[11px]">
              <WorkImage work={works[1]} priority />
              <span aria-hidden="true" data-contact-shutter className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(110deg,#DDE2E7,#8E9BA7_55%,#29333D)]" />
            </div>
            <div data-contact-hero-photo className="group absolute bottom-[0%] left-[1%] z-30 h-[38%] w-[57%] overflow-hidden rounded-[18px] border-[8px] border-white bg-white shadow-[0_22px_55px_rgba(40,51,61,.24)] sm:rounded-[25px] sm:border-[11px]">
              <WorkImage work={works[2]} priority />
              <span aria-hidden="true" data-contact-shutter className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(110deg,#DDE2E7,#8E9BA7_55%,#29333D)]" />
            </div>
            <div aria-hidden="true" className="absolute bottom-[5%] right-[3%] z-10 h-[26%] w-[35%] rounded-[20px] bg-[#98140E]/15" />
            <a href="/projects" className="iji-contact-arrow-trigger group absolute bottom-[2%] right-[1%] z-40 flex items-center gap-2 rounded-full bg-[#98140E] px-4 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-white shadow-lg transition-transform hover:-translate-y-1">
              View projects <AboutHoverArrow size={15} />
            </a>
          </div>

          {/* MOBILE ONLY: no overlapping images. Natural photo dimensions determine
              height, with a clear edge-to-edge feature and a separate lower pair. */}
          <div className="min-w-0 md:hidden" aria-label="Featured metal fabrication photographs">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[9px] font-extrabold uppercase tracking-[.19em] text-[#98140E]">
                <span className="h-[2px] w-7 bg-[#98140E]" /> Our craftsmanship
              </span>
              <span className="font-mono text-[9px] tracking-[.16em] text-[#788591]">01 / 03</span>
            </div>
            <div data-contact-hero-photo className="group relative overflow-hidden rounded-[18px] border-[5px] border-white bg-white shadow-[0_19px_48px_rgba(39,51,63,.15)]">
              <img src={works[0].image} alt={works[0].title} draggable={false} loading="eager" decoding="async"
                className="block h-auto w-full select-none" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101923]/65 via-transparent to-transparent px-4 pb-4 pt-12">
                <span className="text-[11px] font-semibold tracking-[.02em] text-white">Modern Grill Gates</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-5 items-start gap-3">
              <div data-contact-hero-photo className="group col-span-2 min-w-0 overflow-hidden rounded-[15px] border-[4px] border-white bg-white shadow-[0_12px_32px_rgba(39,51,63,.13)]">
                <img src={works[1].image} alt={works[1].title} draggable={false} loading="eager" decoding="async" className="block h-auto w-full select-none" />
                <p className="px-2 pb-3 pt-2 text-[10px] font-semibold leading-snug text-[#29333D]">Stainless Steel Railings</p>
              </div>
              <div className="col-span-3 flex min-w-0 flex-col gap-3">
                <div data-contact-hero-photo className="group min-w-0 overflow-hidden rounded-[15px] border-[4px] border-white bg-white shadow-[0_12px_32px_rgba(39,51,63,.13)]">
                  <img src={works[2].image} alt={works[2].title} draggable={false} loading="eager" decoding="async" className="block h-auto w-full select-none" />
                  <p className="px-2 pb-3 pt-2 text-[10px] font-semibold leading-snug text-[#29333D]">Structural Truss Work</p>
                </div>
                <a href="/projects" className="iji-contact-arrow-trigger group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#98140E] px-3 py-3 text-[10px] font-bold uppercase tracking-[.1em] text-white shadow-[0_10px_24px_rgba(152,20,14,.18)] transition-colors hover:bg-[#710B07]">
                  View projects <AboutHoverArrow size={15} />
                </a>
                <span className="text-center font-mono text-[9px] uppercase tracking-[.13em] text-[#81909D]">Built with precision</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================== ENQUIRY =========================== */}
      <section id="contact-enquiry" className="relative isolate overflow-hidden bg-[#29333D] py-20 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-36 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[8%] select-none font-serif text-[260px] leading-none text-white/[0.045] sm:text-[420px]">IJ</div>
        <div className="relative z-10 mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-10 lg:grid-cols-[.82fr_1.18fr] lg:items-center lg:gap-20 lg:px-16">
          <div data-contact-reveal className="max-w-[470px] text-white">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.27em] text-white/75">
              <span className="h-[2px] w-10 bg-white" /> Project enquiry
            </div>
            <h2 className="font-serif text-[clamp(3rem,4.8vw,5.6rem)] leading-[1.07] tracking-[-.055em]">Every great build starts with a conversation.</h2>
            <p className="mt-7 text-[15px] leading-[1.85] text-[#C6CFD7]">Share the type of steelwork you need and a few details. Your enquiry opens directly in WhatsApp, ready to send to our team.</p>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="iji-contact-arrow-trigger group mt-9 inline-flex items-center gap-3 border-b border-white/55 pb-2 text-sm font-semibold text-white hover:border-white">
              <MessageCircle size={19} /> Prefer WhatsApp directly? <AboutHoverArrow size={16} />
            </a>
          </div>
          <form data-contact-reveal onSubmit={sendEnquiry} className="relative overflow-hidden rounded-[22px] bg-[#F5F7F9] p-6 shadow-[0_30px_80px_rgba(9,16,24,.25)] sm:p-9 lg:p-11">
            <div className="mb-9 flex items-start justify-between gap-4">
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[.25em] text-[#98140E]">Tell us about your project</p>
                <h3 className="text-3xl font-bold tracking-[-.045em] text-[#29333D] sm:text-4xl">Let's get started.</h3>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#98140E] text-white"><Send size={19} /></span>
            </div>
            <div className="mb-7 flex items-center gap-3">
              <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#D9DFE5]">
                <div className="h-full bg-[#98140E] transition-[width] duration-500" style={{width: `${completedFields * 25}%`}} />
              </div>
              <span className="text-[10px] font-bold tracking-[.1em] text-[#77838F]">{completedFields} / 4</span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-[12px] font-semibold text-[#4D5A68]">
                Your name <span className="text-[#98140E]">*</span>
                <input required maxLength={80} type="text" value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Full name" autoComplete="name"
                  className="mt-2 h-12 w-full rounded-none border-0 border-b border-[#C9D1D9] bg-white px-3 text-sm text-[#29333D] outline-none transition-colors placeholder:text-[#A0AAB5] focus:border-[#98140E]" />
              </label>
              <label className="block text-[12px] font-semibold text-[#4D5A68]">
                Phone number <span className="text-[#98140E]">*</span>
                <input required minLength={7} maxLength={20} type="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="Your contact number" autoComplete="tel"
                  className="mt-2 h-12 w-full rounded-none border-0 border-b border-[#C9D1D9] bg-white px-3 text-sm text-[#29333D] outline-none transition-colors placeholder:text-[#A0AAB5] focus:border-[#98140E]" />
              </label>
            </div>
            <label className="mt-6 block text-[12px] font-semibold text-[#4D5A68]">
              Service needed <span className="text-[#98140E]">*</span>
              <select required value={form.service} onChange={(e) => updateField("service", e.target.value)}
                className="mt-2 h-12 w-full rounded-none border-0 border-b border-[#C9D1D9] bg-white px-3 text-sm text-[#29333D] outline-none transition-colors focus:border-[#98140E]">
                <option value="" disabled>Select a service</option>
                {serviceOptions.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </label>
            <label className="mt-6 block text-[12px] font-semibold text-[#4D5A68]">
              Project details
              <textarea value={form.message} onChange={(e) => updateField("message", e.target.value)} rows={4} maxLength={1000}
                placeholder="Measurements, location, design ideas, or anything you'd like us to know..."
                className="mt-2 w-full resize-y rounded-none border-0 border-b border-[#C9D1D9] bg-white p-3 text-sm text-[#29333D] outline-none transition-colors placeholder:text-[#A0AAB5] focus:border-[#98140E]" />
            </label>
            <button type="submit" className="iji-contact-arrow-trigger group mt-7 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#98140E] px-5 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#700B07] hover:shadow-[0_15px_35px_rgba(152,20,14,.21)]">
              Send enquiry on WhatsApp <AboutHoverArrow size={17} framed />
            </button>
            <p className="mt-4 text-center text-[11px] leading-relaxed text-[#77848F]">This opens WhatsApp with a prepared message. Nothing is submitted to a website server.</p>
          </form>
        </div>
      </section>

      {/* =========================== CONTACT DETAILS =========================== */}
      <section className="bg-[#EDF0F3] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1380px] gap-14 px-5 sm:px-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-28 lg:px-16">
          <div data-contact-reveal>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[.24em] text-[#98140E]">Reach us directly</p>
            <h2 className="font-serif text-[clamp(2.8rem,4.5vw,5rem)] leading-[1.07] tracking-[-.055em] text-[#29333D]">We're one conversation away.</h2>
            <p className="mt-7 max-w-[410px] text-[15px] leading-[1.85] text-[#687580]">Call, message, or visit us in Trichy. We're happy to hear what you're planning.</p>
            <div className="mt-10 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.20em] text-[#98140E]"><MapPin size={16} /> Trichy, Tamil Nadu</div>
          </div>
          <div data-contact-reveal className="space-y-1 px-0 sm:px-3">
            <DetailLine icon={PhoneCall} eyebrow="B. M. Kingsly" href="tel:+919514362694">+91 95143 62694</DetailLine>
            <DetailLine icon={PhoneCall} eyebrow="M. Baskal Raj" href="tel:+918344448914">+91 83444 48914</DetailLine>
            <DetailLine icon={Mail} eyebrow="Email us" href="mailto:infantjesusindustries2020@gmail.com">infantjesusindustries2020@gmail.com</DetailLine>
            <DetailLine icon={MapPin} eyebrow="Workshop address" href={MAPS_LINK} external>
              No.14, V.I.P. Nagar, Pommalai Patti, Trichy – 620 004, Tamil Nadu, India
            </DetailLine>
          </div>
        </div>

        {/* Official social profiles: placed after the contact details, before the gallery.
            This shares the existing About-style arrow animation and needs no extra CSS. */}
        <div data-contact-reveal className="mx-auto mt-12 max-w-[1380px] px-5 sm:mt-16 sm:px-10 lg:mt-20 lg:px-16">
          <div className="relative isolate overflow-hidden rounded-[23px] bg-[#29333D] px-5 py-7 text-white shadow-[0_18px_55px_rgba(24,34,44,.15)] sm:rounded-[28px] sm:px-9 sm:py-9 lg:px-11 lg:py-11">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full border border-white/[.10]" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-28 -z-10 h-64 w-64 rounded-full border border-[#CD594C]/[.22]" />
            <div className="relative flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-6">
              <div>
                <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#E49E97]">
                  <span className="h-[2px] w-7 bg-[#C9564D]" /> Connect with us
                </p>
                <h3 className="font-serif text-[clamp(1.75rem,3vw,2.7rem)] leading-[1.12] tracking-[-.035em]">Follow our work<span className="text-[#E7A09A]">.</span></h3>
              </div>
              <p className="max-w-[350px] text-[12px] leading-[1.75] text-[#C8D0D8] sm:text-[13px]">
                Find Infant Jesus Industries on Instagram, Facebook and YouTube.
              </p>
            </div>

            <div className="relative mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3">
              {SOCIAL_LINKS.map(({ name, handle, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Infant Jesus Industries on ${name} (opens in new tab)`}
                  className="iji-contact-arrow-trigger group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-[16px] border border-white/[.15] bg-white/[.055] px-4 py-4 outline-none transition-[background-color,border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#D98178]/70 hover:bg-white/[.10] hover:shadow-[0_12px_30px_rgba(0,0,0,.17)] focus-visible:border-[#E9A09A] focus-visible:ring-2 focus-visible:ring-[#E9A09A] sm:px-4 lg:px-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] border border-white/[.14] bg-white/[.10] text-white transition-[background-color,transform] duration-300 group-hover:scale-105 group-hover:bg-[#98140E]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-bold tracking-[.01em]">{name}</span>
                    <span className="mt-1 block break-all text-[10px] leading-[1.35] text-[#BFCCD5] lg:text-[11px]">{handle}</span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#E7AAA4] transition-[background-color,color] duration-300 group-hover:bg-[#98140E] group-hover:text-white group-focus-visible:bg-[#98140E] group-focus-visible:text-white">
                    <AboutHoverArrow size={16} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================== MINI PORTFOLIO =========================== */}
      <section className="bg-white pb-24 pt-10 sm:pb-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-16">
          <div data-contact-reveal className="mb-9 flex flex-wrap items-end justify-between gap-5 border-t border-[#CFD5DC] pt-10">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#98140E]">A glimpse of our craft</p>
              <h2 className="font-serif text-[clamp(2.4rem,4vw,4.2rem)] leading-none tracking-[-.05em] text-[#29333D]">Work that speaks for itself.</h2>
            </div>
            <a href="/projects" className="iji-contact-arrow-trigger group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.13em] text-[#98140E] hover:underline">Explore projects <AboutHoverArrow size={17} /></a>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[works[3], works[4], works[5]].map((work, index) => (
              <a data-contact-reveal key={work.title} href="/projects"
                className="iji-contact-arrow-trigger group relative block h-[250px] overflow-hidden rounded-[18px] border border-[#D0D6DC] bg-[#DDE2E7] outline-none focus-visible:outline-2 focus-visible:outline-[#98140E] sm:h-[300px] lg:h-[355px]">
                <WorkImage work={work} />
                <span className="absolute bottom-4 left-4 z-20 flex items-center gap-3 bg-white/95 px-4 py-3 text-xs font-semibold text-[#6E110C] shadow-sm sm:bottom-5 sm:left-5">
                  {String(index + 1).padStart(2, "0")}. {work.title} <AboutHoverArrow size={15} />
                </span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#82909D]">Demo images for layout only; replace with the client's approved project photographs.</p>
        </div>
      </section>
    </main>
  );
}
