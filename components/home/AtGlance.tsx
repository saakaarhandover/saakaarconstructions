
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    number: "01",
    eyebrow: "OUR BEGINNING",
    heading: "A Legacy of Vision",
    description:
      "A journey shaped by commitment, experience and a belief in meaningful development.",
    tag: "OUR FOUNDATION",
  },
  {
    number: "02",
    eyebrow: "CORE DISCIPLINES",
    heading: "Expertise in Action",
    description:
      "Bringing planning, design and construction together to create better spaces.",
    tag: "OUR EXPERTISE",
  },
  {
    number: "03",
    eyebrow: "OUR PERSPECTIVE",
    heading: "People at the Centre",
    description:
      "Creating spaces that consider communities, aspirations and everyday experiences.",
    tag: "OUR APPROACH",
  },
  {
    number: "04",
    eyebrow: "OUR DIRECTION",
    heading: "Looking Ahead",
    description:
      "Moving forward with a long-term perspective and a commitment to responsible development.",
    tag: "OUR VISION",
  },
];

const backgroundImage =
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=85";

export default function AtGlance() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const heading = section.querySelector(".perspective-heading");
      const intro = section.querySelector(".perspective-intro");
      const cards = section.querySelectorAll(".perspective-card");
      const footer = section.querySelector(".perspective-footer");
      const background = section.querySelector(".perspective-background");

      if (reduceMotion) {
        gsap.set(
          [heading, intro, cards, footer, background],
          { opacity: 1, y: 0, scale: 1 }
        );
        return;
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          background,
          { scale: 1.08, opacity: 0.6 },
          { scale: 1, opacity: 1, duration: 1.5 },
          0
        )
        .fromTo(
          heading,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          0.15
        )
        .fromTo(
          intro,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.3
        )
        .fromTo(
          cards,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.13,
          },
          0.45
        )
        .fromTo(
          footer,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.9
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#171613] py-16 text-[#f3f0e9] sm:py-20 lg:py-24"
    >
      {/* Visible architectural background */}

      <div
        className="perspective-background absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${backgroundImage}")`,
          backgroundPosition: "center 48%",
        }}
      />

      {/* Balanced overlays - photograph remains visible */}

      <div className="absolute inset-0 -z-10 bg-[#11100e]/55" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#11100e]/75 via-[#171613]/55 to-[#171613]/45" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#11100e]/75 via-transparent to-[#11100e]/35" />

      {/* Subtle architectural grid */}

      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #d8b879 1px, transparent 1px), linear-gradient(to bottom, #d8b879 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">

        {/* Heading */}

        <div className="mb-10 grid grid-cols-1 gap-7 md:mb-12 md:grid-cols-[1.2fr_0.8fr] md:items-end lg:mb-14">

          <div className="perspective-heading">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-[#c4a46a]" />

              <span className="font-sans text-[9px] font-medium uppercase tracking-[0.3em] text-[#d8b879]">
                The Saakaar Perspective
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.7rem,5vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.045em] text-[#f3f0e9]">
              A Foundation.
              <br />
              <span className="text-[#c4a46a]">
                A Direction.
              </span>
            </h2>
          </div>

          <div className="perspective-intro max-w-[410px] md:justify-self-end md:pb-2">
            <p className="font-sans text-[13px] leading-[1.9] text-white/75 md:text-[14px]">
              Our journey is defined by thoughtful planning,
              responsible development and a vision that looks
              beyond the present.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-7 bg-[#c4a46a]/70" />

              <span className="font-sans text-[8px] uppercase tracking-[0.24em] text-white/60">
                Built on experience. Guided by purpose.
              </span>
            </div>
          </div>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">

          {highlights.map((item) => (
            <article
              key={item.number}
              className="perspective-card group relative flex min-h-[280px] flex-col overflow-hidden border border-white/20 bg-[#211f1b]/85 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#c4a46a]/80 hover:bg-[#29251f]/95 sm:min-h-[290px] lg:p-6 xl:p-7"
            >
              <div className="absolute left-0 top-0 h-[2px] w-0 bg-[#c4a46a] transition-all duration-700 group-hover:w-full" />

              <div className="flex items-center justify-between">
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#d8b879]">
                  {item.number}
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-[#d8b879] transition-all duration-500 group-hover:border-[#c4a46a] group-hover:bg-[#c4a46a] group-hover:text-[#171613]">
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.4}
                    className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>

              <div className="mt-8">
                <p className="mb-3 font-sans text-[8px] font-medium uppercase tracking-[0.23em] text-[#c4a46a]">
                  {item.eyebrow}
                </p>

                <h3 className="font-display text-[25px] font-normal leading-[1.15] tracking-[-0.025em] text-[#f3f0e9] xl:text-[27px]">
                  {item.heading}
                </h3>

                <p className="mt-4 font-sans text-[12px] leading-[1.85] text-white/75">
                  {item.description}
                </p>
              </div>

              <div className="mt-auto pt-7">
                <div className="mb-4 h-px w-full bg-white/20 transition-colors duration-500 group-hover:bg-[#c4a46a]/60" />

                <span className="font-sans text-[8px] font-medium uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 group-hover:text-[#d8b879]">
                  {item.tag}
                </span>
              </div>
            </article>
          ))}

        </div>

        {/* Footer */}

        <div className="perspective-footer mt-8 flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-white/65">
            Building with purpose. Moving forward with vision.
          </p>

          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#c4a46a]/70" />

            <span className="font-sans text-[8px] uppercase tracking-[0.22em] text-[#d8b879]">
              Saakaar Constructions
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
