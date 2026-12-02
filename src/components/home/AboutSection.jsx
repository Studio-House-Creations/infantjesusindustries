import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Infant Jesus Industries — The Living Blueprint / About section — refined integrated selector.
 * Complete replacement component. Requires React, GSAP, lucide-react,
 * Tailwind (optional: all essential styling is included below), and
 * react-router-dom (already used in your App).
 *
 * No ScrollTrigger, gsap.context, external assets, fabricated statistics,
 * or hard-coded screenshots. The animated fabrication studies are SVGs.
 */
const BRAND = "#931D13";
const SERVICES = [
  {
    id: "01", name: "Modern Grill Gates", label: "ENTRANCES & GRILLS",
    detail: "Tailored gate and grill fabrication for distinctive entrances and practical daily use.",
    kind: "gate",
  },
  {
    id: "02", name: "Truss Works", label: "STRUCTURAL FRAMEWORK",
    detail: "Steel truss systems and framework shaped for the demands of each space.",
    kind: "truss",
  },
  {
    id: "03", name: "Stainless Steel", label: "FINISHED METALWORK",
    detail: "Stainless steel features and architectural details with a clean, functional finish.",
    kind: "railing",
  },
  {
    id: "04", name: "Rolling Shutters", label: "COMMERCIAL ACCESS",
    detail: "Rolling shutter fabrication designed around openings and everyday access needs.",
    kind: "shutter",
  },
];

function StudyDrawing({ kind }) {
  const common = {
    fill: "none", stroke: "#48515B", strokeWidth: 4,
    strokeLinecap: "round", strokeLinejoin: "round",
  };
  return (
    <svg viewBox="0 0 650 430" className="iji-lb-drawing" role="img" aria-label={`${kind} fabrication technical illustration`}>
      <defs>
        <linearGradient id="iji-lb-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E7EBEF" />
          <stop offset=".45" stopColor="#AAB1B9" />
          <stop offset="1" stopColor="#F8F9FA" />
        </linearGradient>
        <linearGradient id="iji-lb-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#BE3A2E" />
          <stop offset="1" stopColor="#7B130D" />
        </linearGradient>
        <filter id="iji-lb-shadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#2A3039" floodOpacity=".12" />
        </filter>
      </defs>

      {/* Engineering reference markings remain steady while the study changes. */}
      <g stroke="#8C959E" strokeWidth="1" opacity=".38">
        <path d="M30 58h590M30 370h590M85 22v390M565 22v390" strokeDasharray="4 8" />
        <path d="M45 70h25M57 58v24M580 70h25M592 58v24M45 360h25M57 348v24M580 360h25M592 348v24" />
      </g>
      <g fill="#7D8690" fontSize="10" fontFamily="monospace" letterSpacing="3">
        <text x="34" y="46">ELEVATION / 01</text>
        <text x="480" y="398">NTS · STUDY</text>
      </g>

      {kind === "gate" && (
        <g filter="url(#iji-lb-shadow)" transform="translate(42 34)">
          <path d="M80 90H520V310H80Z" fill="url(#iji-lb-metal)" stroke="#49545E" strokeWidth="9" />
          <path d="M300 91V308" {...common} strokeWidth="8" />
          <rect x="93" y="102" width="192" height="192" fill="#E6E9ED" stroke="#49545E" strokeWidth="2" />
          <rect x="315" y="102" width="192" height="192" fill="#E6E9ED" stroke="#49545E" strokeWidth="2" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} opacity=".91">
              <path d={`M${107 + i * 27} 106v184M${329 + i * 27} 106v184`} stroke="#75808B" strokeWidth="6" />
            </g>
          ))}
          <path d="M94 190h190M316 190h190" stroke="url(#iji-lb-red)" strokeWidth="14" />
          <path d="M94 118h190M316 118h190" stroke="#F9FAFB" strokeWidth="4" />
          <path d="M275 194h6M319 194h6" stroke="#39424C" strokeWidth="5" strokeLinecap="round" />
          <path d="M75 326h450" stroke="#AAB1B9" strokeWidth="2" />
        </g>
      )}
      {kind === "truss" && (
        <g filter="url(#iji-lb-shadow)" transform="translate(40 25)">
          <path d="M70 284h470M70 284L305 74L540 284" stroke="#394550" strokeWidth="11" fill="none" strokeLinejoin="round" />
          <path d="M106 284L305 111L502 284" stroke="url(#iji-lb-red)" strokeWidth="8" fill="none" />
          <path d="M70 284L166 199L214 284L263 150L305 284L349 150L397 284L445 199L540 284" {...common} />
          <path d="M166 199h279M214 284l91-173 92 173" stroke="#7E8A96" strokeWidth="3" fill="none" />
          {[70,165,260,350,445,540].map((x) => <path key={x} d={`M${x} 282v53`} stroke="#626D78" strokeWidth="13" />)}
          <path d="M50 338H560" stroke="#A6AEB7" strokeWidth="3" />
        </g>
      )}
      {kind === "railing" && (
        <g filter="url(#iji-lb-shadow)" transform="translate(33 18)">
          <path d="M65 130L560 80" stroke="url(#iji-lb-red)" strokeWidth="18" strokeLinecap="square" />
          <path d="M65 170L560 120" stroke="#ADB5BE" strokeWidth="11" strokeLinecap="square" />
          <path d="M65 302L560 252" stroke="#677581" strokeWidth="14" strokeLinecap="square" />
          {Array.from({ length: 8 }, (_, i) => {
            const x = 78 + i * 65;
            const y = 128 - i * 6.6;
            return <path key={i} d={`M${x} ${y}v160`} stroke={i % 2 === 0 ? "#485661" : "#9EA8B2"} strokeWidth="10" />;
          })}
          <path d="M63 314L564 264" stroke="#D6DCE2" strokeWidth="4" />
        </g>
      )}
      {kind === "shutter" && (
        <g filter="url(#iji-lb-shadow)" transform="translate(45 15)">
          <rect x="82" y="80" width="445" height="253" rx="4" fill="#E0E5E9" stroke="#49555F" strokeWidth="12" />
          <rect x="94" y="92" width="421" height="226" fill="url(#iji-lb-metal)" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M95 ${109 + i * 21}h418`} stroke={i === 4 ? BRAND : "#798490"} strokeWidth={i === 4 ? 9 : 5} />
          ))}
          <path d="M72 76h465" stroke="#46525D" strokeWidth="19" strokeLinecap="square" />
          <rect x="76" y="59" width="457" height="25" rx="12" fill="url(#iji-lb-red)" />
          <path d="M105 326h405" stroke="#38434D" strokeWidth="10" />
        </g>
      )}
    </svg>
  );
}

const STYLES = `
.iji-lb { --iji-red:#931D13; --iji-ink:#272D34; --iji-gray:#66717D; position:relative; isolation:isolate; overflow:hidden; background:#F3F4F6; color:var(--iji-ink); padding:104px 0 72px; }
.iji-lb *, .iji-lb *::before, .iji-lb *::after {box-sizing:border-box}
.iji-lb-bg {position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:-1;background:radial-gradient(ellipse 60% 55% at 90% 35%,#FFFFFF 0%,transparent 88%),linear-gradient(115deg,#F6F7F8 0%,#EEF0F2 60%,#E5E8EC 100%)}
.iji-lb-bg::after {content:"";position:absolute;inset:0;opacity:.30;background-image:linear-gradient(90deg,transparent calc(100% - 1px),#C9CFD5 calc(100% - 1px)),linear-gradient(transparent calc(100% - 1px),#D4D8DE calc(100% - 1px));background-size:92px 92px;mask-image:linear-gradient(90deg,transparent 0%,#000 38%,#000 100%)}
.iji-lb-ambient {position:absolute;right:-19%;top:-60%;width:950px;height:950px;border:1px solid rgba(80,90,101,.095);border-radius:50%;pointer-events:none}
.iji-lb-ambient::before {content:"";position:absolute;inset:100px;border:1px solid rgba(147,29,19,.09);border-radius:50%}
.iji-lb-wrap {width:min(1450px,100%);margin-inline:auto;padding-inline:clamp(23px,5.2vw,84px)}
.iji-lb-top {display:flex;justify-content:space-between;align-items:center;gap:15px;padding-bottom:30px;border-bottom:1px solid #CCD1D7}
.iji-lb-eyebrow {display:flex;align-items:center;gap:14px;font-size:11px;font-weight:800;letter-spacing:.22em;color:var(--iji-red)}
.iji-lb-square {height:10px;width:10px;flex:none;border:2px solid var(--iji-red);transform:rotate(45deg)}
.iji-lb-location {font-family:ui-monospace,monospace;font-size:10px;font-weight:600;letter-spacing:.16em;color:#7C858D}
.iji-lb-main {display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);gap:clamp(24px,3.4vw,54px);align-items:center;padding:68px 0 45px}
.iji-lb-copy {position:relative;z-index:3}
.iji-lb-index {display:flex;align-items:center;gap:13px;margin-bottom:28px;font-family:ui-monospace,monospace;font-size:12px;font-weight:700;letter-spacing:.16em;color:#89939C}
.iji-lb-index::before {content:"";display:block;width:46px;height:1px;background:var(--iji-red)}
.iji-lb-title {margin:0;font-size:clamp(34px,4.25vw,68px);font-weight:700;letter-spacing:-.07em;line-height:1.07}
.iji-lb-title-wrap {display:block;overflow:hidden;padding-right:10px;padding-bottom:.07em}
.iji-lb-title-line {display:block;white-space:nowrap;width:max-content;max-width:none}
.iji-lb-title .iji-lb-red {color:var(--iji-red)}
.iji-lb-title .iji-lb-steel {color:#77828C}
.iji-lb-description {max-width:560px;margin:29px 0 0;font-size:clamp(14px,1.15vw,17px);line-height:1.85;color:#69737D}
.iji-lb-actions {display:flex;flex-wrap:wrap;align-items:center;gap:22px;margin-top:32px}
.iji-lb-cta {display:inline-flex;align-items:center;gap:32px;padding:16px 18px 16px 23px;background:var(--iji-red);color:white;text-decoration:none;border-radius:4px;font-size:12px;font-weight:800;letter-spacing:.06em;box-shadow:0 15px 35px rgba(147,29,19,.17);transition:transform .3s,box-shadow .3s}
.iji-lb-cta:hover {transform:translateY(-3px);box-shadow:0 18px 32px rgba(147,29,19,.25)}
.iji-lb-cta-icon {width:32px;height:32px;border:1px solid rgba(255,255,255,.4);display:grid;place-items:center;transition:transform .35s}
.iji-lb-cta:hover .iji-lb-cta-icon {transform:rotate(45deg)}
.iji-lb-side-note {font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.16em;color:#939CA4;text-transform:uppercase}
.iji-lb-explorer{min-width:0;position:relative;z-index:2}
.iji-lb-service-head span{white-space:nowrap}
.iji-lb-feature {position:relative;height:clamp(345px,32vw,445px);min-width:0}
.iji-lb-feature-surface {position:absolute;inset:12px 0 8px;background:linear-gradient(150deg,rgba(255,255,255,.95),#DFE4E8 64%,#D6DCE1);box-shadow:0 40px 75px rgba(69,78,89,.15),inset 1px 1px 0 white;clip-path:polygon(0 0,92% 0,100% 8%,100% 100%,8% 100%,0 92%);border:1px solid rgba(138,149,160,.2)}
.iji-lb-feature-inner {position:absolute;inset:30px 27px 32px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.iji-lb-feature-top {display:flex;justify-content:space-between;gap:10px;align-items:flex-start;position:relative;z-index:3}
.iji-lb-figure-label {font-family:ui-monospace,monospace;color:#7F8994;font-size:10px;font-weight:700;letter-spacing:.2em}
.iji-lb-roundel {width:61px;height:61px;border:1px dashed #C1C9D1;border-radius:50%;display:grid;place-items:center;position:relative;color:var(--iji-red);font-family:ui-monospace,monospace;font-size:10px}
.iji-lb-roundel::after {content:"";position:absolute;inset:10px;border:1px solid #D2D7DD;border-radius:50%}
.iji-lb-figure {position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.iji-lb-figure::after {content:"";position:absolute;inset:10% 5%;background:radial-gradient(circle at center,rgba(255,255,255,.6),transparent 65%);pointer-events:none}
.iji-lb-drawing-wrap {width:100%;height:100%;position:relative;z-index:1;display:flex;align-items:center;justify-content:center}
.iji-lb-drawing {display:block;width:100%;max-height:100%;overflow:visible}
.iji-lb-feature-bottom {display:flex;justify-content:space-between;align-items:flex-end;gap:12px;position:relative;z-index:3}
.iji-lb-work-name {font-size:clamp(18px,1.5vw,25px);font-weight:700;letter-spacing:-.035em;color:#333D46}
.iji-lb-work-sub {margin-top:7px;font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.14em;color:#8D969F}
.iji-lb-feature-count {font-family:ui-monospace,monospace;font-size:12px;white-space:nowrap;color:var(--iji-red);font-weight:700}
.iji-lb-led {position:absolute;left:0;top:12%;height:28%;width:3px;background:linear-gradient(transparent,var(--iji-red),transparent);box-shadow:0 0 20px rgba(147,29,19,.23)}
.iji-lb-corner {position:absolute;right:-10px;bottom:-9px;width:79px;height:79px;border-right:1px solid rgba(147,29,19,.3);border-bottom:1px solid rgba(147,29,19,.3)}
.iji-lb-service-head {display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:11px;padding:0 0 11px;border-bottom:1px solid #BFC6CD}
.iji-lb-service-head h3 {margin:0;font-size:clamp(17px,1.55vw,23px);font-weight:700;letter-spacing:-.04em;color:#303942}
.iji-lb-service-head span {font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.17em;color:#828B95}
.iji-lb-service-row {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:13px;border:1px solid #CDD3DA;background:rgba(255,255,255,.42);overflow:hidden}
.iji-lb-service {border:0;border-right:1px solid #CFD4D9;outline-offset:-4px;background:transparent;padding:13px 9px 13px;text-align:left;cursor:pointer;min-height:81px;position:relative;transition:background .25s ease,transform .25s ease}
.iji-lb-service:first-child {padding-left:12px}
.iji-lb-service:last-child {border-right:0}
.iji-lb-service::before {content:"";position:absolute;left:0;bottom:0;width:0;height:3px;background:var(--iji-red);transition:width .4s ease}
.iji-lb-service:hover,.iji-lb-service.is-active {background:rgba(255,255,255,.48)}
.iji-lb-service.is-active::before {width:100%}
.iji-lb-service-num {display:block;font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#929BA4;margin-bottom:8px}
.iji-lb-service.is-active .iji-lb-service-num {color:var(--iji-red)}
.iji-lb-service-name {display:flex;align-items:center;justify-content:space-between;gap:3px;font-size:clamp(11px,1.04vw,14px);font-weight:750;letter-spacing:-.02em;line-height:1.25;color:#4A5560}
.iji-lb-service.is-active .iji-lb-service-name {color:var(--iji-red)}
.iji-lb-service-arrow {color:#9CA4AD;transition:transform .3s,color .3s;flex:none}
.iji-lb-service:hover .iji-lb-service-arrow,.iji-lb-service.is-active .iji-lb-service-arrow {transform:translate(2px,-2px);color:var(--iji-red)}
.iji-lb-service-description {display:block;margin-top:5px;font-size:9px;line-height:1.4;color:#9AA3AC;letter-spacing:.01em}
.iji-lb-service.is-active .iji-lb-service-description {color:#6E7882}
.iji-lb-footer {display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:24px;font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#929BA4}
.iji-lb-footer-dot {display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--iji-red);margin-right:10px}
@media (max-width:1090px) { .iji-lb-title{font-size:clamp(33px,4vw,55px)} .iji-lb-main{gap:24px} .iji-lb-feature{height:365px} .iji-lb-feature-inner{inset:24px 20px 28px} .iji-lb-service-name{font-size:11px} .iji-lb-service-arrow{display:none} }
@media (min-width:768px) and (max-width:960px) { .iji-lb-main{grid-template-columns:1fr;gap:34px;padding:50px 0 38px} .iji-lb-title{font-size:clamp(45px,6vw,68px)} .iji-lb-feature{height:465px} .iji-lb-service-name{font-size:15px} }
@media (max-width:767px) { .iji-lb{padding:77px 0 48px} .iji-lb-top{padding-bottom:21px} .iji-lb-location{font-size:8px;text-align:right;letter-spacing:.08em} .iji-lb-eyebrow{font-size:9px;letter-spacing:.15em} .iji-lb-main{grid-template-columns:1fr;padding:40px 0 22px;gap:34px} .iji-lb-title{font-size:clamp(29px,8.3vw,57px)} .iji-lb-index{margin-bottom:21px} .iji-lb-description{margin-top:20px;font-size:14px;line-height:1.78} .iji-lb-actions{margin-top:24px} .iji-lb-feature{height:390px} .iji-lb-service-head{align-items:center} .iji-lb-service-row{grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:12px} .iji-lb-service{min-height:68px;padding:10px 14px 11px;border-right:1px solid #CFD4D9} .iji-lb-service:nth-child(2){border-right:0} .iji-lb-service:nth-child(-n+2){border-bottom:1px solid #CFD4D9} .iji-lb-service:nth-child(3){padding-left:14px} .iji-lb-service:first-child{padding-left:14px} .iji-lb-service-name{font-size:14px} .iji-lb-service-description{font-size:9px} .iji-lb-footer{font-size:8px;letter-spacing:.05em} }
@media (max-width:420px) { .iji-lb-feature{height:323px} .iji-lb-feature-inner{inset:18px 13px 22px} .iji-lb-roundel{height:44px;width:44px} .iji-lb-work-name{font-size:17px} .iji-lb-title{font-size:clamp(28px,8.3vw,35px)} .iji-lb-service{min-height:68px} .iji-lb-service-name{font-size:12px} .iji-lb-side-note{font-size:9px} .iji-lb-service-head span{font-size:8px} }
@media (prefers-reduced-motion:reduce) { .iji-lb *, .iji-lb *::before,.iji-lb *::after {animation:none!important;transition:none!important} }
`;

export default function AboutSection() {
  const sectionRef = useRef(null);
  const drawingRef = useRef(null);
  const ambientRef = useRef(null);
  const roundelRef = useRef(null);
  const ledRef = useRef(null);
  const [selected, setSelected] = useState(0);
  const current = SERVICES[selected];

  // Cinematic entrance, triggered only when the section comes into view.
  // Direct references and explicit cleanup avoid ScrollTrigger/context errors.
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const query = (selector) => Array.from(root.querySelectorAll(selector));
    const top = query("[data-lb-top]");
    const label = query("[data-lb-label]");
    const headline = query("[data-lb-line]");
    const description = query("[data-lb-description]");
    const actions = query("[data-lb-action]");
    const feature = query("[data-lb-feature]");
    const services = query("[data-lb-service]");
    const serviceTitle = query("[data-lb-services-title]");
    const all = [...top, ...label, ...headline, ...description, ...actions, ...feature, ...services, ...serviceTitle];

    gsap.set(top, { y: -12, opacity: 0 });
    gsap.set(label, { y: 15, opacity: 0 });
    gsap.set(headline, { yPercent: 115, opacity: 0, filter: "blur(7px)" });
    gsap.set(description, { y: 25, opacity: 0 });
    gsap.set(actions, { y: 20, opacity: 0 });
    gsap.set(feature, { y: 46, rotationY: -6, scale: 0.96, opacity: 0 });
    gsap.set(serviceTitle, { y: 16, opacity: 0 });
    gsap.set(services, { y: 24, opacity: 0 });

    let animation;
    let played = false;
    const start = () => {
      if (played) return;
      played = true;
      animation = gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(top, { y: 0, opacity: 1, duration: 0.65 })
        .to(label, { y: 0, opacity: 1, duration: 0.55 }, "-=.35")
        .to(headline, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 1.05, stagger: 0.13 }, "-=.33")
        .to(feature, { y: 0, rotationY: 0, scale: 1, opacity: 1, duration: 1.25, ease: "expo.out" }, "-=1.05")
        .to(description, { y: 0, opacity: 1, duration: 0.75 }, "-=.72")
        .to(actions, { y: 0, opacity: 1, duration: 0.75 }, "-=.60")
        .to(serviceTitle, { y: 0, opacity: 1, duration: 0.65 }, "-=.50")
        .to(services, { y: 0, opacity: 1, stagger: 0.075, duration: 0.6 }, "-=.35");
    };
    let observer;
    if (typeof IntersectionObserver === "undefined") start();
    else {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) { start(); observer.disconnect(); }
      }, { threshold: 0.14 });
      observer.observe(root);
    }
    return () => {
      observer?.disconnect();
      animation?.kill();
      gsap.killTweensOf(all);
      gsap.set(all, { clearProps: "all" });
    };
  }, []);

  // The steel ring and laser-like edge move only while the About section is onscreen.
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = sectionRef.current;
    if (!root) return;
    const ambient = gsap.timeline({ paused: true, repeat: -1 });
    if (roundelRef.current) ambient.to(roundelRef.current, { rotation: 360, duration: 38, ease: "none" }, 0);
    if (ambientRef.current) ambient.to(ambientRef.current, { rotation: 10, duration: 18, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0);
    if (ledRef.current) ambient.fromTo(ledRef.current, { y: -60 }, { y: 240, duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0);
    let observer;
    if (typeof IntersectionObserver === "undefined") ambient.play();
    else {
      observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? ambient.play() : ambient.pause(), { threshold: 0 });
      observer.observe(root);
    }
    return () => { observer?.disconnect(); ambient.kill(); };
  }, []);

  // Re-focus the SVG fabrication study when a category is selected.
  useLayoutEffect(() => {
    const element = drawingRef.current;
    if (!element || typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(element,
      { opacity: 0, y: 16, scale: 0.975, filter: "blur(7px)" },
      { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.65, ease: "power3.out", overwrite: true }
    );
    return () => { tween.kill(); gsap.set(element, { clearProps: "all" }); };
  }, [selected]);

  return (
    <section ref={sectionRef} id="about" className="iji-lb" aria-labelledby="iji-lb-heading">
      <style>{STYLES}</style>
      <div className="iji-lb-bg" aria-hidden="true"><div ref={ambientRef} className="iji-lb-ambient" /></div>
      <div className="iji-lb-wrap">
        <div className="iji-lb-top" data-lb-top>
          <div className="iji-lb-eyebrow"><span className="iji-lb-square" /> INSIDE INFANT JESUS INDUSTRIES</div>
          <div className="iji-lb-location">TRICHY&nbsp; / &nbsp;TAMIL NADU&nbsp; / &nbsp;INDIA</div>
        </div>

        <div className="iji-lb-main">
          <div className="iji-lb-copy">
            <div className="iji-lb-index" data-lb-label>THE PEOPLE & THE PROCESS</div>
            <h2 className="iji-lb-title" id="iji-lb-heading">
              <span className="iji-lb-title-wrap"><span data-lb-line className="iji-lb-title-line">Crafted in <span className="iji-lb-red">steel.</span></span></span>
              <span className="iji-lb-title-wrap"><span data-lb-line className="iji-lb-title-line iji-lb-steel">Made for you.</span></span>
            </h2>
            <p className="iji-lb-description" data-lb-description>
              At Infant Jesus Industries, we turn practical ideas into purposeful metalwork.
              From modern grill gates and steel trusses to stainless steel features and rolling
              shutters, every project begins with the space and the people who use it.
            </p>
            <div className="iji-lb-actions" data-lb-action>
              <Link className="iji-lb-cta" to="/contact">
                Let's build together <span className="iji-lb-cta-icon"><ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" /></span>
              </Link>
              <span className="iji-lb-side-note">STEEL / DESIGN / FABRICATION</span>
            </div>
          </div>

          <div className="iji-lb-explorer">
            {/* Controls and drawing stay together, so no scroll back is needed. */}
            <div className="iji-lb-service-head" data-lb-services-title>
              <h3>What we shape.</h3>
              <span>SELECT A CRAFT / 01—04</span>
            </div>
            <div className="iji-lb-service-row" role="group" aria-label="Choose a fabrication study">
              {SERVICES.map((service, index) => (
                <button key={service.id} type="button" data-lb-service
                  className={`iji-lb-service ${selected === index ? "is-active" : ""}`}
                  aria-pressed={selected === index}
                  aria-controls="iji-lb-visual-study"
                  onClick={() => setSelected(index)}
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") setSelected(index); }}
                >
                  <span className="iji-lb-service-num">/ {service.id}</span>
                  <span className="iji-lb-service-name">{service.name}<MoveUpRight className="iji-lb-service-arrow" size={14} strokeWidth={1.6} aria-hidden="true" /></span>
                  <span className="iji-lb-service-description">{service.label}</span>
                </button>
              ))}
            </div>
            <div id="iji-lb-visual-study" className="iji-lb-feature" data-lb-feature aria-label={`Technical study: ${current.name}`}>
              <div className="iji-lb-feature-surface" />
              <div ref={ledRef} className="iji-lb-led" aria-hidden="true" />
              <div className="iji-lb-feature-inner">
                <div className="iji-lb-feature-top">
                <span className="iji-lb-figure-label">THE LIVING BLUEPRINT<br />FIG — {current.id}</span>
                <div className="iji-lb-roundel" ref={roundelRef} aria-hidden="true">IJI</div>
              </div>
              <div className="iji-lb-figure">
                <div ref={drawingRef} key={current.kind} className="iji-lb-drawing-wrap"><StudyDrawing kind={current.kind} /></div>
              </div>
              <div className="iji-lb-feature-bottom">
                <div>
                  <div className="iji-lb-work-name">{current.name}</div>
                  <div className="iji-lb-work-sub">{current.label}</div>
                </div>
                <span className="iji-lb-feature-count">{current.id} / 04</span>
              </div>
              </div>
              <div className="iji-lb-corner" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="iji-lb-footer">
          <span><span className="iji-lb-footer-dot" /> BUILT AROUND YOUR REQUIREMENTS</span>
          <span>INFANT JESUS INDUSTRIES</span>
        </div>
      </div>
    </section>
  );
}
