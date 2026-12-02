import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Infant Jesus Industries — THE STEEL LEDGER
 * A responsive, cinematic stats section using React + Tailwind + GSAP.
 *
 * No ScrollTrigger or gsap.context is needed.
 * Unverified figures deliberately remain em dashes until confirmed.
 */
const BRAND = "#931D13";

const stats = [
  { id: "01", value: 15, suffix: "+", label: "Years of Experience", icon: "clock" },
  { id: "02", value: 100, suffix: "+", label: "Projects Completed", icon: "project" },
  { id: "03", value: 4, suffix: "", label: "Core Specializations", icon: "fabrication" },
  { id: "04", value: 2, suffix: "", label: "Direct Contacts", icon: "contact" },
  { id: "05", display: "Trichy", label: "Workshop Location", icon: "location" },
];

const specializations = [
  "Modern Grill Gates",
  "Truss Works",
  "Stainless Steel",
  "Rolling Shutters",
];

function formatStat(stat, value = stat.value) {
  if (typeof value === "number") {
    return `${Math.round(value).toLocaleString("en-IN")}${stat.suffix ?? ""}`;
  }
  return stat.display ?? "—";
}

function Glyph({ type }) {
  const paths = {
    clock: <><circle cx="12" cy="12" r="8.1" /><path d="M12 7.5v5l3.3 2" /></>,
    project: <><path d="M4 6h16v12H4zM8 3v3M16 3v3M7 10h10M7 14h6" /></>,
    contact: <><path d="M4 5.5h16v13H4zM7.5 16.5h9M9 18.5v2M15 18.5v2" /><circle cx="9" cy="10" r="1.6" /><path d="M6.5 14c.4-1.6 1.2-2.3 2.5-2.3s2.2.7 2.5 2.3M14 10h3M14 13h3" /></>,
    location: <><path d="M19.5 10.1C19.5 16 12 21 12 21S4.5 16 4.5 10.1a7.5 7.5 0 1 1 15 0Z" /><circle cx="12" cy="10" r="2.4" /></>,
    fabrication: <><path d="M4 19V7h16v12M4 11h16M9 7v12M15 7v12M4 15h16" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none"
      stroke="currentColor" strokeWidth="1.45" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const coreNumberRef = useRef(null);
  const tilesRef = useRef([]);
  const numbersRef = useRef([]);
  const beamRef = useRef(null);
  const ambientRef = useRef(null);
  const shutterLeftRef = useRef(null);
  const shutterRightRef = useRef(null);
  const lineRef = useRef(null);

  // All animation setup and cleanup is scoped to this component's refs.
  useEffect(() => {
    const root = sectionRef.current;
    const stage = stageRef.current;
    if (!root || !stage || typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const tiles = tilesRef.current.filter(Boolean);
    const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    const loops = [];
    let observer;
    let revealed = false;

    // A simple cinematic sequence: heading, platform, shutters, then tiles.
    intro
      .fromTo(eyebrowRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.52 }, 0)
      .fromTo(headingRef.current,
        { y: 55, opacity: 0, filter: "blur(12px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.05 }, 0.12)
      .fromTo(descriptionRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.64 }, 0.45)
      .fromTo(stage,
        { y: 85, scale: 0.965, opacity: 0, rotateX: 9, transformPerspective: 1200 },
        { y: 0, scale: 1, opacity: 1, rotateX: 0, duration: 1.12, ease: "expo.out" }, 0.28)
      .fromTo(shutterLeftRef.current,
        { xPercent: 0 },
        { xPercent: -103, duration: 1.1, ease: "power4.inOut" }, 0.78)
      .fromTo(shutterRightRef.current,
        { xPercent: 0 },
        { xPercent: 103, duration: 1.1, ease: "power4.inOut" }, 0.78)
      .fromTo(tiles,
        { y: 38, rotateX: 10, opacity: 0 },
        { y: 0, rotateX: 0, opacity: 1, duration: 0.76,
          stagger: 0.12, ease: "back.out(1.16)" }, 1.22)
      .fromTo(lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.0, ease: "power2.out" }, 1.32);

    // Only confirmed numbers animate. No invented statistics.
    const core = stats[2];
    const coreCounter = { number: 0 };
    intro.to(coreCounter, {
      number: core.value,
      duration: 1.55,
      ease: "power2.out",
      onStart: () => { if (coreNumberRef.current) coreNumberRef.current.textContent = "00"; },
      onUpdate: () => {
        if (coreNumberRef.current) coreNumberRef.current.textContent = String(Math.round(coreCounter.number)).padStart(2, "0");
      },
      onComplete: () => { if (coreNumberRef.current) coreNumberRef.current.textContent = "04"; },
    }, 1.08);

    const otherStats = [stats[0], stats[1], stats[3], stats[4]];
    otherStats.forEach((stat, index) => {
      if (typeof stat.value !== "number") return;
      const counter = { number: 0 };
      intro.to(counter, {
        number: stat.value,
        duration: 1.25,
        ease: "power2.out",
        onStart: () => { if (numbersRef.current[index]) numbersRef.current[index].textContent = "0"; },
        onUpdate: () => {
          if (numbersRef.current[index]) numbersRef.current[index].textContent = formatStat(stat, counter.number);
        },
        onComplete: () => { if (numbersRef.current[index]) numbersRef.current[index].textContent = formatStat(stat); },
      }, 1.36 + index * 0.11);
    });

    // Loops only run while visible, to reduce wasted work and avoid distractions.
    if (beamRef.current) {
      const beam = gsap.fromTo(beamRef.current,
        { xPercent: -180, opacity: 0 },
        { xPercent: 460, opacity: 0.7, duration: 5.5,
          ease: "sine.inOut", repeat: -1, repeatDelay: 4.2, paused: true });
      loops.push(beam);
    }
    if (ambientRef.current) {
      const ambient = gsap.to(ambientRef.current, {
        x: 35, y: -16, duration: 9, ease: "sine.inOut",
        yoyo: true, repeat: -1, paused: true,
      });
      loops.push(ambient);
    }

    function setVisible(visible) {
      if (visible && !revealed) {
        revealed = true;
        intro.play();
      }
      if (revealed) loops.forEach((tween) => visible ? tween.resume() : tween.pause());
    }

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        setVisible(entry.isIntersecting);
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
      observer.observe(root);
    } else {
      setVisible(true);
    }

    return () => {
      observer?.disconnect();
      loops.forEach((tween) => tween.kill());
      intro.revert();
    };
  }, []);

  const tileStats = [stats[0], stats[1], stats[3], stats[4]];

  return (
    <section id="stats" ref={sectionRef} aria-labelledby="stats-heading"
      className="relative isolate overflow-hidden bg-[#F1F3F4] px-4 py-20 text-[#252B33] sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      {/* Faint technical graph paper; gray instead of red-heavy decoration. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.56]"
        style={{ backgroundImage: "linear-gradient(rgba(100,110,121,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(100,110,121,.07) 1px,transparent 1px)", backgroundSize: "86px 86px" }} />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-36 h-[480px] w-[480px] rounded-full"
        style={{ background: "radial-gradient(circle,rgba(147,29,19,.10),transparent 67%)" }} />

      <div className="relative z-10 mx-auto w-full max-w-[1380px]">
        <div className="mb-10 flex flex-col items-start justify-between gap-5 sm:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-[780px]">
            <div ref={eyebrowRef} className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.26em] text-[#8D342B] sm:text-xs">
              <span className="h-[6px] w-[6px] rotate-45 bg-[#931D13]" />
              The work behind the name
              <span className="ml-1 text-[#8C939A]">/ Infant Jesus Industries</span>
            </div>
            <h2 id="stats-heading" ref={headingRef}
              className="text-[clamp(2.65rem,6.1vw,6.4rem)] font-semibold leading-[.99] tracking-[-.069em]">
              Our <span className="text-[#931D13]">Statistics.</span>
            </h2>
          </div>
          <p ref={descriptionRef} className="max-w-[320px] border-l-2 border-[#B1BAC0] pl-5 text-[13px] leading-[1.8] text-[#66707A] sm:text-sm">
            A closer look at the people, place, and fabrication work behind our name.
          </p>
        </div>

        {/* The steel console: one bold hero metric + four supporting metrics. */}
        <div ref={stageRef} className="relative overflow-hidden rounded-[24px] border border-white/70 bg-[#D5DADE] p-[5px] shadow-[0_32px_90px_rgba(36,44,54,.16)] sm:rounded-[30px] sm:p-[7px] lg:rounded-[36px]"
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse" || !stageRef.current) return;
            const rect = event.currentTarget.getBoundingClientRect();
            stageRef.current.style.setProperty("--spot-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
            stageRef.current.style.setProperty("--spot-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
          }}
          onPointerLeave={() => {
            stageRef.current?.style.setProperty("--spot-x", "72%");
            stageRef.current?.style.setProperty("--spot-y", "28%");
          }}
          style={{ "--spot-x": "72%", "--spot-y": "28%" }}>
          {/* Decorative shutter panels open once when this section enters view. */}
          <div ref={shutterLeftRef} aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-30 w-1/2 bg-[#7B858E] shadow-[8px_0_24px_rgba(0,0,0,.12)] motion-reduce:hidden"
            style={{ background: "linear-gradient(100deg,#515C66,#A8B1BA 45%,#65717A)" }} />
          <div ref={shutterRightRef} aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2 bg-[#89939C] shadow-[-8px_0_24px_rgba(0,0,0,.12)] motion-reduce:hidden"
            style={{ background: "linear-gradient(260deg,#515C66,#AFB8C0 45%,#65717A)" }} />

          <div className="relative grid overflow-hidden rounded-[19px] lg:grid-cols-[minmax(300px,.83fr)_minmax(0,1.35fr)] lg:rounded-[29px]">
            {/* Cinematic feature metric: the confirmed number 4. */}
            <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#931D13] px-7 py-8 text-white sm:min-h-[480px] sm:px-10 sm:py-10 lg:min-h-[508px] lg:px-11">
              <div className="pointer-events-none absolute inset-0" aria-hidden="true"
                style={{ background: "radial-gradient(circle at 85% 34%,rgba(255,255,255,.15),transparent 43%),linear-gradient(125deg,rgba(40,5,4,.15),transparent 64%)" }} />
              <div ref={ambientRef} aria-hidden="true" className="pointer-events-none absolute -right-32 top-12 h-[380px] w-[380px] rounded-full border border-white/15" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-36 h-[240px] w-[240px] rounded-full border border-white/10" />
              <svg aria-hidden="true" viewBox="0 0 480 440" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full opacity-[.16]">
                <g fill="none" stroke="white" strokeWidth="1">
                  <path d="M-20 330 210 100l185 185M50 440l250-250M165 440l250-250M-20 100 140-60M260-20l220 220" />
                  <path d="M-30 388H490M-30 406H490M-30 424H490" />
                  <circle cx="363" cy="128" r="115" /><circle cx="363" cy="128" r="71" />
                </g>
              </svg>

              <div className="relative flex items-start justify-between gap-4">
                <span className="text-[10px] font-semibold uppercase tracking-[.24em] text-white/75">
                  / 03 &nbsp; Core disciplines
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-white/10">
                  <Glyph type="fabrication" />
                </span>
              </div>
              <div className="relative py-7">
                <div className="relative flex items-start">
                  <strong ref={coreNumberRef} className="block text-[clamp(7rem,15vw,14rem)] font-semibold leading-[.75] tracking-[-.105em] tabular-nums">04</strong>
                  <span className="mt-3 ml-4 h-[9px] w-[9px] rotate-45 bg-white/80 sm:mt-5" />
                </div>
                <h3 className="mt-8 max-w-[330px] text-[clamp(1.5rem,2.8vw,2.5rem)] font-semibold leading-[1.1] tracking-[-.04em]">
                  Core Specializations
                </h3>
                <p className="mt-4 max-w-[340px] text-[13px] leading-[1.8] text-white/75">
                  Metalwork for everyday spaces, commercial requirements, and structural needs.
                </p>
              </div>
              <div className="relative border-t border-white/25 pt-5">
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {specializations.map((name, i) => (
                    <span key={name} className="text-[10px] font-medium tracking-[.025em] text-white/85">
                      <span className="mr-1.5 text-white/45">0{i + 1}</span>{name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Four restrained metallic tiles with animated numeric counters. */}
            <div className="relative overflow-hidden bg-[#E3E6E9] p-3 sm:p-5 lg:p-6">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0"
                style={{ background: "radial-gradient(circle at var(--spot-x,72%) var(--spot-y,28%),rgba(255,255,255,.93),transparent 57%)" }} />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.45]"
                style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent 0px,transparent 54px,rgba(91,102,112,.12) 55px,transparent 56px)" }} />
              <div ref={beamRef} aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-[34%] -skew-x-[17deg] opacity-0"
                style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.72),transparent)" }} />

              <div className="relative z-20 grid grid-cols-2 gap-3 sm:gap-4">
                {tileStats.map((stat, index) => (
                  <article key={stat.label} ref={(el) => { tilesRef.current[index] = el; }} className="min-w-0 [perspective:900px]">
                    <div className={`group relative flex min-h-[177px] flex-col justify-between overflow-hidden rounded-[17px] border px-4 py-5 transition-[box-shadow,transform,border-color] duration-500 hover:-translate-y-1 hover:border-[#B1B7BE] hover:shadow-[0_18px_32px_rgba(54,63,71,.12)] sm:min-h-[222px] sm:rounded-[22px] sm:p-6 lg:min-h-[222px] ${index === 3 ? "border-[#B9C0C6] bg-[#CBD1D6]" : "border-[#CFD5D9] bg-white/85"}`}>
                      <div className="flex items-start justify-between gap-2">
                        <span className="grid h-10 w-10 place-items-center rounded-[12px] border border-[#D3D9DC] bg-[#F4F6F7] text-[#931D13] transition-[background,color] duration-500 group-hover:bg-[#931D13] group-hover:text-white">
                          <Glyph type={stat.icon} />
                        </span>
                        <span className="text-[10px] font-semibold tracking-[.19em] text-[#9EA6AD]">/{stat.id}</span>
                      </div>
                      <div className="mt-7">
                        <strong ref={(el) => { numbersRef.current[index] = el; }}
                          className={`block font-semibold leading-none tracking-[-.065em] text-[#2D3540] tabular-nums ${stat.display ? "text-[clamp(1.7rem,3.1vw,3.3rem)]" : "text-[clamp(2.9rem,5.2vw,5rem)]"}`}>
                          {formatStat(stat)}
                        </strong>
                        <span className="mt-4 block text-[11px] font-medium leading-[1.5] text-[#66707A] sm:text-[13px]">{stat.label}</span>
                        {stat.value == null && !stat.display && (
                          <span className="mt-1.5 block text-[9px] tracking-wide text-[#9AA2A9]">Awaiting confirmation</span>
                        )}
                      </div>
                      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#931D13] transition-transform duration-500 group-hover:scale-x-100" />
                    </div>
                  </article>
                ))}
              </div>
              <div className="relative z-20 mt-4 flex items-center justify-between gap-2 px-1 text-[9px] font-semibold uppercase tracking-[.19em] text-[#7A838C] sm:mt-5 sm:px-2">
                <span>Precision in every detail</span>
                <span className="text-[#931D13]">IJI / STATS</span>
              </div>
            </div>
          </div>
          <div ref={lineRef} aria-hidden="true" className="absolute bottom-0 left-0 z-20 h-[3px] w-full origin-left bg-[#931D13]" />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1 text-[10px] font-medium uppercase tracking-[.15em] text-[#86909A]">
          <span>Infant Jesus Industries</span>
          <span>Trichy · Tamil Nadu</span>
        </div>
      </div>
    </section>
  );
}
