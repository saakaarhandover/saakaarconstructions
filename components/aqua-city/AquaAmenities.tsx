
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    number: "01",
    title: "Landscaped Open Spaces",
    description:
      "Green outdoor areas provide space to relax, walk and enjoy time outside.",
  },
  {
    number: "02",
    title: "Swimming & Recreation",
    description:
      "Swimming and recreational facilities offer options for leisure and everyday activities.",
  },
  {
    number: "03",
    title: "Fitness & Sports",
    description:
      "Dedicated fitness and sports facilities support an active lifestyle.",
  },
  {
    number: "04",
    title: "Family & Community",
    description:
      "Children's play areas and shared spaces create opportunities for residents to connect.",
  },
];

export default function AquaAmenities() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      gsap.fromTo(
        ".amenities-heading",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".amenities-heading-wrap",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".amenities-main-image",
        { opacity: 0, scale: 1.04, y: 25 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".amenities-image-wrap",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".amenities-facility",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".amenities-facilities",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".amenities-bottom",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".amenities-bottom",
            start: "top 90%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="aqua-amenities"
      className="overflow-hidden bg-[#f1eee7] px-5 py-16 text-[#25231f] sm:px-8 md:px-12 md:py-20 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* INTRODUCTION */}

        <div className="amenities-heading-wrap mb-9 grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-12">
          <div>
            <div className="amenities-heading mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#927344]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#927344]">
                Amenities & Lifestyle
              </span>
            </div>

            <h2 className="amenities-heading font-display text-[39px] font-medium leading-[1.08] sm:text-[47px] lg:text-[55px]">
              Spaces to enjoy.
              <span className="block text-[#927344]">
                Experiences to share.
              </span>
            </h2>
          </div>

          <p className="amenities-heading max-w-[480px] text-[14px] leading-[1.85] text-[#706b62] md:pb-1">
            Explore the outdoor areas, recreational facilities
            and shared spaces within Saakaar Aqua City, a
            residential development in Danapur, Patna.
          </p>
        </div>

        {/* FULL-WIDTH LANDSCAPE IMAGE */}

        <div className="amenities-image-wrap group relative h-[320px] overflow-hidden bg-[#d4d0c6] sm:h-[430px] lg:h-[540px]">
          <Image
            src="/images/projects/pod%20sid%20-%20Copy.png"
            alt="Landscaped outdoor recreational area at Saakaar Aqua City, Danapur"
            fill
            priority={false}
            sizes="100vw"
            className="amenities-main-image object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

          <div className="absolute left-6 top-6 sm:left-9 sm:top-9">
            <span className="border border-white/60 bg-black/15 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              Saakaar Aqua City
            </span>
          </div>

          <div className="absolute bottom-7 left-6 right-6 sm:bottom-10 sm:left-10 lg:bottom-12 lg:left-12">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e5c995]">
              Outdoor spaces
            </p>

            <h3 className="max-w-[700px] font-display text-[35px] leading-[1.08] text-white sm:text-[46px] lg:text-[58px]">
              A greener setting
              <span className="block">for everyday living.</span>
            </h3>
          </div>
        </div>

        {/* FACILITIES INTRODUCTION AND LIST */}

        <div className="amenities-facilities mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          <div className="amenities-facility lg:pt-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#927344]">
              Within the development
            </p>

            <h3 className="mt-4 max-w-[420px] font-display text-[34px] leading-[1.13] sm:text-[39px]">
              Facilities for different
              <span className="block text-[#927344]">
                ways of living.
              </span>
            </h3>

            <p className="mt-5 max-w-[420px] text-[14px] leading-[1.9] text-[#777168]">
              From outdoor recreation to fitness and family
              spaces, the development brings together
              facilities for a range of everyday interests.
            </p>

            <div className="mt-8 flex items-center gap-4 border-t border-[#25231f]/15 pt-6">
              <span className="font-display text-[40px] leading-none text-[#927344]">
                95+
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#39362f]">
                  Amenities
                </p>
                <p className="mt-1 text-[12px] text-[#827c72]">
                  Across the development
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#25231f]/20">
            {facilities.map((facility) => (
              <div
                key={facility.number}
                className="amenities-facility group grid grid-cols-[38px_minmax(0,1fr)_24px] items-start gap-4 border-b border-[#25231f]/15 py-6 transition-colors duration-300 hover:bg-white/40 sm:grid-cols-[48px_minmax(0,1fr)_30px] sm:py-7"
              >
                <span className="pt-1 font-sans text-[11px] tabular-nums text-[#927344]">
                  {facility.number}
                </span>

                <div>
                  <h4 className="font-display text-[23px] leading-tight text-[#292720] transition-colors duration-300 group-hover:text-[#927344] sm:text-[26px]">
                    {facility.title}
                  </h4>

                  <p className="mt-2 max-w-[480px] text-[13px] leading-[1.85] text-[#777168]">
                    {facility.description}
                  </p>
                </div>

                <span className="pt-1 text-right text-[17px] text-[#927344] transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CLOSING */}

        <div className="amenities-bottom mt-12 flex flex-col justify-between gap-5 border-t border-[#25231f]/15 pt-7 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-[25px] leading-tight sm:text-[29px]">
              More to explore at Aqua City.
            </p>
            <p className="mt-2 text-[13px] leading-[1.7] text-[#777168]">
              Discover the development through its project photographs.
            </p>
          </div>

          <Link
            href="#aqua-gallery"
            className="group inline-flex items-center gap-6 self-start bg-[#25231f] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-white transition-colors duration-300 hover:bg-[#927344] sm:self-auto"
          >
            Explore Project Gallery
            <span className="text-base transition-transform duration-300 group-hover:translate-x-2">
              ↗
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
