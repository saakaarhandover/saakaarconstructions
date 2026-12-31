
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projectFacts = [
  { number: "12", unit: "Acres", label: "Development Area" },
  { number: "20", unit: "", label: "Residential Towers" },
  { number: "23", unit: "Storeys", label: "Tower Configuration" },
  { number: "65%", unit: "", label: "Open Space" },
  { number: "95+", unit: "", label: "Amenities" },
];

export default function AquaOverview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".overview-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".overview-fact", {
        y: 25,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".overview-facts",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="aqua-overview"
      className="bg-[#171715] px-6 py-24 text-[#f3f0e9] md:px-12 md:py-28 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <p className="overview-reveal mb-6 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#c4a46a]">
              <span className="h-px w-10 bg-[#c4a46a]" />
              Project Overview
            </p>

            <h2 className="overview-reveal max-w-[700px] font-display text-5xl font-medium leading-[1.1] md:text-6xl lg:text-7xl">
              Saakaar Aqua City
              <span className="mt-2 block text-[#c4a46a]">
                Danapur, Patna
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="overview-reveal text-lg leading-[1.9] text-white/75">
              Saakaar Aqua City is a residential development by Saakaar
              Constructions, located in Danapur, Patna, Bihar. Developed
              across 12 acres, the project comprises 20 residential towers
              with 23 storeys each.
            </p>

            <p className="overview-reveal mt-5 text-base leading-[1.9] text-white/55 md:text-lg">
              With 65% of the development area dedicated to open space and
              more than 95 amenities, the project brings together residential
              towers, open areas and facilities for community living.
            </p>
          </div>
        </div>

        <div className="overview-facts mt-20 grid grid-cols-2 border-l border-t border-white/15 md:grid-cols-3 lg:grid-cols-5">
          {projectFacts.map((fact) => (
            <div
              key={fact.label}
              className="overview-fact min-h-[175px] border-b border-r border-white/15 p-6 transition-colors duration-300 hover:bg-white/[0.035] md:p-8"
            >
              <div className="font-display text-5xl text-[#c4a46a] md:text-6xl">
                {fact.number}
                {fact.unit && (
                  <span className="ml-2 text-xl text-white/75 md:text-2xl">
                    {fact.unit}
                  </span>
                )}
              </div>

              <p className="mt-8 text-xs font-medium uppercase leading-6 tracking-[0.13em] text-white/55 md:text-sm">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
