import React, { useEffect, useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronUp,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import Logo from "../assets/logo.webp";

/* Infant Jesus Industries — FORGED SIGNATURE footer.
   - React Router routes: /, /services, /projects, /contact
   - In-page home anchors: /#about and /#testimonials
   - Requires React, react-router-dom, Tailwind CSS, GSAP and lucide-react.
   - No ScrollTrigger or gsap.context() dependency.
   - Contact details below are preserved from the supplied footer; verify before launch.
*/

const WHATSAPP =
  "https://wa.me/919514362694?text=" +
  encodeURIComponent(
    "Hello Infant Jesus Industries, I'd like to discuss a fabrication project."
  );

// Set the confirmed official Studio House website URL here to activate the credit link.
// Example format: "https://www.yourdomain.com" (do not use the example itself).
const STUDIO_HOUSE_WEBSITE = "";

const pageLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/#about" },
  { label: "Our Services", to: "/services" },
  { label: "Our Works", to: "/projects" },
  { label: "Testimonials", to: "/#testimonials" },
  { label: "Contact", to: "/contact" },
];

const workLinks = [
  { label: "Modern Grill Gates", to: "/services" },
  { label: "Truss Works", to: "/services" },
  { label: "Stainless Steel Works", to: "/services" },
  { label: "Rolling Shutters", to: "/services" },
];

// Official social profiles supplied by Infant Jesus Industries.
const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/infant_jesus_industries?utm_source=qr",
    Icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/19BXFMcC4f/?mibextid=wwXIfr",
    Icon: FaFacebookF,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@infantjesusindustries-trichy?si=okhvsqY5oFxQtJSo",
    Icon: FaYoutube,
  },
];

function FooterLinks({ title, links, location, showActive = true }) {
  const currentPath = location.pathname.replace(/\/+$/, "") || "/";
  return (
    <nav aria-label={title} data-footer-reveal className="min-w-0">
      <h3 className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#931D13] sm:text-[11px]">
        {title}
      </h3>
      <ul className="space-y-3.5">
        {links.map((link) => {
          const [targetPath, targetSection] = link.to.split("#");
          const active = showActive &&
            currentPath === (targetPath || "/") &&
            (targetSection
              ? location.hash === `#${targetSection}`
              : link.to === "/" ? !location.hash : true);
          return (
            <li key={link.label}>
              <Link
                to={link.to}
                aria-current={active ? (targetSection ? "location" : "page") : undefined}
                className={`iji-footer-link group inline-flex items-center gap-2.5 text-[13px] font-medium transition-colors duration-300 hover:text-[#931D13] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#931D13] sm:text-[14px] ${active ? "text-[#931D13]" : "text-[#626C77]"}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-[5px] w-[5px] shrink-0 rounded-full transition-[background-color,transform] duration-300 group-hover:scale-125 group-hover:bg-[#931D13] ${active ? "bg-[#931D13]" : "bg-[#AAB2BC]"}`}
                />
                <span className="relative">
                  {link.label}
                  <span className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-[#931D13] transition-transform duration-300 group-hover:scale-x-100 ${active ? "scale-x-100" : "scale-x-0"}`} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function PrecisionMark() {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <circle cx="130" cy="130" r="116" stroke="white" strokeOpacity=".23" strokeWidth="1" />
      <circle cx="130" cy="130" r="91" stroke="white" strokeOpacity=".12" strokeWidth="1" strokeDasharray="5 7" />
      <circle cx="130" cy="130" r="65" stroke="white" strokeOpacity=".15" strokeWidth="1" />
      <path d="M130 3v21M130 236v21M3 130h21M236 130h21" stroke="#E0A49E" strokeOpacity=".8" />
      <path d="M47 47l15 15m136 136 15 15M47 213l15-15m136-136 15-15" stroke="white" strokeOpacity=".28" />
      <circle cx="130" cy="14" r="4" fill="#D14233" />
      <circle cx="246" cy="130" r="3.5" fill="#E4A09A" />
      <circle cx="130" cy="130" r="4" fill="#D14233" />
      <path d="M124 130h-38M136 130h38M130 124V86M130 136v38" stroke="white" strokeOpacity=".2" />
    </svg>
  );
}

export default function FooterSection() {
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const ringRef = useRef(null);
  const sweepRef = useRef(null);
  const year = new Date().getFullYear();
  const location = useLocation();

  // React Router does not reliably scroll to in-page anchors on its own.
  // This handles /#about and /#testimonials from every route.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    let secondFrame;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "start",
        });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame) window.cancelAnimationFrame(secondFrame);
    };
  }, [location.pathname, location.hash]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    if (!root || !panel || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Explicitly scoped nodes avoid GSAP's "Invalid scope" failure.
    const select = (selector) => Array.from(root.querySelectorAll(selector));
    const heading = select("[data-footer-headline]");
    const description = select("[data-footer-description]");
    const actions = select("[data-footer-action]");
    const info = select("[data-footer-reveal]");
    const signature = select("[data-footer-signature]");
    const allAnimated = [panel, ...heading, ...description, ...actions, ...info, ...signature];

    const cinematic = gsap.timeline({ paused: true });
    cinematic
      .fromTo(
        panel,
        {
          opacity: 0,
          y: 72,
          rotateX: 5,
          filter: "blur(12px)",
          clipPath: "inset(8% 0% 0% 0% round 30px)",
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: "blur(0px)",
          clipPath: "inset(0% 0% 0% 0% round 30px)",
          duration: 1.35,
          ease: "power3.out",
        }
      )
      .fromTo(
        heading,
        { opacity: 0, yPercent: 65, filter: "blur(9px)" },
        {
          opacity: 1,
          yPercent: 0,
          filter: "blur(0px)",
          duration: 0.95,
          stagger: 0.13,
          ease: "power3.out",
        },
        "-=0.9"
      )
      .fromTo(
        description,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" },
        "-=0.55"
      )
      .fromTo(
        actions,
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.11,
          ease: "power3.out",
        },
        "-=0.47"
      )
      .fromTo(
        info,
        { opacity: 0, y: 33 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" },
        "-=0.28"
      )
      .fromTo(
        signature,
        { opacity: 0, y: 28, letterSpacing: "0.01em" },
        { opacity: 1, y: 0, letterSpacing: "-0.065em", duration: 1.25, ease: "power3.out" },
        "-=0.45"
      );

    // Separate infinite tweens: avoids nesting an infinite child in a looped timeline.
    const ambientTweens = [];
    if (ringRef.current) {
      ambientTweens.push(
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 52,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
          paused: true,
        })
      );
    }
    if (sweepRef.current) {
      ambientTweens.push(
        gsap.fromTo(
          sweepRef.current,
          { xPercent: -160, opacity: 0 },
          {
            xPercent: 450,
            opacity: 0.38,
            duration: 3.2,
            repeat: -1,
            repeatDelay: 4.8,
            ease: "power1.inOut",
            paused: true,
          }
        )
      );
    }

    let hasEntered = false;
    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (!hasEntered) {
              hasEntered = true;
              cinematic.play();
            }
            ambientTweens.forEach((tween) => tween.play());
          } else {
            ambientTweens.forEach((tween) => tween.pause());
          }
        },
        { threshold: 0.08 }
      );
      observer.observe(root);
    } else {
      cinematic.play();
      ambientTweens.forEach((tween) => tween.play());
    }

    return () => {
      observer?.disconnect();
      cinematic.kill();
      ambientTweens.forEach((tween) => tween.kill());
      gsap.killTweensOf(allAnimated);
      // Avoid leaving hidden or transformed nodes on React Strict Mode remounts.
      gsap.set(allAnimated, {
        clearProps: "opacity,visibility,transform,filter,clipPath,letterSpacing",
      });
      if (ringRef.current) gsap.set(ringRef.current, { clearProps: "transform" });
      if (sweepRef.current) gsap.set(sweepRef.current, { clearProps: "transform,opacity" });
    };
  }, []);

  const moveLight = (event) => {
    if (event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty(
      "--iji-light-x",
      `${((event.clientX - rect.left) / rect.width) * 100}%`
    );
    element.style.setProperty(
      "--iji-light-y",
      `${((event.clientY - rect.top) / rect.height) * 100}%`
    );
  };

  return (
    <footer
      ref={rootRef}
      id="footer"
      aria-label="Infant Jesus Industries footer"
      className="iji-footer relative isolate overflow-hidden bg-[#EEF0F3] text-[#29313B]"
    >
      <style>{`
        .iji-footer-blueprint {
          background-image:
            linear-gradient(rgba(97,111,125,.065) 1px, transparent 1px),
            linear-gradient(90deg,rgba(97,111,125,.065) 1px,transparent 1px);
          background-size: 108px 108px;
          mask-image: linear-gradient(to bottom, black, transparent 86%);
          -webkit-mask-image: linear-gradient(to bottom, black, transparent 86%);
        }
        .iji-footer-display {
          font-size: clamp(50px, 8.8vw, 145px);
          letter-spacing: -.065em;
          line-height: .85;
          white-space: nowrap;
        }
        .iji-footer-glow {
          background: radial-gradient(circle at var(--iji-light-x, 72%) var(--iji-light-y, 44%), rgba(255,255,255,.125), transparent 45%);
        }
        .iji-footer-sweep {
          background: linear-gradient(100deg, transparent, rgba(255,255,255,.18), transparent);
        }
        @media (prefers-reduced-motion: reduce) {
          .iji-footer *, .iji-footer *::before, .iji-footer *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div aria-hidden="true" className="iji-footer-blueprint pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-[36%] h-[580px] w-[580px] rounded-full bg-[#C5CBD3]/30 blur-3xl" />

      <div className="relative mx-auto max-w-[1560px] px-4 pb-7 pt-14 sm:px-7 sm:pt-20 lg:px-12 lg:pt-24 xl:px-16">
        {/* CINEMATIC CTA — polished graphite showroom surface */}
        <div className="[perspective:1600px]">
          <section
            ref={panelRef}
            onPointerMove={moveLight}
            aria-label="Start a fabrication project"
            className="iji-footer-cta relative isolate overflow-hidden rounded-[25px] border border-white/10 bg-[#242C35] text-white shadow-[0_32px_85px_rgba(30,39,48,.20)] sm:rounded-[32px]"
            style={{
              background:
                "linear-gradient(121deg,#202830 0%,#2A343F 54%,#39434D 100%)",
              "--iji-light-x": "72%",
              "--iji-light-y": "44%",
            }}
          >
            <div className="iji-footer-glow pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 opacity-[.13]" aria-hidden="true" style={{ backgroundImage: "repeating-linear-gradient(95deg,transparent 0px,transparent 59px,white 60px,transparent 61px)" }} />
            <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[42%] bg-gradient-to-l from-[#931D13]/25 to-transparent" />
            <div
              ref={sweepRef}
              aria-hidden="true"
              className="iji-footer-sweep pointer-events-none absolute -left-1/3 inset-y-0 z-[2] w-1/3 -skew-x-12"
            />

            <div className="relative z-10 grid lg:grid-cols-[minmax(0,1.18fr)_minmax(300px,.82fr)]">
              <div className="px-6 pb-12 pt-12 sm:px-10 sm:pb-16 sm:pt-16 lg:px-14 lg:pb-20 lg:pt-20 xl:px-16">
                <div data-footer-headline className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#D4DCE4] sm:text-[11px]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#DC4A3C] shadow-[0_0_15px_rgba(220,74,60,.8)]" />
                  Made with strength &amp; precision
                </div>
                <h2 className="max-w-[750px] font-semibold leading-[.99] tracking-[-.055em] text-[clamp(2.45rem,5.4vw,5.8rem)]">
                  <span className="block overflow-hidden pb-2"><span data-footer-headline className="block">Let's shape</span></span>
                  <span className="block overflow-hidden pb-2"><span data-footer-headline className="block text-[#E8ECF0]">what's <span className="text-[#F07E70]">next.</span></span></span>
                </h2>
                <p data-footer-description className="mt-4 max-w-[560px] text-[13px] leading-[1.85] text-[#CBD3DC] sm:mt-6 sm:text-[15px]">
                  From one custom gate to complete structural steelwork, we can help turn your idea into a fabrication project built for its purpose.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
                  <a
                    data-footer-action
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-[#931D13] py-2 pl-5 pr-2 text-[11px] font-bold uppercase tracking-[.12em] text-white shadow-[0_12px_30px_rgba(109,10,7,.28)] transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:bg-[#B32A1E] hover:shadow-[0_18px_38px_rgba(109,10,7,.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:pl-7 sm:text-[12px]"
                  >
                    Discuss your project
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#931D13] transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </a>
                  <Link
                    data-footer-action
                    to="/contact"
                    className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-[11px] font-bold uppercase tracking-[.12em] text-white transition-[background-color,border-color] duration-300 hover:border-white/55 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:text-[12px]"
                  >
                    Contact us
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Rotating 'precision dial' — sculpture rather than another card */}
              <div className="relative hidden min-h-[405px] items-center justify-center overflow-hidden border-l border-white/10 lg:flex">
                <div
                  ref={ringRef}
                  className="absolute h-[clamp(280px,28vw,425px)] w-[clamp(280px,28vw,425px)]"
                  aria-hidden="true"
                >
                  <PrecisionMark />
                </div>
                <div aria-hidden="true" className="absolute h-44 w-44 rounded-full bg-[#B73023]/20 blur-3xl" />
                <div className="relative z-10 flex h-[142px] w-[142px] flex-col items-center justify-center rounded-full border border-white/25 bg-[#25303A]/85 shadow-[0_15px_45px_rgba(0,0,0,.25)] backdrop-blur-xl">
                  <span className="text-[48px] font-black leading-none tracking-[-.12em] text-white">IJ</span>
                  <span className="mt-2 text-[9px] font-bold uppercase tracking-[.25em] text-[#DAA6A1]">Est. Trichy</span>
                </div>
                <div className="absolute bottom-7 right-8 text-right text-[9px] font-semibold uppercase tracking-[.24em] text-[#B6C0CB]">
                  <span className="block">Steel fabrication</span>
                  <span className="mt-2 block text-white/50">Tamil Nadu, India</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* INFORMATION / NAVIGATION */}
        <div className="grid gap-x-9 gap-y-12 px-2 pb-14 pt-16 sm:grid-cols-2 sm:pt-20 lg:grid-cols-[1.3fr_.75fr_1fr_1.25fr] lg:gap-x-10 lg:pt-24">
          <div data-footer-reveal className="min-w-0 sm:pr-5">
            <Link to="/" aria-label="Infant Jesus Industries home" className="inline-flex items-center gap-4 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13]">
              <span className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[20px] border border-[#D3D9E0] bg-white p-2 shadow-[0_14px_25px_rgba(47,58,70,.07)]">
                <img src={Logo} alt="Infant Jesus Industries official logo" loading="lazy" className="h-full w-full object-contain" />
              </span>
              <span className="flex flex-col">
                <span className="text-[18px] font-black leading-[1.12] tracking-[-.04em] text-[#931D13] sm:text-[20px]">INFANT JESUS</span>
                <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[.3em] text-[#697481]">INDUSTRIES</span>
              </span>
            </Link>
            <p className="mt-6 max-w-[310px] text-[13px] leading-[1.95] text-[#697481] sm:text-[14px]">
              Steelwork shaped around your vision. Modern grill gates, truss works, stainless-steel fabrication and rolling shutters.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D6DCE3] bg-white/70 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#66727E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#931D13]" /> Trichy, Tamil Nadu
            </div>

            {/* Social profiles: compact forged-metal icon links that match the footer. */}
            <div className="mt-8" aria-label="Infant Jesus Industries social media">
              <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#931D13]">
                Follow our work
              </p>
              <div className="flex flex-wrap items-start gap-4">
                {socialLinks.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Infant Jesus Industries on ${name} (opens in a new tab)`}
                    title={name}
                    className="group flex min-w-[62px] flex-col items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#931D13] focus-visible:ring-offset-4"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-[#CCD4DC] bg-white/90 text-[#931D13] shadow-[0_8px_20px_rgba(40,51,61,.08)] transition-[transform,background-color,color,border-color,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:border-[#931D13] group-hover:bg-[#931D13] group-hover:text-white group-hover:shadow-[0_12px_23px_rgba(147,29,19,.25)] group-focus-visible:border-[#931D13] group-focus-visible:bg-[#931D13] group-focus-visible:text-white">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-semibold tracking-[.02em] text-[#687582] transition-colors group-hover:text-[#931D13]">
                      {name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <FooterLinks title="Navigate" links={pageLinks} location={location} />
          <FooterLinks title="Expertise" links={workLinks} location={location} showActive={false} />

          <div data-footer-reveal className="min-w-0">
            <h3 className="mb-6 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#931D13] sm:text-[11px]">Reach our workshop</h3>
            <div className="space-y-5 text-[13px] leading-[1.75] text-[#626C77] sm:text-[14px]">
              <div className="flex items-start gap-3.5">
                <MapPin size={17} className="mt-1 shrink-0 text-[#931D13]" aria-hidden="true" />
                <span>No. 12, V.I.P. Nagar, Ponmalai Patti,<br />Trichy – 620 004.</span>
              </div>
              <div className="flex items-start gap-3.5">
                <PhoneCall size={17} className="mt-1 shrink-0 text-[#931D13]" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <a className="transition-colors hover:text-[#931D13] hover:underline" href="tel:+919514362694">+91 95143 62694</a>
                  <a className="transition-colors hover:text-[#931D13] hover:underline" href="tel:+918344448913">+91 83444 48913</a>
                </div>
              </div>
              <div className="flex min-w-0 items-start gap-3.5">
                <Mail size={17} className="mt-1 shrink-0 text-[#931D13]" aria-hidden="true" />
                <a className="min-w-0 break-all transition-colors hover:text-[#931D13] hover:underline" href="mailto:infantjesusindustries2020@gmail.com">infantjesusindustries2020@gmail.com</a>
              </div>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.14em] text-[#931D13] transition-[gap] hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13]">
              <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Architectural typography signature: deliberately not a red line. */}
        <div className="overflow-hidden border-t border-[#CDD4DB] pt-8 sm:pt-11">
          <div data-footer-signature aria-hidden="true" className="iji-footer-display select-none text-center font-black uppercase text-[#CED4DB]">
            INFANT JESUS
          </div>
          <div className="mt-3 flex items-center justify-center gap-4 text-[9px] font-bold uppercase tracking-[.36em] text-[#76828E] sm:mt-5 sm:text-[11px]">
            <span className="h-px w-8 bg-[#A8B2BC] sm:w-20" /> MADE TO LAST <span className="h-px w-8 bg-[#A8B2BC] sm:w-20" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#CDD4DB] pt-6 text-[11px] text-[#7A8591] sm:flex-row sm:items-center sm:justify-between sm:text-[12px]">
          <div className="flex min-w-0 flex-col items-start gap-2">
            <p>© {year} Infant Jesus Industries. All rights reserved.</p>
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] leading-relaxed text-[#7A8591] sm:text-[12px]">
              <span>Created by</span>
              {STUDIO_HOUSE_WEBSITE ? (
                <a
                  href={STUDIO_HOUSE_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Studio House website (opens in a new tab)"
                  className="group inline-flex items-center gap-1 font-bold text-[#29333D] transition-colors duration-300 hover:text-[#931D13] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13]"
                >
                  <span className="border-b border-[#9EA8B3] transition-colors duration-300 group-hover:border-[#931D13]">
                    Studio House
                  </span>
                  <ArrowUpRight size={13} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <span className="font-bold text-[#29333D]">Studio House</span>
              )}
            </p>
          </div>
          <div className="flex items-center justify-between gap-5 sm:justify-end">
            <span>Built with strength. Finished with care.</span>
            <button
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              className="group grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#29333D] text-white transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-[#931D13] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13]"
            >
              <ChevronUp size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
