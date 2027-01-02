
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Quote,
  Pause,
  Play,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Raman Sinha",
    role: "Google Local Guide",
    location: "Saakaar Aqua City",
    initials: "RS",
    quote:
      "Very nice. One of the best in Patna. Parks, water fountain, basement parking, power backup, temple, hospital, old age home, play school and swimming pool. Many facilities in one campus.",
  },
  {
    name: "Ragani Kumari",
    role: "Resident",
    location: "Saakaar Aqua City",
    initials: "RK",
    quote:
      "Aqua City is a beautiful township and the society is developing very fast. The management responds well to clients. It feels wonderful to have a home here. Thank you, Saakaar Construction Pvt. Ltd.",
  },
  {
    name: "Pradeep Kumar",
    role: "Resident",
    location: "Danapur, Patna",
    initials: "PK",
    quote:
      "One of the best-planned gated townships in the Danapur–Patna belt. A clean campus, strong security and great open spaces for families and kids.",
  },
  {
    name: "Munni Kumari",
    role: "Resident",
    location: "Saakaar Aqua City",
    initials: "MK",
    quote:
      "I am living in this township and I truly love this society. The company has delivered exactly what they committed to me four years ago, which really builds trust and satisfaction. The quality, planning and overall environment are excellent. It feels great to be part of such a well-developed and thoughtfully designed community. Thank you, Saakaar, and thanks to the entire team for making this a wonderful living experience.",
  },
];

// Illustrative community photography.
// Replace these with approved Saakaar resident photographs when available.
const communityImages = [
  "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85",
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updateLayout = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        gsap.set(".testimonial-reveal", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        ".testimonial-reveal",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!cardsRef.current) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    gsap.fromTo(
      cardsRef.current,
      { opacity: 0.65, y: 7 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
      }
    );
  }, [startIndex, visibleCount]);

  // Rotate the visible group every five seconds.
  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setStartIndex((index) => (index + 1) % reviews.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused]);

  const next = () => {
    setStartIndex((index) => (index + 1) % reviews.length);
  };

  const previous = () => {
    setStartIndex(
      (index) => (index - 1 + reviews.length) % reviews.length
    );
  };

  const visibleReviews = Array.from(
    { length: visibleCount },
    (_, index) => reviews[(startIndex + index) % reviews.length]
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden bg-[#073b70] py-11 text-white sm:py-12 lg:py-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Blue background details */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_15%,rgba(42,143,211,0.35),transparent_48%),linear-gradient(120deg,#062e59_0%,#07508a_55%,#06376b_100%)]" />

      <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-[60%] rounded-full bg-[#1684c4]/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-7 lg:px-9">

        {/* Compact heading and photo collage */}
        <div className="testimonial-reveal mb-7 grid items-center gap-5 md:grid-cols-[1fr_0.72fr] lg:mb-8">

          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#e5bd70]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#e5bd70]">
                Voices of Saakaar
              </span>
            </div>

            <h2 className="font-display text-[34px] leading-[1.12] tracking-[-0.035em] text-white sm:text-[42px] lg:text-[48px]">
              Experiences That{" "}
              <span className="text-[#e7bd72]">Speak.</span>
            </h2>

            <p className="mt-3 max-w-[430px] text-[13px] leading-6 text-white/75">
              Real experiences. Meaningful communities. Discover what
              residents say about life at Saakaar Aqua City.
            </p>
          </div>

          {/* Cropped community photo strip */}
          <div className="relative hidden h-[145px] items-center justify-end gap-2 overflow-hidden md:flex">
            {communityImages.map((image, index) => (
              <div
                key={image}
                className={`relative h-full overflow-hidden border-2 border-white/50 shadow-lg ${
                  index === 1
                    ? "w-[35%] rounded-[45%_45%_12px_12px]"
                    : "w-[30%] rounded-[45%_45%_12px_12px]"
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                  style={{ backgroundImage: `url("${image}")` }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Review cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
        >
          {visibleReviews.map((review) => (
            <article
              key={`${review.initials}-${startIndex}`}
              className="flex min-h-[230px] flex-col rounded-[10px] border border-white/60 bg-white px-5 py-5 text-[#172b42] shadow-[0_10px_30px_rgba(0,20,45,0.13)] sm:min-h-[245px] sm:px-5 sm:py-5"
            >
              {/* Reviewer and rating */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e3f0fb] text-sm font-semibold text-[#07518d]">
                    {review.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-[13px] font-bold text-[#152c45]">
                      {review.name}
                    </h3>
                    <p className="mt-0.5 truncate text-[10px] text-[#718095]">
                      {review.role}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 gap-[2px] text-[#e6a526]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={12}
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  ))}
                </div>
              </div>

              <div className="my-4 h-px bg-[#e5ebf1]" />

              {/* Review text */}
              <div className="flex flex-1 gap-2">
                <Quote
                  size={19}
                  className="mt-0.5 shrink-0 text-[#5ca5d5]"
                  fill="currentColor"
                  strokeWidth={1}
                />

                <blockquote className="font-sans text-[13px] leading-[1.65] text-[#34465a]">
                  {review.quote}
                </blockquote>
              </div>

              {/* Location */}
              <div className="mt-4 border-t border-[#e9edf1] pt-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#64809b]">
                  {review.location}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Navigation and indicators */}
        <div className="testimonial-reveal mt-5 flex items-center justify-between">
          <p className="text-[9px] uppercase tracking-[0.17em] text-white/60">
            Real voices. Real experiences.
          </p>

          <div className="flex items-center gap-3">
            <div className="mr-1 flex items-center gap-1.5">
              {reviews.map((review, index) => (
                <button
                  key={review.initials}
                  type="button"
                  aria-label={`Show review starting at ${review.name}`}
                  onClick={() => setStartIndex(index)}
                  className={`h-[5px] rounded-full transition-all duration-300 ${
                    startIndex === index
                      ? "w-7 bg-[#e8bd70]"
                      : "w-2 bg-white/45 hover:bg-white"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Resume rotation" : "Pause rotation"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-[#e8bd70] hover:text-[#e8bd70]"
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
            </button>

            <button
              type="button"
              onClick={previous}
              aria-label="Previous reviews"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-[#e8bd70] hover:bg-[#e8bd70] hover:text-[#073b70]"
            >
              <ArrowLeft size={14} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next reviews"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-[#e8bd70] hover:bg-[#e8bd70] hover:text-[#073b70]"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
