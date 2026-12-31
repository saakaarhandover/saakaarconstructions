
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AquaReadyToMove() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Image entrance
      gsap.fromTo(
        ".aqua-ready-image",
        {
          clipPath: "inset(8% 8% 8% 8%)",
          y: 35,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 82%",
          },
        }
      );

      // Gentle image movement while scrolling
      gsap.fromTo(
        ".aqua-ready-photo",
        { scale: 1.16 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      // Text movement: no opacity hiding
      gsap.fromTo(
        ".aqua-ready-text",
        { y: 24 },
        {
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".aqua-ready-copy",
            start: "top 82%",
          },
        }
      );

      // Floating project information
      gsap.fromTo(
        ".aqua-ready-badge",
        { y: 18 },
        {
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 78%",
          },
        }
      );

      // Decorative line
      gsap.fromTo(
        ".aqua-ready-divider",
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".aqua-ready-divider",
            start: "top 90%",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ready-to-move"
      className="relative overflow-hidden bg-[#eae7df] px-6 py-24 text-[#171715] md:px-12 md:py-32 lg:px-20"
    >
      <div className="relative z-10 mx-auto max-w-[1440px]">

        {/* SECTION INTRODUCTION */}

        <div className="mb-16 flex flex-col justify-between gap-5 border-b border-[#c9c4b9] pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-[#927344]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#80643b]">
                Saakaar Aqua City
              </span>
            </div>

            <h2 className="font-display text-4xl font-medium leading-tight md:text-5xl">
              A completed development.
              <span className="ml-2 text-[#927344]">
                Ready to experience.
              </span>
            </h2>
          </div>

          <p className="max-w-[340px] text-sm leading-7 text-[#6b665d]">
            Discover the completed residential development in
            Danapur, Patna, through its actual surroundings and spaces.
          </p>
        </div>

        {/* MAIN EDITORIAL LAYOUT */}

        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">

          {/* IMAGE COMPOSITION */}

          <div
            ref={imageRef}
            className="relative pb-10 pr-5 sm:pb-12 sm:pr-10"
          >
            {/* Background decorative frame */}
            <div className="absolute bottom-0 right-0 h-[78%] w-[82%] border border-[#b7a47f]" />

            {/* Main image */}
            <div className="aqua-ready-image relative z-10 h-[390px] overflow-hidden bg-[#c9c5bb] sm:h-[500px] lg:h-[590px]">
              <Image
                src="/images/projects/saakaar-aqua-city-aerial-sky-view-residential-complex.png"
                alt="Aerial view of Saakaar Aqua City residential development in Danapur, Patna"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="aqua-ready-photo object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#10100f]/70 via-transparent to-[#10100f]/10" />

              {/* Top image label */}
              <div className="absolute left-5 top-5 flex items-center gap-3 sm:left-8 sm:top-8">
                <span className="h-px w-8 bg-[#e0c28d]" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white">
                  Saakaar Constructions
                </span>
              </div>

              {/* Image bottom caption */}
              <div className="absolute bottom-7 left-6 right-6 sm:bottom-10 sm:left-9 sm:right-9">
                <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#e0c28d]">
                  Residential Development
                </p>

                <h3 className="font-display text-4xl font-medium leading-none text-white sm:text-5xl lg:text-6xl">
                  Saakaar Aqua City
                </h3>

                <div className="mt-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
                  <span>Danapur</span>
                  <span className="h-1 w-1 rounded-full bg-[#e0c28d]" />
                  <span>Patna, Bihar</span>
                </div>
              </div>
            </div>

            {/* Floating project status panel */}
            <div className="aqua-ready-badge absolute bottom-0 right-0 z-20 flex min-w-[190px] items-center gap-4 bg-[#171715] px-5 py-5 text-white shadow-xl sm:min-w-[235px] sm:px-7 sm:py-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#c4a46a] text-[#e0c28d]">
                <span className="text-lg">✓</span>
              </div>

              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c4a46a]">
                  Project Status
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Completed Development
                </p>
              </div>
            </div>

            {/* Vertical image label */}
            <div className="absolute left-0 top-1/2 hidden -translate-x-[115%] -translate-y-1/2 -rotate-90 lg:block">
              <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.3em] text-[#817968]">
                A residential address by Saakaar
              </span>
            </div>
          </div>

          {/* TEXT CONTENT */}

          <div className="aqua-ready-copy flex flex-col justify-center lg:py-8">

            <div className="aqua-ready-text mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-[#927344]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#80643b]">
                Ready-to-Move Residential Project
              </span>
            </div>

            <h3 className="aqua-ready-text font-display text-5xl font-medium leading-[1.08] tracking-[-0.025em] text-[#171715] sm:text-6xl lg:text-[70px]">
              Explore a
              <br />
              Completed
              <br />
              <span className="text-[#927344]">Community.</span>
            </h3>

            <div className="aqua-ready-text mt-9 max-w-[560px]">
              <p className="text-base leading-[1.95] text-[#48443d] md:text-lg">
                For those exploring ready-to-move apartments in
                Patna, Saakaar Aqua City offers the opportunity
                to discover a completed residential development
                in Danapur.
              </p>

              <p className="mt-5 text-sm leading-[1.95] text-[#686258] md:text-base">
                Explore the residential surroundings, shared spaces
                and facilities within the development. The completed
                project can be experienced beyond the plans and
                visualisations of a proposed development.
              </p>
            </div>

            {/* Highlight statement */}

            <div className="aqua-ready-text mt-9 border-l-2 border-[#927344] py-2 pl-6">
              <p className="font-display text-2xl leading-snug text-[#39362f] md:text-3xl">
                See the development as it stands today.
              </p>
            </div>

            {/* CTA */}

            <div className="aqua-ready-text mt-11">
              <Link
                href="#aqua-gallery"
                className="group inline-flex min-h-[60px] items-center justify-center gap-8 border border-[#171715] bg-[#171715] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white no-underline transition-all duration-300 hover:border-[#927344] hover:bg-[#927344]"
              >
                <span className="text-white">
                  Explore the Project
                </span>

                <span className="text-lg text-[#e0c28d] transition-transform duration-300 group-hover:translate-x-2">
                  ↗
                </span>
              </Link>

              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#777168]">
                Saakaar Aqua City · Danapur, Patna
              </p>
            </div>

          </div>
        </div>

        {/* BOTTOM DIVIDER */}

        <div className="aqua-ready-divider mt-20 h-px w-full bg-[#c9c4b9]" />

      </div>

      {/* Background section number */}

      <div className="pointer-events-none absolute -bottom-24 -right-5 select-none font-display text-[220px] leading-none text-black/[0.025] md:text-[320px]">
        03
      </div>
    </section>
  );
}
