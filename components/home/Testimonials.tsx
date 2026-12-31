
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Quote,
  Star,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    number: "01",
    name: "Resident Testimonial",
    role: "Saakaar Aqua City",
    location: "Danapur, Patna",
    quote:
      "Replace this text with an approved testimonial from a Saakaar Aqua City resident. Share their experience of the home, community and overall living environment.",
    initials: "SA",
  },
  {
    number: "02",
    name: "Client Testimonial",
    role: "Saakaar Project",
    location: "Patna, Bihar",
    quote:
      "Add a genuine client experience here, highlighting the aspects of the project and professional relationship that made a meaningful difference.",
    initials: "SC",
  },
  {
    number: "03",
    name: "Resident Testimonial",
    role: "Saakaar Residential Development",
    location: "Patna, Bihar",
    quote:
      "Use an approved resident review describing their personal experience with the development, its surroundings and the community.",
    initials: "SR",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = testimonials[active];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(".testimonial-reveal", {
          opacity: 1,
          y: 0,
        });
        return;
      }

      gsap.fromTo(
        ".testimonial-reveal",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!contentRef.current) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    gsap.fromTo(
      contentRef.current,
      {
        opacity: 0,
        x: direction * 24,
        filter: "blur(5px)",
      },
      {
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
        duration: 0.55,
        ease: "power3.out",
      }
    );
  }, [active, direction]);

  const changeTestimonial = (step: number) => {
    setDirection(step);
    setActive((previous) =>
      (previous + step + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden bg-[#171715] py-20 md:py-28 lg:py-32"
    >
      {/* Subtle background detail */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#c4a46a]/[0.045] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-12 lg:px-20">

        {/* Section heading */}
        <div className="testimonial-reveal mb-12 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end">

          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-11 bg-[#c4a46a]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c4a46a]">
                Voices of Saakaar
              </span>
            </div>

            <h2 className="font-display text-5xl leading-[1.08] tracking-[-0.04em] text-[#f3f0e9] md:text-6xl lg:text-7xl">
              Experiences
              <br />
              <span className="text-[#c4a46a]">
                That Speak.
              </span>
            </h2>
          </div>

          <p className="max-w-[360px] pb-1 text-sm leading-7 text-white/60">
            The true measure of a development is found in
            the experiences of the people who make it their own.
          </p>
        </div>

        {/* Testimonial panel */}
        <div className="testimonial-reveal relative grid overflow-hidden border border-white/10 bg-[#1d1c19] lg:grid-cols-[0.75fr_1.25fr]">

          {/* Left panel */}
          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-white/10 p-7 md:p-10 lg:border-b-0 lg:border-r lg:p-12">

            <div className="absolute -right-10 -top-12 select-none font-display text-[220px] leading-none text-[#c4a46a]/[0.055]">
              “
            </div>

            <div className="relative">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#c4a46a]">
                A Saakaar Story
              </span>

              <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-full border border-[#c4a46a]/35 text-[#c4a46a]">
                <Quote size={24} strokeWidth={1.3} />
              </div>
            </div>

            <div className="relative mt-12">
              <p className="font-display text-3xl leading-tight text-[#f3f0e9] md:text-4xl">
                Built with
                <br />
                purpose.
                <br />
                <span className="text-[#c4a46a]">
                  Remembered
                  <br />
                  through experience.
                </span>
              </p>

              <div className="mt-8 h-px w-16 bg-[#c4a46a]" />
            </div>
          </div>

          {/* Right panel */}
          <div className="flex min-h-[390px] flex-col justify-between p-7 md:p-10 lg:min-h-[460px] lg:p-14">

            <div
              ref={contentRef}
              className="flex flex-1 flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                  Resident & Client Perspectives
                </span>

                <span className="font-sans text-xs tabular-nums text-[#c4a46a]">
                  {current.number} / 03
                </span>
              </div>

              <div className="my-10">
                <div className="mb-7 flex gap-1 text-[#c4a46a]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={13}
                      strokeWidth={1.3}
                    />
                  ))}
                </div>

                <blockquote className="max-w-[720px] font-display text-2xl leading-[1.5] text-[#f3f0e9] md:text-3xl lg:text-[36px]">
                  “{current.quote}”
                </blockquote>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#c4a46a]/40 bg-[#c4a46a]/10 font-display text-lg text-[#c4a46a]">
                    {current.initials}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#f3f0e9]">
                      {current.name}
                    </h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.13em] text-[#c4a46a]">
                      {current.role}
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      {current.location}
                    </p>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => changeTestimonial(-1)}
                    aria-label="Previous testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
                  >
                    <ArrowLeft size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => changeTestimonial(1)}
                    aria-label="Next testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="testimonial-reveal mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">
            Every experience adds to our story.
          </p>

          <div className="flex items-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.number}
                type="button"
                aria-label={`View testimonial ${index + 1}`}
                onClick={() => {
                  setDirection(index > active ? 1 : -1);
                  setActive(index);
                }}
                className={`h-[3px] transition-all duration-500 ${
                  active === index
                    ? "w-10 bg-[#c4a46a]"
                    : "w-5 bg-white/20 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
