import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import hero1 from "../../assets/hero1.webp";
import hero2 from "../../assets/hero2.webp";
import hero3 from "../../assets/hero3.webp";
import hero6 from "../../assets/hero6.webp";
import s4 from "../../assets/s4.webp";
import service7 from "../../assets/service7.webp";
import service3 from "../../assets/service3.webp";

// CINEMATIC DIRECTOR'S CUT — upgraded from the approved Kinetic Steel 2.0 hero.
// Same project data and asset structure as your existing Hero.jsx.
// Edit names, categories and descriptions to match each real photograph.
const DEFAULT_PROJECTS = [
  
  {
    title: "Spiral Staircase",
    category: "STEEL STAIRCASE FABRICATION",
    description: "Custom spiral staircase designs combining elegant curves, strong steel construction, and smart space-saving functionality.",
    image: hero1,
  },
  
  {
    title: "Compound Gate",
    category: "COMPOUND GATE FABRICATION",
    description: "Custom compound gates combining modern architectural designs, durable steel construction, and reliable security for residential and commercial spaces.",
    image: hero2,
  },

  {
    title: "HPL with Laser Compound Gate",
    category: "PREMIUM COMPOUND GATE FABRICATION",
    description: "Premium compound gates featuring stylish HPL panels, precision laser-cut metal designs, and durable steel construction for a modern, elegant, and secure entrance.",
    image: hero3,
  },

  {
    title: "Rolling Shutter",
    category: "ROLLING SHUTTERS",
    description: "Strong fabricated shutter solutions for everyday commercial use.",
    image: s4,
  },
  
  {
    title: "Steel Truss Work",
    category: "STRUCTURAL STEEL FABRICATION",
    description: "Precision-engineered steel truss structures designed for superior strength, durability, and reliable support for industrial sheds, warehouses, and commercial buildings.",
    image: service7,
  },

  {
    title: "Steel Sheet with Pipe Compound Gate",
    category: "COMPOUND GATE FABRICATION",
    description: "Modern compound gates featuring durable steel sheet panels, precision-fabricated pipe frames, and a sleek architectural finish for strength, privacy, and lasting security.",
    image: hero6,
  },

  {
    title: "Stainless Steel Works",
    category: "STAINLESS STEEL FABRICATION",
    description: "Premium stainless steel fabrication featuring sleek designs, precision finishing, and corrosion-resistant construction for modern railings, staircases, gates, and architectural applications.",
    image: service3,
  },

];

const RED = "#931D13";
const RED_LIGHT = "#B82619";
const AUTOPLAY_SECONDS = 7;
// Width-only boost: the featured photo grows sideways without increasing its height.
// 1.20 = 20% wider. Portrait and landscape images still remain fully visible.
const FEATURED_WIDTH_BOOST = 1.20;
const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function Arrow({ reverse = false }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: reverse ? "rotate(180deg)" : undefined }}
    >
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

function ProjectCard({
  project,
  index,
  active,
  total,
  revealed,
  stageSize,
  bind,
  onSelect,
  onReveal,
  onImageHover,
}) {
  const [ratio, setRatio] = useState(1.5);
  const [failed, setFailed] = useState(false);
  const detailsRef = useRef(null);
  const featured = index === active;
  const expanded = featured && revealed;
  const mobile = stageSize.width < 768;

  useEffect(() => {
    setRatio(1.5);
    setFailed(false);
  }, [project.image]);

  // Director's cut: the highlighted card's description has a short,
  // staggered text reveal. The always-visible title is intentionally untouched.
  useLayoutEffect(() => {
    if (!featured || !expanded || !detailsRef.current || reducedMotion()) return;
    const lines = detailsRef.current.querySelectorAll("[data-cinema-detail]");
    const revealTween = gsap.fromTo(
      lines,
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.62, stagger: 0.075,
        delay: 0.10, ease: "power3.out", overwrite: true }
    );
    return () => {
      revealTween.kill();
      gsap.set(lines, { clearProps: "opacity,visibility,transform" });
    };
  }, [featured, expanded]);

  // Start with a frame that matches the source photo's natural dimensions.
  // Keep this height EXACTLY as before; only the center card is widened.
  const maxHeight = Math.max(120, stageSize.height * (mobile ? 0.78 : 0.89));
  const widthShare = ratio >= 1.1 ? (mobile ? 0.94 : 0.45) : (mobile ? 0.78 : 0.28);
  const maxWidth = stageSize.width * widthShare;
  const cap = ratio >= 1.1 ? 760 : ratio >= 0.9 ? 510 : 410;
  const naturalWidth = Math.max(90, Math.min(maxHeight * ratio, maxWidth, cap));
  // Mobile only: give the image a cinematic stage, not an artificially
  // stretched photo. A blurred copy fills the stage behind the uncropped image.
  // All desktop height calculations remain EXACTLY as before.
  const naturalHeight = naturalWidth / ratio;
  const height = mobile
    ? Math.min(stageSize.height * 0.77, featured
      ? Math.max(naturalHeight, Math.min(stageSize.height * 0.69, 340))
      : naturalHeight)
    : naturalHeight;

  // On desktop the highlighted card gains 20% more width, with NO height change.
  // On narrow screens preserve the existing width to prevent clipping by arrows.
  const width = featured && !mobile
    ? Math.min(naturalWidth * FEATURED_WIDTH_BOOST, stageSize.width * 0.62)
    : naturalWidth;
  const shortCard = height < 260;

  return (
    <button
      ref={bind}
      type="button"
      onClick={onSelect}
      onPointerEnter={(event) => {
        // Pause autoplay only when a mouse is directly over a photo card.
        if (event.pointerType === "mouse" && canHover()) {
          onImageHover(true);
          if (featured) onReveal(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          onImageHover(false);
          if (featured) onReveal(false);
        }
      }}
      onFocus={(event) => {
        if (featured && event.currentTarget.matches(":focus-visible")) onReveal(true);
      }}
      onBlur={() => {
        if (featured) onReveal(false);
      }}
      aria-label={`${project.title}. ${featured ? "Show project details" : "Make featured"}`}
      aria-expanded={featured ? expanded : undefined}
      aria-pressed={featured}
      className="group absolute left-1/2 top-1/2 block overflow-hidden rounded-[20px] border-0 bg-[#29333D] p-0 text-left outline-none ring-[4px] ring-white/90 transition-[width,height] duration-[950ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none [backface-visibility:hidden] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13] md:rounded-none md:bg-[#D9D9DC] md:ring-0 md:transition-[width]"
      style={{ width, height, boxShadow: featured ? "0 35px 90px rgba(41,41,43,.22)" : "0 16px 46px rgba(41,41,43,.13)" }}
    >
      <div className="iji-premium-photo absolute inset-0 overflow-hidden">
        {failed ? (
          <div className="absolute inset-0 bg-gradient-to-br from-[#B82619] to-[#931D13]" />
        ) : (
          <>
          {/* Mobile photographic matte: the full photo stays perfectly
              proportional and fully visible above this soft image echo. */}
          <img
            src={project.image}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-65 blur-[24px] brightness-[.65] md:hidden"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#29333D]/40 via-transparent to-[#161D24]/45 md:hidden" />
          <img
            src={project.image}
            alt={project.title}
            draggable={false}
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth && img.naturalHeight) {
                const nextRatio = img.naturalWidth / img.naturalHeight;
                setRatio((r) => (Math.abs(r - nextRatio) > 0.01 ? nextRatio : r));
              }
            }}
            onError={() => setFailed(true)}
            // object-fill covers the entire wider frame without cropping.
            // Side frames match natural ratios, so they retain the original proportions.
            // The wider center frame stretches the photo horizontally by 20%.
            className="iji-premium-image absolute inset-0 h-full w-full object-contain md:object-fill"
          />
          </>
        )}
      </div>

      {/* Bottom scrim keeps every project's title legible at all times. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: "linear-gradient(180deg, transparent 40%,rgba(12,12,13,.08) 57%,rgba(13,13,15,.81) 100%)",
        }}
      />

      {/* Only the CENTER photo can expand to show detailed information. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-700 ${expanded ? "opacity-100" : "opacity-0"}`}
        style={{
          background:
            "linear-gradient(180deg,rgba(35,35,38,.76) 0%,rgba(59,30,29,.42) 48%,rgba(55,10,7,.94) 100%)",
        }}
      />

      {/* Title is ALWAYS visible, even on non-featured images.
          When the active image is hovered/tapped, it glides to the top. */}
      <div
        className="pointer-events-none absolute left-4 right-4 z-20 transition-[top] duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:left-6 sm:right-6"
        style={{ top: expanded ? (shortCard ? 12 : 22) : `calc(100% - ${shortCard ? 60 : 76}px)` }}
      >
        <span
          className={`mb-1.5 block h-[2px] origin-left bg-[#F4B0A9] transition-[width] duration-500 ${expanded ? "w-10" : "w-6"}`}
        />
        <h2
          className={`${shortCard ? "text-[clamp(12px,1.25vw,19px)]" : "text-[clamp(14px,1.55vw,23px)]"} font-semibold leading-tight tracking-[-.02em] text-white [text-shadow:0_2px_12px_rgba(0,0,0,.55)]`}
        >
          {project.title}
        </h2>
      </div>

      {/* Category + description appears only when the featured card expands. */}
      {featured && (
        <div
          ref={detailsRef}
          aria-hidden={!expanded}
          className={`pointer-events-none absolute bottom-3 left-4 right-4 z-20 transition-[opacity,transform] duration-700 ease-out sm:bottom-5 sm:left-6 sm:right-6 ${expanded ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
        >
          <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[.18em] text-[#FFCBC7]">
            {project.category}
          </p>
          <p className={`max-w-[490px] leading-[1.5] text-white/90 ${shortCard ? "line-clamp-2 text-[10px]" : "line-clamp-3 text-[11px] sm:text-[12px]"}`}>
            {project.description}
          </p>
          {!shortCard && (
            <span className="mt-2 block text-[9px] font-semibold tracking-[.18em] text-white/65">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          )}
        </div>
      )}

      {/* A subtle single reflection on the highlighted photograph. */}
      <span
        aria-hidden="true"
        className="iji-premium-sheen pointer-events-none absolute -top-1/4 left-0 z-10 h-[150%] w-1/5 -skew-x-[22deg] opacity-0"
        style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)" }}
      />
    </button>
  );
}

function DesktopHeroSection({ projects = DEFAULT_PROJECTS }) {
  const [active, setActive] = useState(2);
  const [revealed, setRevealed] = useState(false);
  const [hoveredImage, setHoveredImage] = useState(false);
  const [stageSize, setStageSize] = useState({ width: 1440, height: 530 });

  const cardsRef = useRef([]);
  const stageRef = useRef(null);
  const progressRef = useRef(null);
  const timerRef = useRef(null);
  const firstPaint = useRef(true);
  const touchStart = useRef(null);
  const lastSwipeAt = useRef(0);
  const blueprintRef = useRef(null);
  const haloRef = useRef(null);
  const heroRootRef = useRef(null);
  const scanBeamRef = useRef(null);
  const pointerLightRef = useRef(null);
  const focusPulseRef = useRef(null);
  const cinemaTopRef = useRef(null);
  const cinemaBottomRef = useRef(null);
  const cinemaShadeRef = useRef(null);
  const cinemaCameraRef = useRef(null);
  const slideBeamRef = useRef(null);
  const slideBeamFirstRun = useRef(true);

  const total = projects.length;
  const center = total ? ((active % total) + total) % total : 0;

  const goTo = (index) => {
    if (!total) return;
    setRevealed(false);
    setActive(((index % total) + total) % total);
  };
  const previous = () => goTo(center - 1);
  const next = () => goTo(center + 1);

  // Recalculate after resize; different aspect ratios remain fully visible.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize((prev) =>
          Math.abs(prev.width - rect.width) > 1 || Math.abs(prev.height - rect.height) > 1
            ? { width: rect.width, height: rect.height }
            : prev
        );
      }
    };
    measure();
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resize?.observe(stage);
    window.addEventListener("resize", measure);
    return () => {
      resize?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // CINEMATIC OPENING — a light-blocking letterbox retracts to reveal the work.
  // Only the cards layer gets a tiny camera pull-back; arrows/pagination do not shift.
  // Cleaned up explicitly for React StrictMode; no gsap.context / ScrollTrigger.
  useLayoutEffect(() => {
    const upper = cinemaTopRef.current;
    const lower = cinemaBottomRef.current;
    const shade = cinemaShadeRef.current;
    const camera = cinemaCameraRef.current;
    if (!upper || !lower || !shade || !camera) return;

    if (reducedMotion()) {
      gsap.set(upper, { yPercent: -105 });
      gsap.set(lower, { yPercent: 105 });
      gsap.set(shade, { autoAlpha: 0 });
      gsap.set(camera, { clearProps: "transform,opacity" });
      return;
    }

    const opening = gsap.timeline();
    opening
      .set([upper, lower], { yPercent: 0, autoAlpha: 1 }, 0)
      .set(shade, { autoAlpha: 0.44 }, 0)
      .fromTo(camera, { scale: 1.065, y: 23, opacity: 0.78 },
        { scale: 1, y: 0, opacity: 1, duration: 2.1, ease: "power3.out" }, 0.10)
      .to(upper, { yPercent: -105, duration: 1.33, ease: "power4.inOut" }, 0.24)
      .to(lower, { yPercent: 105, duration: 1.33, ease: "power4.inOut" }, 0.24)
      .to(shade, { autoAlpha: 0, duration: 1.48, ease: "power2.out" }, 0.30);

    return () => {
      opening.kill();
      // Effects are recreated by StrictMode in development; don't leave a half-open curtain.
      gsap.killTweensOf([upper, lower, shade, camera]);
    };
  }, []);

  // Dynamic architectural backdrop: red signal traces and floating metal planes.
  // All animations are scoped to stable DOM refs; no ScrollTrigger or gsap.context.
  useLayoutEffect(() => {
    const root = blueprintRef.current;
    if (!root || reducedMotion()) return;

    const planes = root.querySelectorAll("[data-metal-plane]");
    const traces = root.querySelectorAll("[data-line-trace]");
    const hoops = root.querySelectorAll("[data-blueprint-hoop]");
    const orbitRings = root.querySelectorAll("[data-precision-orbit]");
    const indicatorDots = root.querySelectorAll("[data-precision-dot]");
    const tweens = [];

    planes.forEach((plane, index) => {
      tweens.push(gsap.to(plane, {
        x: index % 2 === 0 ? 42 : -35,
        y: index % 2 === 0 ? -10 : 16,
        rotation: index % 2 === 0 ? -1.6 : 1.4,
        duration: 10 + index * 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }));
    });

    traces.forEach((line, index) => {
      tweens.push(gsap.fromTo(line,
        { strokeDashoffset: 0 },
        {
          strokeDashoffset: index % 2 === 0 ? -1680 : 1680,
          duration: 19 + index * 3,
          repeat: -1,
          ease: "none",
        }
      ));
    });

    hoops.forEach((hoop, index) => {
      tweens.push(gsap.to(hoop, {
        rotation: index % 2 === 0 ? 8 : -8,
        scale: 1.04,
        duration: 13 + index * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }));
    });

    // Engineering dial details rotate almost imperceptibly behind the photos.
    orbitRings.forEach((ring, index) => {
      tweens.push(gsap.to(ring, {
        rotation: index % 2 ? -16 : 16,
        transformOrigin: "50% 50%",
        duration: 28 + index * 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }));
    });

    // Small red tracking LEDs pulse very softly to create precision-instrument depth.
    indicatorDots.forEach((dot, index) => {
      tweens.push(gsap.fromTo(dot,
        { opacity: 0.18, scale: 0.65 },
        {
          opacity: 0.72,
          scale: 1.12,
          duration: 2.4 + index * 0.45,
          delay: index * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center center",
        }
      ));
    });

    // A broad, gentle light reflection slowly crosses the metallic background.
    if (scanBeamRef.current) {
      tweens.push(gsap.fromTo(scanBeamRef.current,
        { xPercent: -120 },
        { xPercent: 420, duration: 16, repeat: -1, ease: "none" }
      ));
    }

    return () => tweens.forEach((tween) => tween.kill());
  }, []);

  // The red light follows the pointer in the background ONLY; it never pauses autoplay.
  useLayoutEffect(() => {
    const section = heroRootRef.current;
    const light = pointerLightRef.current;
    if (!section || !light || reducedMotion() || !canHover()) return;

    const moveX = gsap.quickTo(light, "x", { duration: 1.15, ease: "power3.out" });
    const moveY = gsap.quickTo(light, "y", { duration: 1.15, ease: "power3.out" });
    const move = (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      moveX(event.clientX - (rect.left + rect.width / 2));
      moveY(event.clientY - (rect.top + rect.height * 0.46));
    };
    section.addEventListener("pointermove", move, { passive: true });
    return () => {
      section.removeEventListener("pointermove", move);
      gsap.killTweensOf(light);
    };
  }, []);

  // A one-off red focus pulse behind the new featured image, not on top of the photo.
  useEffect(() => {
    const pulse = focusPulseRef.current;
    if (!pulse) return;
    if (reducedMotion()) {
      gsap.set(pulse, { opacity: 0 });
      return;
    }
    const tween = gsap.fromTo(pulse,
      { scale: 0.76, opacity: 0.30 },
      { scale: 1.14, opacity: 0, duration: 1.45, ease: "power2.out", overwrite: true }
    );
    return () => tween.kill();
  }, [center]);

  // CINEMATIC CHANGEOVER — one controlled highlight streak travels behind the
  // cards when the featured project changes (never across the photograph itself).
  useEffect(() => {
    const beam = slideBeamRef.current;
    if (!beam) return;
    if (reducedMotion()) {
      gsap.set(beam, { autoAlpha: 0 });
      return;
    }

    const delay = slideBeamFirstRun.current ? 1.14 : 0.15;
    slideBeamFirstRun.current = false;
    const sweep = gsap.timeline({ delay });
    sweep
      .set(beam, { xPercent: -175, autoAlpha: 0 })
      .to(beam, { autoAlpha: 0.24, duration: 0.29, ease: "power2.out" }, 0)
      .to(beam, { xPercent: 255, duration: 1.32, ease: "power3.inOut" }, 0)
      .to(beam, { autoAlpha: 0, duration: 0.46, ease: "power2.in" }, 0.82);

    return () => {
      sweep.kill();
      gsap.set(beam, { autoAlpha: 0 });
    };
  }, [center]);

  // A slow-moving spotlight follows the selected project, independently of autoplay.
  useEffect(() => {
    if (!haloRef.current) return;
    gsap.to(haloRef.current, {
      x: (center % 3 - 1) * 52,
      scale: center % 2 ? 1.08 : 1,
      duration: reducedMotion() ? 0 : 1.35,
      ease: "power2.inOut",
      overwrite: true,
    });
    return () => { if (haloRef.current) gsap.killTweensOf(haloRef.current); };
  }, [center]);

  // GSAP carousel: center stays sharp, side images are softly blurred.
  useLayoutEffect(() => {
    if (!total || !stageRef.current) return;
    const small = stageSize.width < 768;
    const step = small ? stageSize.width * 0.53 : Math.min(stageSize.width * 0.225, 395);
    const half = Math.floor(total / 2);
    const reduced = reducedMotion();

    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const offset = ((index - center + total + half) % total) - half;
      const distance = Math.abs(offset);
      const isCenter = distance === 0;
      const hidden = small && distance > 1;
      // Enlarge ONLY the highlighted image (both width and height) while
      // respecting the available stage space so the full photo stays visible.
      // GSAP animates this scale smoothly during every slide change.
      const scale = isCenter
        ? Math.min(
            1.27,
            (stageSize.height * (small ? 0.85 : 0.96)) / Math.max(card.offsetHeight, 1),
            (stageSize.width * (small ? 0.985 : 0.72)) / Math.max(card.offsetWidth, 1)
          )
        : distance === 1
          ? (small ? 0.81 : 0.85)
          : 0.71;

      card.tabIndex = hidden ? -1 : 0;
      card.style.pointerEvents = hidden ? "none" : "auto";
      const target = {
        xPercent: -50,
        yPercent: -50,
        x: offset * step,
        y: small ? -26 + distance * 8 : distance * 8,
        scale,
        rotationY: isCenter ? 0 : (offset < 0 ? 1 : -1) * (distance === 1 ? 8 : 15),
        opacity: hidden ? 0 : distance > 1 ? 0.65 : 1,
        zIndex: 20 - distance,
        z: isCenter ? 20 : distance === 1 ? -12 : -30,
      };

      if (firstPaint.current && !reduced) {
        gsap.set(card, {
          ...target, y: 84, z: -145, scale: scale * 0.83, opacity: 0,
        });
      }
      gsap.to(card, {
        ...target,
        duration: reduced ? 0 : firstPaint.current ? 1.55 : 1.03,
        delay: firstPaint.current && !reduced
          ? 0.26 + (2 - Math.min(distance, 2)) * 0.14 : 0,
        ease: firstPaint.current ? "power4.out" : "power3.inOut",
        overwrite: true,
      });

      const photo = card.querySelector(".iji-premium-photo");
      if (photo) {
        if (firstPaint.current && !reduced) {
          gsap.set(photo, {
            filter: "blur(8px) brightness(.55) saturate(.72)",
          });
        }
        gsap.to(photo, {
          filter: isCenter
            ? "blur(0px) brightness(1) saturate(1)"
            : distance === 1
            ? "blur(2.2px) brightness(.74) saturate(.85)"
            : "blur(3.8px) brightness(.57) saturate(.72)",
          duration: reduced ? 0 : firstPaint.current ? 1.42 : 0.92,
          delay: firstPaint.current && !reduced ? 0.38 : 0,
          ease: "power2.inOut",
          overwrite: true,
        });
      }
    });

    firstPaint.current = false;
    return () => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.killTweensOf(card);
        const photo = card.querySelector(".iji-premium-photo");
        if (photo) gsap.killTweensOf(photo);
      });
    };
  }, [center, total, stageSize.width, stageSize.width < 768 ? stageSize.height : 0]);

  // Light sweep as a new featured photo arrives.
  useEffect(() => {
    const sheen = cardsRef.current[center]?.querySelector(".iji-premium-sheen");
    if (!sheen || reducedMotion()) return;
    const timeline = gsap.timeline({ delay: 0.27 });
    timeline.set(sheen, { xPercent: -160, opacity: 0 });
    timeline.to(sheen, { xPercent: 490, opacity: 0.34, duration: 1.16, ease: "power2.inOut" });
    timeline.to(sheen, { opacity: 0, duration: 0.18 });
    return () => {
      timeline.kill();
      gsap.set(sheen, { opacity: 0 });
    };
  }, [center]);

  // Progress bar doubles as the autoplay timer.
  useEffect(() => {
    const bar = progressRef.current;
    if (!total || !bar) return;
    if (reducedMotion()) {
      gsap.set(bar, { scaleX: 1 });
      return;
    }
    const tween = gsap.fromTo(
      bar,
      { scaleX: 0 },
      { scaleX: 1, duration: AUTOPLAY_SECONDS, ease: "none", onComplete: () => goTo(center + 1) }
    );
    timerRef.current = tween;
    if (hoveredImage) tween.pause();
    return () => {
      tween.kill();
      if (timerRef.current === tween) timerRef.current = null;
    };
  }, [center, total]);

  useEffect(() => {
    // Never pause on the empty hero, arrows, pagination or image details alone.
    if (hoveredImage) timerRef.current?.pause();
    else timerRef.current?.resume();
  }, [hoveredImage]);

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event) => {
    if (touchStart.current == null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 48) {
      lastSwipeAt.current = Date.now();
      delta < 0 ? next() : previous();
    }
    touchStart.current = null;
  };

  if (!total) return null;

  return (
    <section
      ref={heroRootRef}
      id="home"
      aria-label="Infant Jesus Industries featured work"
      className="relative isolate flex h-[min(700px,100svh)] w-full flex-col overflow-hidden bg-[#F0F1F3] pt-[clamp(148px,20svh,170px)] md:h-[100dvh] md:pt-[clamp(145px,18dvh,180px)]"
    >
      {/* KINETIC STEEL BLUEPRINT BACKGROUND — WHITE / GRAY / LOGO RED */}
      <div ref={blueprintRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft titanium canvas — clean enough to let every photograph stand out. */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 43%, #FFFFFF 0%, #F8F8F9 31%, transparent 72%),
              linear-gradient(128deg, #D9DCE0 0%, #F5F6F7 31%, #FFFFFF 51%, #ECEEF1 72%, #D5D8DE 100%)
            `,
          }}
        />

        {/* A studio-wide light sweep adds a soft metallic reflection behind the photos. */}
        <div
          ref={scanBeamRef}
          className="absolute inset-y-0 -left-[24%] w-[40%] -skew-x-[16deg] opacity-[0.26]"
          style={{ background: "linear-gradient(90deg,transparent 0%,rgba(255,255,255,.68) 44%,rgba(147,29,19,.055) 52%,transparent 100%)" }}
        />

        {/* Blueprint grids: horizontal and vertical precision lines. */}
        <div
          className="absolute inset-0 opacity-[0.48]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(105,110,120,.065) 1px, transparent 1px),
              linear-gradient(90deg, rgba(105,110,120,.065) 1px, transparent 1px)
            `,
            backgroundSize: "76px 76px",
            maskImage: "linear-gradient(90deg,#000 0%,transparent 48%,transparent 52%,#000 100%)",
          }}
        />

        {/* Moving brushed-steel wings: architectural, rather than large red blocks. */}
        <div
          data-metal-plane
          className="absolute -left-[34%] top-[4%] h-[110%] w-[59%] -rotate-[15deg] opacity-35 md:opacity-100"
          style={{
            background: "linear-gradient(95deg,rgba(147,29,19,.16),rgba(255,255,255,.35) 48%,rgba(110,115,126,.13) 67%,transparent)",
            boxShadow: "28px 0 70px rgba(81,86,98,.04)",
          }}
        />
        <div
          data-metal-plane
          className="absolute -right-[34%] top-[1%] h-[110%] w-[59%] rotate-[15deg] opacity-35 md:opacity-100"
          style={{
            background: "linear-gradient(265deg,rgba(147,29,19,.13),rgba(255,255,255,.40) 48%,rgba(110,115,126,.14) 68%,transparent)",
            boxShadow: "-28px 0 70px rgba(81,86,98,.04)",
          }}
        />

        {/* Oversized engineering rings, moving extremely slowly behind the cards. */}
        <div
          data-blueprint-hoop
          className="absolute left-[-13%] top-[19%] h-[73vw] max-h-[880px] w-[73vw] max-w-[880px] rounded-full border border-[#931D13]/15 opacity-30 md:opacity-100"
        />
        <div
          data-blueprint-hoop
          className="absolute right-[-14%] top-[4%] h-[66vw] max-h-[780px] w-[66vw] max-w-[780px] rounded-full border border-[#6A6F7A]/20 opacity-30 md:opacity-100"
        />

        {/* Moving engineering dials and pinpoints create a refined instrument-panel feel. */}
        <svg
          aria-hidden="true"
          className="absolute -left-[13%] top-[21%] hidden h-[350px] w-[350px] opacity-[0.48] lg:block"
          viewBox="0 0 350 350"
          fill="none"
        >
          <g data-precision-orbit>
            <circle cx="175" cy="175" r="128" stroke="#931D13" strokeWidth="1.4" strokeDasharray="9 21" />
            <circle cx="175" cy="175" r="104" stroke="#A5A8AE" strokeWidth="1" strokeDasharray="2 13" />
            <path d="M175 30v32M175 288v32M30 175h32M288 175h32" stroke="#931D13" strokeWidth="1.5" />
          </g>
          <circle data-precision-dot cx="175" cy="47" r="5" fill="#B82619" />
          <circle cx="175" cy="175" r="15" stroke="#B82619" strokeOpacity=".45" />
          <path d="M150 175h50M175 150v50" stroke="#931D13" strokeOpacity=".4" />
        </svg>
        <svg
          aria-hidden="true"
          className="absolute -right-[11%] top-[6%] hidden h-[300px] w-[300px] opacity-[0.45] lg:block"
          viewBox="0 0 300 300"
          fill="none"
        >
          <g data-precision-orbit>
            <circle cx="150" cy="150" r="113" stroke="#931D13" strokeWidth="1.5" strokeDasharray="5 18" />
            <circle cx="150" cy="150" r="87" stroke="#81858D" strokeWidth="1" strokeDasharray="3 13" />
            <path d="M150 16v25M150 259v25M16 150h25M259 150h25" stroke="#931D13" strokeWidth="1" />
          </g>
          <circle data-precision-dot cx="263" cy="150" r="4.8" fill="#B82619" />
        </svg>

        {/* Tracing lines move around the gallery like a fabrication drawing. */}
        <svg
          className="absolute inset-0 h-full w-full opacity-30 md:opacity-65"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M -60 710 L 220 710 Q 320 710 320 610 L 320 210 Q 320 130 400 130 L 620 130"
            stroke="#931D13"
            strokeWidth="2"
            strokeDasharray="125 1555"
            data-line-trace
          />
          <path
            d="M 1660 170 L 1370 170 Q 1290 170 1290 260 L 1290 610 Q 1290 690 1195 690 L 980 690"
            stroke="#B82619"
            strokeWidth="2"
            strokeDasharray="125 1555"
            data-line-trace
          />
          <path
            d="M -30 735 L 250 735 Q 360 735 360 620 L 360 200"
            stroke="#8E939B"
            strokeWidth="1"
            strokeDasharray="7 10"
            opacity=".45"
          />
          <path
            d="M 1630 195 L 1410 195 Q 1320 195 1320 285 L 1320 600"
            stroke="#8E939B"
            strokeWidth="1"
            strokeDasharray="7 10"
            opacity=".45"
          />
        </svg>

        {/* Subtle pointer-following red light. It cannot intercept hover/click events. */}
        <div
          ref={pointerLightRef}
          aria-hidden="true"
          className="absolute left-1/2 top-[46%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-65"
          style={{ background: "radial-gradient(circle,rgba(184,38,25,.115) 0%,rgba(184,38,25,.025) 45%,transparent 71%)" }}
        />

        {/* One filmic diagonal reflection, tied to the featured slide, behind the images. */}
        <div
          ref={slideBeamRef}
          aria-hidden="true"
          className="absolute left-[30%] top-[10%] h-[85%] w-[22%] -skew-x-[23deg] opacity-0"
          style={{
            background: "linear-gradient(90deg,transparent,rgba(255,255,255,.88) 44%,rgba(184,38,25,.18) 52%,transparent 100%)",
            filter: "blur(12px)",
          }}
        />

        {/* A one-time halo expands when the featured project changes. */}
        <div
          ref={focusPulseRef}
          aria-hidden="true"
          className="absolute left-1/2 top-[45%] h-[min(54vw,570px)] w-[min(54vw,570px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#931D13]/50 opacity-0"
        />

        {/* Floating spotlight follows the highlighted image. */}
        <div
          ref={haloRef}
          className="absolute left-1/2 top-[45%] h-[min(75vw,880px)] w-[min(80vw,960px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(ellipse,rgba(255,255,255,.98) 0%,rgba(184,38,25,.085) 48%,transparent 74%)" }}
        />

        {/* A restrained red finishing strip and soft grounding gradient. */}
        <div
          className="absolute inset-x-0 bottom-0 h-[26%]"
          style={{ background: "linear-gradient(180deg,transparent,rgba(108,112,121,.065))" }}
        />
        <div className="absolute inset-x-0 top-0 h-[3px] bg-[#931D13]" />
      </div>

      <div
        ref={stageRef}
        className="relative min-h-0 w-full flex-1 [perspective:1750px]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
          if (event.key === "ArrowRight") { event.preventDefault(); next(); }
        }}
      >
        {/* Mobile only: a restrained project counter anchors the composition
            immediately below the floating navbar, instead of empty whitespace. */}
        <div className="pointer-events-none absolute inset-x-5 top-1 z-30 flex items-center justify-between text-[9px] font-extrabold uppercase tracking-[.19em] text-[#7B8792] md:hidden">
          <span className="flex items-center gap-2"><span className="h-[2px] w-5 bg-[#931D13]" /> SELECTED WORK</span>
          <span>{String(center + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        </div>
        <div
          ref={cinemaCameraRef}
          className="absolute inset-0 [transform-style:preserve-3d]"
        >
        {projects.map((project, index) => (
          <ProjectCard
            key={`${project.title}-${index}`}
            project={project}
            index={index}
            total={total}
            active={center}
            revealed={index === center && revealed}
            stageSize={stageSize}
            bind={(element) => { cardsRef.current[index] = element; }}
            onReveal={(value) => { if (index === center) setRevealed(value); }}
            onImageHover={setHoveredImage}
            onSelect={() => {
              if (Date.now() - lastSwipeAt.current < 450) return;
              if (index !== center) { goTo(index); return; }
              if (!canHover()) setRevealed((value) => !value);
            }}
          />
        ))}
        </div>

        <button
          type="button"
          onClick={previous}
          aria-label="Previous project"
          className="absolute bottom-3 left-[calc(50%_-_57px)] top-auto z-30 grid h-10 w-10 place-items-center rounded-full border border-[#C7CDD4] bg-white text-[#931D13] shadow-[0_8px_30px_rgba(49,49,54,.13)] transition-[background-color,color,scale] duration-300 hover:scale-110 hover:bg-[#931D13] hover:text-white focus-visible:outline-2 focus-visible:outline-[#931D13] md:bottom-auto md:left-[4%] md:top-1/2 md:h-14 md:w-14 md:-translate-y-1/2 md:border-0"
        ><Arrow reverse /></button>
        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="absolute bottom-3 right-[calc(50%_-_57px)] top-auto z-30 grid h-10 w-10 place-items-center rounded-full border border-[#931D13] bg-[#931D13] text-white shadow-[0_8px_30px_rgba(49,49,54,.13)] transition-[background-color,color,scale] duration-300 hover:scale-110 hover:bg-[#B82619] hover:text-white focus-visible:outline-2 focus-visible:outline-[#931D13] md:bottom-auto md:right-[4%] md:top-1/2 md:h-14 md:w-14 md:-translate-y-1/2 md:border-0 md:bg-white md:text-[#931D13] md:hover:bg-[#931D13] md:hover:text-white"
        ><Arrow /></button>
      </div>

      {/* Pagination only, exactly as before. */}
      <nav
        aria-label="Hero project pagination"
        className="relative z-20 flex h-[58px] shrink-0 items-center justify-center gap-1.5 md:h-[66px]"
      >
        {projects.map((project, index) => (
          <button
            key={`${project.title}-${index}-page`}
            type="button"
            aria-label={`Go to ${project.title}`}
            aria-current={index === center ? "true" : undefined}
            onClick={() => goTo(index)}
            className="group relative flex h-10 items-center px-1.5 focus-visible:outline-2 focus-visible:outline-[#931D13]"
          >
            <span
              className="relative block h-[4px] overflow-hidden rounded-full bg-[#931D13]/20 transition-[width] duration-500 group-hover:bg-[#931D13]/35"
              style={{ width: index === center ? 62 : 30 }}
            >
              {index === center && (
                <span ref={progressRef} className="absolute inset-0 origin-left bg-[#931D13]" />
              )}
            </span>
          </button>
        ))}
      </nav>

      {/* CINEMATIC OPENING MATTE: retracts once, no pointer capture. */}
      <div
        ref={cinemaShadeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[35] bg-[#22262C] opacity-40"
      />
      <div
        ref={cinemaTopRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[36] h-[17%] bg-[linear-gradient(180deg,#1B1E23,#32363E)] shadow-[0_12px_28px_rgba(0,0,0,.10)]"
      >
        <span className="absolute inset-x-0 bottom-0 block h-[2px] bg-[#931D13]/70" />
      </div>
      <div
        ref={cinemaBottomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[36] h-[17%] bg-[linear-gradient(0deg,#1B1E23,#32363E)] shadow-[0_-12px_28px_rgba(0,0,0,.10)]"
      >
        <span className="absolute inset-x-0 top-0 block h-[2px] bg-[#931D13]/70" />
      </div>
    </section>
  );
}


/**
 * MOBILE DIRECTOR'S FRAME
 *
 * Completely separate mobile-only presentation. No fixed photo height,
 * object-cover, object-fill, blurred duplicates, side cards, or aspect crop.
 * Each image renders with width:100%, height:auto, preserving every pixel.
 * A tall portrait photo can naturally make the mobile hero taller than the
 * viewport: this is intentional and avoids cropping or distortion.
 *
 * IMPORTANT: DesktopHeroSection above is the previous, approved component;
 * none of its desktop styling, carousel physics, or animations were changed.
 */
function MobileHeroSection({ projects }) {
  const total = projects.length;
  const [active, setActive] = useState(0);
  const [hoveredPhoto, setHoveredPhoto] = useState(false);
  const progressRef = useRef(null);
  const autoplayRef = useRef(null);
  const swipeStart = useRef(null);
  const lastSwipeRef = useRef(0);
  const mobileRootRef = useRef(null);
  const currentIndex = total ? ((active % total) + total) % total : 0;
  const project = total ? projects[currentIndex] : null;

  const goTo = (index) => {
    if (!total) return;
    setHoveredPhoto(false);
    setActive(((index % total) + total) % total);
  };
  const next = () => goTo(currentIndex + 1);
  const previous = () => goTo(currentIndex - 1);

  // Autoplay uses the same GSAP countdown concept as the desktop hero,
  // but pauses ONLY when a mouse is physically above the photo itself.
  // Navigation, captions, empty space and pagination never pause it.
  useEffect(() => {
    if (total <= 1 || !progressRef.current) return;
    const bar = progressRef.current;
    if (reducedMotion()) {
      gsap.set(bar, { scaleX: 1, transformOrigin: "left center" });
      return;
    }
    const tween = gsap.fromTo(bar,
      { scaleX: 0, transformOrigin: "left center" },
      { scaleX: 1, duration: AUTOPLAY_SECONDS, ease: "none",
        onComplete: () => setActive((index) => (index + 1) % total) }
    );
    autoplayRef.current = tween;
    if (hoveredPhoto) tween.pause();
    return () => {
      tween.kill();
      if (autoplayRef.current === tween) autoplayRef.current = null;
    };
  }, [currentIndex, total]);

  useEffect(() => {
    if (hoveredPhoto) autoplayRef.current?.pause();
    else autoplayRef.current?.resume();
  }, [hoveredPhoto]);

  // Small entrance for the entire image frame; no image scaling/cropping.
  useLayoutEffect(() => {
    const root = mobileRootRef.current;
    if (!root || reducedMotion()) return;
    const nodes = root.querySelectorAll('[data-iji-mobile-intro]');
    const intro = gsap.fromTo(nodes,
      { autoAlpha: 0, y: 18 },
      { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.10, ease: 'power3.out' }
    );
    return () => { intro.kill(); gsap.set(nodes, { clearProps: 'opacity,visibility,transform' }); };
  }, []);

  const startSwipe = (event) => {
    const touch = event.touches[0];
    swipeStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };
  const endSwipe = (event) => {
    if (!swipeStart.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - swipeStart.current.x;
    const dy = touch.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      lastSwipeRef.current = Date.now();
      goTo(currentIndex + (dx < 0 ? 1 : -1));
    }
  };

  if (!project) return null;

  return (
    <section
      ref={mobileRootRef}
      id="home"
      aria-label="Infant Jesus Industries featured work"
      className="iji-mobile-hero relative isolate w-full overflow-x-clip bg-[#EDF0F2] pb-8 pt-[112px] text-[#29333D] sm:pt-[124px] md:hidden"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); previous(); }
        if (event.key === 'ArrowRight') { event.preventDefault(); next(); }
      }}
    >
      <style>{`
        .iji-mobile-hero {
          background:
            radial-gradient(ellipse at 82% 0%, rgba(255,255,255,.95), transparent 56%),
            linear-gradient(156deg,#E4E8EB 0%,#F7F8F9 41%,#E7EBEF 100%);
        }
        .iji-mobile-hero-image {
          display:block !important;
          width:100% !important;
          height:auto !important;
          max-height:none !important;
          object-fit:contain !important;
          object-position:center !important;
          transform:none !important;
        }
        @keyframes iji-mobile-image-enter {
          from { opacity:0; clip-path: inset(0 0 0 12%); filter:brightness(1.12); }
          to   { opacity:1; clip-path: inset(0 0 0 0); filter:brightness(1); }
        }
        .iji-mobile-image-enter { animation:iji-mobile-image-enter .75s cubic-bezier(.22,1,.36,1) both; }
        .iji-mobile-progress { transform-origin:left center; }
        @media(prefers-reduced-motion:reduce) {
          .iji-mobile-image-enter { animation:none !important; }
        }
      `}</style>
      {/* Mobile background is deliberately clean: no overlapping side frames. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#931D13]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-28 top-14 h-[290px] w-[290px] rounded-full border border-[#931D13]/[.07]" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-40 top-40 h-[320px] w-[320px] rounded-full border border-[#697582]/[.12]" />

      <div className="relative z-10 mx-auto w-full max-w-[560px] px-3.5 sm:px-5">
        <div data-iji-mobile-intro className="mb-3 flex items-center justify-between gap-3 px-1">
          <div className="flex min-w-0 items-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-6 shrink-0 bg-[#931D13]" />
            <span className="truncate text-[10px] font-extrabold uppercase tracking-[.21em] text-[#55616D]">Selected Work</span>
          </div>
          <span className="shrink-0 text-[10px] font-extrabold tracking-[.17em] text-[#931D13]">
            {String(currentIndex + 1).padStart(2,'0')} <span className="mx-1 text-[#A1A9B1]">/</span> {String(total).padStart(2,'0')}
          </span>
        </div>

        {/* Image is in normal document flow: auto height ALWAYS follows its real
            aspect ratio. Full frame visible even for a very tall portrait shot. */}
        <div data-iji-mobile-intro className="relative overflow-hidden rounded-[10px] bg-white shadow-[0_17px_40px_rgba(27,37,46,.18)] ring-1 ring-[#AEB7C0]/30">
          <div
            className="relative w-full"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse' && canHover()) setHoveredPhoto(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setHoveredPhoto(false);
            }}
            onTouchStart={startSwipe}
            onTouchEnd={endSwipe}
          >
            <img
              key={`${project.image}-${currentIndex}`}
              src={project.image}
              alt={project.title}
              draggable={false}
              loading="eager"
              decoding="async"
              className="iji-mobile-hero-image iji-mobile-image-enter"
            />
          </div>
        </div>

        {/* Name and controls are OUTSIDE the photograph, so nothing obscures it. */}
        <div data-iji-mobile-intro className="mt-4 flex items-center justify-between gap-3 px-1">
          <div className="min-w-0 flex-1">
            <p className="mb-1 truncate text-[9px] font-extrabold uppercase tracking-[.19em] text-[#931D13]">{project.category}</p>
            <h2 className="text-[clamp(1.1rem,5vw,1.65rem)] font-semibold leading-tight tracking-[-.035em] text-[#29333D]">{project.title}</h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={previous} aria-label="Previous project"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#C5CDD4] bg-white text-[#931D13] shadow-sm transition-colors active:bg-[#E6E8EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13]"><Arrow reverse /></button>
            <button type="button" onClick={next} aria-label="Next project"
              className="grid h-11 w-11 place-items-center rounded-full bg-[#931D13] text-white shadow-[0_6px_16px_rgba(147,29,19,.22)] transition-colors active:bg-[#B82619] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13]"><Arrow /></button>
          </div>
        </div>

        {/* Only pagination; no extra card chrome or dark bands. */}
        <nav data-iji-mobile-intro aria-label="Hero projects" className="mt-5 flex items-center justify-center gap-1.5">
          {projects.map((item, index) => (
            <button
              key={`${item.title}-${index}-mobile-page`}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show ${item.title}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              className="group flex h-8 flex-1 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13]"
            >
              <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-[#931D13]/20 group-hover:bg-[#931D13]/30">
                {index === currentIndex && <span ref={progressRef} className="iji-mobile-progress absolute inset-0 block bg-[#931D13]" />}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

/**
 * Responsive breakpoint isolates mobile markup + behavior from the approved
 * desktop implementation. The desktop JSX/effects above are left intact.
 */
export default function HeroSection({ projects = DEFAULT_PROJECTS }) {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);
  return desktop
    ? <DesktopHeroSection projects={projects} />
    : <MobileHeroSection projects={projects} />;
}
