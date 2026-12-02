import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  House,
  Wrench,
  PanelsTopLeft,
  PhoneCall,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import Logo from "../assets/logo2.webp";

/**
 * INFANT JESUS INDUSTRIES — FORGED GLASS NAVBAR
 * React + Tailwind CSS + GSAP + lucide-react
 *
 * Design: sculpted floating steel-gray glass, red-active steel buttons,
 * animated precision halo around the real logo, pointer-responsive light.
 * NO decorative top line or underline.
 *
 * Adjust hrefs to your page routes if you use separate pages rather than anchors.
 */
const navItems = [
  { id: "home", label: "HOME", href: "/", Icon: House },
  { id: "services", label: "SERVICES", href: "/services", Icon: Wrench },
  { id: "projects", label: "OUR WORKS", href: "/projects", Icon: PanelsTopLeft },
  { id: "contact", label: "CONTACT", href: "/contact", Icon: PhoneCall },
];

const WHATSAPP_LINK =
  "https://wa.me/919514362694?text=" +
  encodeURIComponent("Hello Infant Jesus Industries, I would like to discuss a fabrication project.");

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Navbar() {
  const headerRef = useRef(null);
  const surfaceRef = useRef(null);
  const brandRef = useRef(null);
  const actionRef = useRef(null);
  const glintRef = useRef(null);
  const menuButtonRef = useRef(null);
  const mobilePanelRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // One source of truth: the current React Router URL, including links
  // clicked from the footer, browser Back/Forward, and direct page loads.
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, "") || "/";

  // Intro is deliberately short and cinematic; clean revert on unmount.
  useLayoutEffect(() => {
    const surface = surfaceRef.current;
    const brand = brandRef.current;
    const action = actionRef.current;
    const glint = glintRef.current;
    const links = headerRef.current?.querySelectorAll(".iji-forged-link");
    if (!surface || !brand || !action || !glint || reducedMotion()) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      surface,
      { y: -54, autoAlpha: 0, scale: 0.985, filter: "blur(13px)" },
      { y: 0, autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.05 },
      0
    )
      .fromTo(
        brand,
        { x: -24, autoAlpha: 0, scale: 0.92 },
        { x: 0, autoAlpha: 1, scale: 1, duration: 0.8 },
        0.27
      )
      .fromTo(
        links,
        { y: 22, autoAlpha: 0, scale: 0.93 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.68,
          stagger: 0.095,
          ease: "back.out(1.3)",
        },
        0.4
      )
      .fromTo(
        action,
        { x: 22, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: 0.75 },
        0.7
      )
      .fromTo(
        glint,
        { xPercent: -170, opacity: 0 },
        { xPercent: 370, opacity: 0.7, duration: 1.3, ease: "power2.inOut" },
        0.75
      )
      .to(glint, { opacity: 0, duration: 0.24 }, 1.95);

    return () => tl.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 26);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Route changes made anywhere on the site also close the mobile menu.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    const panel = mobilePanelRef.current;
    if (!menuOpen || !panel || reducedMotion()) return;
    const links = panel.querySelectorAll(".iji-forged-mobile-link");
    const tl = gsap.timeline();
    tl.fromTo(
      panel,
      { y: -18, autoAlpha: 0, scale: 0.975, filter: "blur(5px)" },
      {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.38,
        ease: "power3.out",
      }
    ).fromTo(
      links,
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.31, stagger: 0.06 },
      "-=0.14"
    );
    return () => tl.revert();
  }, [menuOpen]);

  const animateIcon = (event, entering) => {
    if (reducedMotion()) return;
    const orb = event.currentTarget.querySelector(".iji-forged-orb");
    if (!orb) return;
    gsap.to(orb, {
      y: entering ? -3 : 0,
      rotation: entering ? -12 : 0,
      scale: entering ? 1.1 : 1,
      duration: entering ? 0.31 : 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  // The responsive spotlight moves inside the bar, never over page content.
  const moveLens = (event) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const surface = surfaceRef.current;
    if (!surface) return;
    const rect = surface.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    surface.style.setProperty("--iji-lens-x", `${Math.max(0, Math.min(100, x))}%`);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5 lg:px-6 lg:pt-6"
    >
      <style>{`
        @keyframes iji-forged-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes iji-forged-breathe {
          0%, 100% { box-shadow: 0 0 0 0 rgba(147,29,19,.0); }
          50% { box-shadow: 0 0 0 7px rgba(147,29,19,.065); }
        }
        .iji-forged-ring { animation: iji-forged-orbit 17s linear infinite; }
        .iji-forged-cta-orb { animation: iji-forged-breathe 3.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .iji-forged-ring, .iji-forged-cta-orb { animation: none !important; }
        }
      `}</style>

      <div
        ref={surfaceRef}
        onPointerMove={moveLens}
        onPointerLeave={() =>
          surfaceRef.current?.style.setProperty("--iji-lens-x", "50%")
        }
        className={`relative mx-auto flex min-h-[78px] max-w-[1380px] items-center justify-between gap-2
          rounded-[23px] border px-3 py-2 backdrop-blur-2xl transition-[box-shadow,border-color,background-color] duration-500
          sm:min-h-[86px] sm:px-4 lg:min-h-[90px] lg:gap-3 lg:px-5 2xl:px-7
          ${isScrolled
            ? "border-[#BCC2C9] bg-[#F7F8F9]/95 shadow-[0_20px_55px_rgba(34,39,49,.23),0_2px_7px_rgba(34,39,49,.10)]"
            : "border-[#D2D6DB] bg-[#F8F9FA]/92 shadow-[0_17px_43px_rgba(40,46,55,.17),inset_0_1px_0_rgba(255,255,255,.95)]"
          }`}
      >
        {/* Gently beveled metallic surface. NO top accent line. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] rounded-[20px] border border-white/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[23px]"
          style={{
            background:
              "radial-gradient(ellipse 55% 125% at 7% 30%,rgba(214,218,225,.48),transparent 76%),linear-gradient(110deg,rgba(255,255,255,.60),rgba(234,237,241,.22) 62%,rgba(216,221,228,.34))",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[23px] opacity-60"
          style={{
            background:
              "radial-gradient(260px circle at var(--iji-lens-x, 50%) 48%,rgba(255,255,255,.90),transparent 78%)",
          }}
        />
        <div
          ref={glintRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[30%] -skew-x-[24deg] opacity-0"
          style={{
            background:
              "linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)",
          }}
        />

        {/* Logo: protected proportions, lifted on a sculpted steel tile. */}
        <Link
          ref={brandRef}
          to="/"
          onClick={closeMenu}
          aria-label="Infant Jesus Industries — Home"
          className="group relative z-10 flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
        >
          <span className="relative grid h-[60px] w-[60px] shrink-0 place-items-center sm:h-[69px] sm:w-[69px]">
            <span
              aria-hidden="true"
              className="absolute inset-[4px] rounded-[16px] border border-[#CDD1D7] bg-[linear-gradient(145deg,#FFFFFF,#EFF1F3_65%,#DEE2E7)] shadow-[inset_0_2px_4px_rgba(255,255,255,.9),0_6px_18px_rgba(79,85,95,.12)]"
            />
            <span
              aria-hidden="true"
              className="iji-forged-ring absolute inset-[-2px] rounded-[21px] border border-transparent"
              style={{
                background:
                  "conic-gradient(from 20deg,transparent 0deg,transparent 42deg,rgba(147,29,19,.85) 70deg,transparent 100deg,transparent 195deg,rgba(108,116,126,.7) 220deg,transparent 248deg,transparent 360deg) border-box",
                WebkitMask:
                  "linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />
            <img
              src={Logo}
              alt=""
              className="relative z-10 block h-[49px] w-[49px] object-contain object-center transition-transform duration-500 group-hover:scale-105 sm:h-[56px] sm:w-[56px]"
            />
          </span>
          <span className="flex min-w-0 flex-col justify-center gap-[5px]">
            <span className="whitespace-nowrap text-[14px] font-black leading-none tracking-[-.018em] text-[#931D13] sm:text-[18px] xl:text-[20px]">
              INFANT JESUS
            </span>
            <span className="text-[9px] font-extrabold leading-none tracking-[.30em] text-[#626B76] sm:text-[10px]">
              INDUSTRIES
            </span>
          </span>
        </Link>

        {/* Desktop: independent machined navigation buttons. */}
        <nav
          aria-label="Main navigation"
          className="relative z-10 hidden items-center gap-1 lg:flex xl:gap-1.5"
        >
          {navItems.map(({ id, label, href, Icon }) => {
            const active = currentPath === href;
            return (
              <NavLink
                key={id}
                to={href}
                end
                onClick={closeMenu}
                onMouseEnter={(event) => animateIcon(event, true)}
                onMouseLeave={(event) => animateIcon(event, false)}
                aria-current={active ? "page" : undefined}
                className={`iji-forged-link group relative flex h-[50px] items-center gap-[7px] whitespace-nowrap rounded-[16px] border
                  px-[7px] text-[10px] font-extrabold tracking-[.065em] transition-[color,border-color,background-color,box-shadow] duration-300
                  xl:px-[10px] xl:text-[11px]
                  ${active
                    ? "border-[#CDD2D8] bg-white/95 text-[#931D13] shadow-[0_5px_16px_rgba(70,76,86,.11),inset_0_1px_0_#fff]"
                    : "border-transparent text-[#606873] hover:border-[#DCE0E4] hover:bg-white/75 hover:text-[#931D13]"
                  }`}
              >
                <span
                  className={`iji-forged-orb grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[12px] border transition-[background-color,border-color,color,box-shadow] duration-300
                    ${active
                      ? "border-[#931D13] bg-[#931D13] text-white shadow-[0_5px_12px_rgba(147,29,19,.2)]"
                      : "border-[#CED3DA] bg-[linear-gradient(145deg,#FFFFFF,#E6E9ED)] text-[#626B76] group-hover:border-[#BB817C] group-hover:text-[#931D13]"
                    }`}
                >
                  <Icon size={17} strokeWidth={2} aria-hidden="true" />
                </span>
                <span>{label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Project CTA opens WhatsApp, without changing the Contact navigation link. */}
        <a
          ref={actionRef}
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Let's Build — discuss your project on WhatsApp"
          onClick={closeMenu}
          className="group relative z-10 hidden h-[50px] shrink-0 items-center gap-2 rounded-[16px] border border-[#931D13] bg-[linear-gradient(135deg,#A52B20,#84170F)] px-[10px] text-white shadow-[0_7px_21px_rgba(147,29,19,.22)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-[2px] hover:shadow-[0_12px_25px_rgba(147,29,19,.3)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#931D13] lg:flex xl:px-3"
        >
          <span className="text-[10px] font-black tracking-[.07em] xl:text-[11px]">LET'S BUILD</span>
          <span className="iji-forged-cta-orb grid h-8 w-8 shrink-0 place-items-center rounded-[11px] bg-white/15 transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </a>

        {/* Compact mobile toggle. */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="iji-forged-mobile-nav"
          aria-expanded={menuOpen}
          className="relative z-10 ml-auto grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[15px] border border-[#CBD0D7] bg-[linear-gradient(145deg,#FFFFFF,#E5E8ED)] text-[#931D13] shadow-[0_4px_12px_rgba(60,65,75,.11)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#931D13] lg:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile panel: same machined/glass design language. */}
      {menuOpen && (
        <nav
          ref={mobilePanelRef}
          id="iji-forged-mobile-nav"
          aria-label="Mobile navigation"
          className="relative mx-auto mt-2 max-w-[1380px] overflow-hidden rounded-[20px] border border-[#CDD2D8] bg-[#F6F7F9]/98 p-2 shadow-[0_18px_50px_rgba(35,39,47,.2)] backdrop-blur-xl lg:hidden"
        >
          {navItems.map(({ id, label, href, Icon }) => {
            const active = currentPath === href;
            return (
              <NavLink
                key={id}
                to={href}
                end
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={`iji-forged-mobile-link mb-1 flex min-h-[58px] items-center gap-3 rounded-[14px] border px-3 text-[12px] font-extrabold tracking-[.09em] transition-colors
                  ${active
                    ? "border-[#931D13] bg-[#931D13] text-white"
                    : "border-transparent bg-white/80 text-[#606873] hover:border-[#D7DBE1] hover:text-[#931D13]"
                  }`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-[11px] border
                    ${active ? "border-white/40 bg-white/15" : "border-[#D5D9DF] bg-[#F0F2F4]"}`}
                >
                  <Icon size={17} aria-hidden="true" />
                </span>
                {label}
                <ArrowUpRight size={16} className="ml-auto" aria-hidden="true" />
              </NavLink>
            );
          })}
          <a
            href="tel:+919514362694"
            className="iji-forged-mobile-link mt-2 flex min-h-[54px] items-center justify-center gap-2 rounded-[14px] bg-[#931D13] px-4 text-[12px] font-bold tracking-[.05em] text-white transition-colors hover:bg-[#B82619]"
          >
            <PhoneCall size={16} aria-hidden="true" /> CALL 95143 62694
          </a>
        </nav>
      )}
    </header>
  );
}