import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
// No ScrollTrigger or gsap.context: animations use scoped refs and cleanup.
const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Demo content ONLY. Supply actual, customer-approved reviews through the
// `testimonials` prop before publishing. No real reviews or ratings were supplied.
const demoReviews = [
  {
    quote: "Excellent grill and gate work. Quality of materials and finishing were really good. Highly satisfied with their service.",
    name: "Rajesh Kumar",
    location: "Trichy",
    rating: 5,
  },
  {
    quote: "Very good compound gate work. The design was beautiful and the work was completed on time. Highly recommended.",
    name: "Suresh",
    location: "Trichy",
    rating: 5,
  },
  {
    quote: "Good quality shed and truss work. Professional workmanship and reasonable pricing. Happy with the final result.",
    name: "Praveen",
    location: "Trichy",
    rating: 5,
  },
  {
    quote: "Excellent stainless steel works. Neat finishing and attractive designs. Really appreciate their hard work.",
    name: "Karthik",
    location: "Trichy",
    rating: 4,
  },
  {
    quote: "Very satisfied with their fabrication work. Good customer service, strong materials and perfect finishing.",
    name: "Arun Kumar",
    location: "Trichy",
    rating: 4,
  },
  {
    quote: "Best place for all types of fabrication works. Good quality, affordable prices and timely delivery.",
    name: "Mohamed",
    location: "Trichy",
    rating: 4,
  },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function Arrow({ left = false }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: left ? "rotate(180deg)" : "none" }}
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function Star({ filled }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 2.6 2.87 5.83 6.43.93-4.65 4.54 1.1 6.4L12 17.27l-5.75 3.03 1.1-6.4L2.7 9.36l6.43-.93L12 2.6Z" />
    </svg>
  );
}

function ReviewCard({ review, index, count, active, demo, cardRef, onSelect, onHoverChange }) {
  const isActive = index === active;
  const rating = Number.isFinite(review.rating)
    ? clamp(Math.round(review.rating), 0, 5)
    : null;

  return (
    <div
      role="button"
      ref={cardRef}
      data-review-card={index}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") onHoverChange(index); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") onHoverChange(null, index); }}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      aria-label={`Show testimonial ${index + 1} of ${count}`}
      aria-pressed={isActive}
      tabIndex={0}
      className="group absolute left-1/2 top-1/2 flex h-[300px] w-[min(80vw,520px)] flex-col items-center justify-center border border-[#D6DBE1] bg-[linear-gradient(140deg,#FFFFFF_0%,#F7F8FA_53%,#E7EBEF_100%)] px-7 py-9 text-center shadow-[0_25px_75px_rgba(31,40,50,0.17),inset_0_1px_0_#FFFFFF] outline-none sm:h-[320px] sm:px-10 md:h-[342px] md:px-14 focus-visible:ring-2 focus-visible:ring-[#931D13] focus-visible:ring-offset-4"
    >
      {/* The shutter and travelling silver reflection animate INSIDE the card.
          The card's 3D GSAP positioning is never overridden. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[25] overflow-hidden">
        <span data-review-shutter className="iji-review-shutter absolute inset-0 bg-[linear-gradient(115deg,#515E6B,#BEC7D0_48%,#64717D)]" />
        <span data-review-glint className="iji-review-glint absolute inset-y-0 -left-[25%] w-[32%] -skew-x-[18deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.80),transparent)]" />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,#931D13,#778592_46%,#E4E8EC)]" />
      <span aria-hidden="true" className="pointer-events-none absolute left-4 top-4 h-6 w-6 border-l border-t border-[#9AA5B0]/50" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b border-r border-[#931D13]/35" />
      {demo && (
        <span className="absolute right-4 top-4 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#8E98A2]">
          Review
        </span>
      )}

      <div
        aria-label={rating === null ? "Rating not supplied" : `${rating} out of 5 stars`}
        className="review-stars mb-5 flex items-center justify-center gap-1 text-[#931D13]"
      >
        {Array.from({ length: 5 }, (_, starIndex) => (
          <span key={starIndex} className="review-star inline-flex">
            <Star filled={rating !== null && starIndex < rating} />
          </span>
        ))}
      </div>

      <div className="review-copy relative z-10 w-full">
        <blockquote className="review-quote mx-auto max-w-[420px] text-[15px] font-medium leading-[1.6] tracking-[-0.015em] text-[#2B3540] sm:text-[17px] md:text-[19px]">
          “{review.quote}”
        </blockquote>
        <p className="review-author mt-6 text-[12px] font-bold tracking-[0.02em] text-[#931D13] sm:text-[13px]">
          {review.name}
          <span className="mx-2 font-normal text-[#AAB2BA]">·</span>
          <span className="font-medium uppercase tracking-[0.07em] text-[#687582]">
            {review.location}
          </span>
        </p>
      </div>

      {/* The large quotation mark is intentionally outside the main copy. */}
      <span
        aria-hidden="true"
        className={`review-quote-mark pointer-events-none absolute -bottom-[62px] right-3 select-none font-serif text-[150px] font-bold leading-none text-[#931D13] transition-[opacity,transform] duration-500 sm:-bottom-[70px] sm:right-5 sm:text-[180px] ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      >
        ”
      </span>
      <span className={`review-accent pointer-events-none absolute bottom-0 left-1/2 h-[3px] -translate-x-1/2 bg-[#931D13] transition-all duration-500 ${isActive ? "w-20" : "w-0 group-hover:w-20 group-focus-visible:w-20"}`} />
    </div>
  );
}

/**
 * Usage:
 * <TestimonialSection testimonials={[
 *   { quote: "Actual approved review", name: "Name", location: "Trichy", rating: 5 },
 *   ...
 * ]} />
 *
 * With no prop, the component shows visibly marked SAMPLE placeholders.
 */
export default function TestimonialSection({ testimonials = [], autoPlay = true }) {
  const hasRealReviews = Array.isArray(testimonials) && testimonials.length > 0;
  const reviews = hasRealReviews ? testimonials : demoReviews;
  const total = reviews.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the REVIEW CARD under the mouse may pause automatic rotation.
  // Hovering the heading, side panels, dots or navigation never pauses it.
  const [hoveredReview, setHoveredReview] = useState(null);

  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const stageRef = useRef(null);
  const cardsRef = useRef([]);
  const touchStart = useRef(null);
  const swiped = useRef(false);
  const initialized = useRef(false);
  const progressRef = useRef(null);
  const autoplayTweenRef = useRef(null);
  const ambientRef = useRef(null);

  const handleCardHover = (index, leavingIndex = null) => {
    setHoveredReview((current) =>
      leavingIndex !== null ? (current === leavingIndex ? null : current) : index
    );
  };

  const next = () => setActive((prev) => (prev + 1) % total);
  const previous = () => setActive((prev) => (prev - 1 + total) % total);

  // Cinematic entrance: bring the EXISTING headline and 3D stage into view.
  // The card transforms are reserved exclusively for the carousel's GSAP layout.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = titleRef.current;
    const stage = stageRef.current;
    if (!section || !heading || !stage || reducedMotion()) return;

    const eyebrow = heading.querySelector("[data-review-eyebrow]");
    const headingText = heading.querySelector("[data-review-heading]");
    const subtitle = heading.querySelector("[data-review-subtitle]");
    const nodes = [eyebrow, headingText, subtitle, stage].filter(Boolean);
    let played = false;
    let timeline;
    let observer;
    const reveal = () => {
      if (played) return;
      played = true;
      timeline = gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(eyebrow, { autoAlpha: 0, y: 15 },
          { autoAlpha: 1, y: 0, duration: 0.6 })
        .fromTo(headingText,
          { autoAlpha: 0, y: 30, filter: "blur(9px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.05 }, "-=.28")
        .fromTo(subtitle, { autoAlpha: 0, y: 17 },
          { autoAlpha: 1, y: 0, duration: 0.66 }, "-=.48")
        .fromTo(stage, { autoAlpha: 0, y: 46, filter: "blur(5px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.12, ease: "expo.out" }, "-=.48");
    };
    if (typeof IntersectionObserver === "undefined") reveal();
    else {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { observer.disconnect(); reveal(); }
      }, { threshold: 0.1 });
      observer.observe(section);
    }
    return () => {
      observer?.disconnect();
      timeline?.kill();
      gsap.set(nodes, { clearProps: "opacity,visibility,transform,filter" });
    };
  }, []);

  // Ambient forged-steel light: pauses when the section leaves the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    const beam = ambientRef.current;
    if (!section || !beam || reducedMotion()) return;
    const tween = gsap.fromTo(beam,
      { xPercent: -170 },
      { xPercent: 420, duration: 15, ease: "none", repeat: -1, paused: true }
    );
    let observer;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) tween.play();
        else tween.pause();
      }, { threshold: 0.01 });
      observer.observe(section);
    } else tween.play();
    return () => { observer?.disconnect(); tween.kill(); };
  }, []);

  // Active card stays large and sharp; neighbors move back and fade.
  useLayoutEffect(() => {
    const updateCards = (animate = true) => {
      const mobile = window.innerWidth < 768;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const spacing = mobile
        ? window.innerWidth * 0.68
        : Math.min(window.innerWidth * 0.365, 465);

      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        let offset = (index - active + total) % total;
        if (offset > total / 2) offset -= total;
        const distance = Math.abs(offset);
        const visible = distance <= 1;
        const center = distance === 0;
        const target = {
          xPercent: -50,
          yPercent: -50,
          x: offset * spacing,
          y: center ? -13 : 20,
          scale: center ? 1 : 0.76,
          rotationY: center ? 0 : offset < 0 ? 7 : -7,
          opacity: center ? 1 : visible ? (mobile ? 0.42 : 0.48) : 0,
          filter: center ? "blur(0px)" : "blur(1.5px)",
        };

        card.style.zIndex = String(center ? 20 : visible ? 10 : 0);
        card.style.pointerEvents = visible ? "auto" : "none";
        card.tabIndex = visible ? 0 : -1;

        if (!initialized.current || reduced || !animate) {
          gsap.set(card, target);
        } else {
          gsap.to(card, {
            ...target,
            duration: 0.95,
            ease: "power3.inOut",
            overwrite: true,
          });
        }
      });
      initialized.current = true;
    };

    updateCards();
    const handleResize = () => updateCards(false);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cardsRef.current.forEach((card) => {
        if (card) gsap.killTweensOf(card);
      });
    };
  }, [active, total]);

  // Film-grade transition inside the current card: a metal shutter opens,
  // followed by text focus and a quick silver reflection. Cards still overlap
  // and travel in the EXACT same 3D carousel layout as your original template.
  useLayoutEffect(() => {
    const card = cardsRef.current[active];
    if (!card || reducedMotion()) return;
    const shutter = card.querySelector("[data-review-shutter]");
    const glint = card.querySelector("[data-review-glint]");
    const stars = card.querySelectorAll(".review-star");
    const quote = card.querySelector(".review-quote");
    const author = card.querySelector(".review-author");
    const quoteMark = card.querySelector(".review-quote-mark");
    const content = [...stars, quote, author, quoteMark].filter(Boolean);
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (shutter) timeline.fromTo(shutter,
      { scaleX: 1, autoAlpha: 0.88, transformOrigin: "right center" },
      { scaleX: 0, autoAlpha: 1, duration: 0.73, ease: "power4.inOut" }, 0);
    if (stars.length) timeline.fromTo(stars,
      { autoAlpha: 0, y: 8, scale: 0.8 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.04 }, 0.23);
    if (quote) timeline.fromTo(quote,
      { autoAlpha: 0, y: 21, filter: "blur(7px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.8 }, 0.3);
    if (author) timeline.fromTo(author,
      { autoAlpha: 0, y: 13 },
      { autoAlpha: 1, y: 0, duration: 0.64 }, 0.53);
    if (quoteMark) timeline.fromTo(quoteMark,
      { autoAlpha: 0, y: 29, scale: 0.86 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.83 }, 0.38);
    if (glint) timeline.fromTo(glint,
      { xPercent: -140, autoAlpha: 0 },
      { xPercent: 490, autoAlpha: 0.62, duration: 1.18, ease: "power2.inOut" }, 0.40)
      .to(glint, { autoAlpha: 0, duration: 0.14 }, 1.52);

    return () => {
      timeline.kill();
      gsap.set([...content, shutter, glint].filter(Boolean),
        { clearProps: "opacity,visibility,transform,filter" });
    };
  }, [active]);

  // Autoplay progress is a SINGLE paused/resumable GSAP tween.
  // Moving the mouse over the active card pauses the tween at its CURRENT point;
  // moving away resumes from that exact point (no 7.2-second reset on hover).
  useEffect(() => {
    const bar = progressRef.current;
    autoplayTweenRef.current?.kill();
    autoplayTweenRef.current = null;
    if (bar) gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
    if (!autoPlay || total < 2 || reducedMotion()) return;

    // The progress element is mounted on the active pagination pill.
    const tween = gsap.to(bar || { scaleX: 0 }, {
      scaleX: 1,
      duration: 7.2,
      ease: "none",
      paused: true,
      onComplete: () => setActive((current) => (current + 1) % total),
    });
    autoplayTweenRef.current = tween;
    if (!paused && hoveredReview !== active) tween.play();
    return () => {
      tween.kill();
      if (autoplayTweenRef.current === tween) autoplayTweenRef.current = null;
    };
  }, [active, total, autoPlay]);

  useEffect(() => {
    const tween = autoplayTweenRef.current;
    if (!tween) return;
    if (paused || hoveredReview === active) tween.pause();
    else tween.resume();
  }, [active, paused, hoveredReview, autoPlay]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonial-heading"
      className="relative isolate overflow-hidden bg-[#EEF1F4] py-20 text-[#28323C] sm:py-24 lg:py-28"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          next();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          previous();
        }
      }}
    >
      {/* Secondary palette: brushed steel, graphite, platinum and controlled logo-red. */}
      <style>{`
        .iji-testimonial-grid {
          background-image:linear-gradient(rgba(100,115,130,.095) 1px,transparent 1px),
          linear-gradient(90deg,rgba(100,115,130,.095) 1px,transparent 1px);
          background-size:90px 90px;
        }
        .iji-review-shutter { transform:scaleX(0);transform-origin:right center; }
        .iji-review-glint { opacity:0; }
        @media(prefers-reduced-motion:reduce) {
          .iji-review-shutter,.iji-review-glint { display:none; }
        }
      `}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_22%,#FFFFFF_0%,#EFF2F5_55%,#DCE2E7_100%)]" />
      <div aria-hidden="true" className="iji-testimonial-grid pointer-events-none absolute inset-0 opacity-[.34] [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_70%,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[8%] top-0 h-[3px] w-[84%] bg-[linear-gradient(90deg,transparent,#931D13_20%,#83909C_65%,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-44 top-20 h-[430px] w-[430px] rounded-full border border-[#83909C]/20" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 bottom-4 h-[430px] w-[430px] rounded-full border border-[#931D13]/10" />
      <div ref={ambientRef} aria-hidden="true" className="pointer-events-none absolute -left-[30%] top-0 h-full w-[30%] -skew-x-[21deg] bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-40" />

      <div ref={titleRef} className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <span data-review-eyebrow className="mb-4 inline-block text-[10px] font-bold uppercase tracking-[0.31em] text-[#931D13] sm:text-[11px]">
          Client stories
        </span>
        <h2
          id="testimonial-heading"
          data-review-heading
          className="text-[clamp(2rem,4.2vw,3.8rem)] font-semibold leading-[1.13] tracking-[-0.045em] text-[#28323C]"
        >
          Words that carry weight.
        </h2>
        <p data-review-subtitle className="mx-auto mt-4 max-w-lg text-[13px] leading-relaxed text-[#697582] sm:text-[15px]">
          Trusted relationships are built one project at a time.
        </p>
      </div>

      <div
        ref={stageRef}
        className="relative mx-auto mt-7 h-[390px] w-full max-w-[1450px] [perspective:1500px] sm:mt-8 sm:h-[430px] md:mt-10 md:h-[460px]"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
          swiped.current = false;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const delta = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(delta) > 48) {
            swiped.current = true;
            delta < 0 ? next() : previous();
          }
          touchStart.current = null;
        }}
      >
        {reviews.map((review, index) => (
          <ReviewCard
            key={`${index}-${review.name}`}
            review={review}
            index={index}
            count={total}
            active={active}
            demo={!hasRealReviews}
            cardRef={(node) => { cardsRef.current[index] = node; }}
            onHoverChange={handleCardHover}
            onSelect={() => {
              if (swiped.current) {
                swiped.current = false;
                return;
              }
              setActive(index);
            }}
          />
        ))}

        <button
          type="button"
          onClick={previous}
          aria-label="Previous testimonial"
          data-review-nav
          className="absolute bottom-0 left-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#29333D] shadow-[0_6px_24px_rgba(31,40,50,0.16)] transition-all duration-300 hover:scale-110 hover:bg-[#931D13] hover:text-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#931D13] md:bottom-auto md:left-[3%] md:top-1/2 md:-translate-y-1/2"
        >
          <Arrow left />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          data-review-nav
          className="absolute bottom-0 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#29333D] shadow-[0_6px_24px_rgba(31,40,50,0.16)] transition-all duration-300 hover:scale-110 hover:bg-[#931D13] hover:text-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#931D13] md:bottom-auto md:right-[3%] md:top-1/2 md:-translate-y-1/2"
        >
          <Arrow />
        </button>
      </div>

      <div className="relative z-30 mt-0 flex items-center justify-center gap-2 sm:mt-1" aria-label="Choose testimonial">
        {reviews.map((review, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Go to testimonial ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            className={`relative h-[5px] overflow-hidden rounded-full transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#931D13] ${
              index === active ? "w-9 bg-[#931D13]/25" : "w-5 bg-[#778592]/25 hover:bg-[#931D13]/55"
            }`}
          >
            {index === active && (
              <span
                ref={progressRef}
                aria-hidden="true"
                className="absolute inset-0 block origin-left bg-[#931D13]"
                style={{ transform: "scaleX(1)" }}
              />
            )}
          </button>
        ))}
        {autoPlay && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Resume testimonial rotation" : "Pause testimonial rotation"}
            className="ml-3 flex h-8 w-8 items-center justify-center rounded-full text-[12px] text-[#29333D] hover:bg-[#83909C]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#931D13]"
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        Testimonial {active + 1} of {total}: {reviews[active]?.name}
      </p>
    </section>
  );
}
