
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const destinations = [
  {
    no: "01",
    type: "RAIL CONNECTIVITY",
    name: "Danapur Railway Station",
    distance: "3.5 km",
    description: "Rail access for Danapur and the wider Patna region.",
  },
  {
    no: "02",
    type: "HEALTHCARE",
    name: "AIIMS Patna",
    distance: "12 km",
    description: "A major medical institution serving the region.",
  },
  {
    no: "03",
    type: "AIR CONNECTIVITY",
    name: "Patna Airport",
    distance: "14 km",
    description: "The principal airport serving Patna.",
  },
  {
    no: "04",
    type: "HIGHER EDUCATION",
    name: "IIT Patna",
    distance: "23 km",
    description: "An institute for higher education and research.",
  },
];

const schools = [
  "Radiant International School",
  "DAV Public School",
  "Holy Mission Secondary School",
];

export default function AquaLocation() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".loc-heading",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".loc-header",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".loc-map",
        { opacity: 0, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".loc-main",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".loc-destination",
        { opacity: 0, x: 22 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".loc-list",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".loc-education",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".loc-education-wrap",
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".loc-bottom-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          duration: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: ".loc-bottom-line",
            start: "top 95%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=Saakaar+Aquacity,+Usari+Bandh+Road,+Sahpur,+Danapur,+Patna,+Bihar+801503";

  return (
    <section
      ref={sectionRef}
      id="aqua-location"
      className="relative overflow-hidden bg-[#111110] px-5 py-16 text-[#f1eee7] sm:px-8 md:px-12 md:py-20 lg:px-20"
    >
      <div className="relative z-10 mx-auto max-w-[1280px]">

        {/* SECTION INTRODUCTION */}

        <div className="loc-header mb-10 grid gap-5 border-b border-white/15 pb-8 md:grid-cols-[1.05fr_0.95fr] md:items-end md:gap-12">
          <div>
            <div className="loc-heading mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#c4a46a]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#c4a46a]">
                Location & Connectivity
              </span>
            </div>

            <h2 className="loc-heading font-display text-[38px] font-medium leading-[1.08] sm:text-[46px] lg:text-[52px]">
              Well connected.
              <span className="block text-[#c4a46a]">
                Right here in Danapur.
              </span>
            </h2>
          </div>

          <div className="loc-heading md:pb-1">
            <p className="max-w-[490px] text-[14px] leading-[1.85] text-white/70">
              Located in Usari, Danapur, Saakaar Aqua City
              connects with important destinations across
              Patna, including railway, healthcare, education
              and air travel facilities.
            </p>

            <p className="mt-3 text-[13px] leading-[1.7] text-white/50">
              Usari Bandh Road, Sahpur, Danapur,
              Patna, Bihar – 801503
            </p>
          </div>
        </div>

        {/* MAP AND DESTINATIONS */}

        <div className="loc-main grid items-stretch gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:gap-9">

          {/* LOCATION MAP */}

          <div className="relative min-h-[340px] overflow-hidden border border-white/10 bg-[#22221f] sm:min-h-[410px] lg:min-h-[470px]">
            <iframe
              title="Saakaar Aqua City location map in Danapur, Patna"
              src="https://www.google.com/maps?q=Saakaar%20Aquacity%2C%20Usari%20Bandh%20Road%2C%20Sahpur%2C%20Danapur%2C%20Patna%2C%20Bihar%20801503&output=embed"
              className="loc-map absolute inset-0 h-full w-full border-0 grayscale-[0.25] contrast-[0.95]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="pointer-events-none absolute left-4 top-4 bg-[#111110]/90 px-4 py-3 backdrop-blur-sm sm:left-6 sm:top-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c4a46a]">
                Project Location
              </p>
              <p className="mt-1 font-display text-xl text-white">
                Saakaar Aqua City
              </p>
              <p className="mt-1 text-[12px] text-white/70">
                Danapur, Patna
              </p>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-4 bg-[#c4a46a] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#111110] transition-colors duration-300 hover:bg-white sm:bottom-6 sm:right-6"
            >
              Get Directions
              <span className="text-base">↗</span>
            </a>
          </div>

          {/* CONNECTIVITY DETAILS */}

          <div className="flex flex-col justify-center">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#c4a46a]">
                  Nearby Destinations
                </p>
                <h3 className="mt-2 font-display text-[29px] leading-tight sm:text-[33px]">
                  Around the location
                </h3>
              </div>

              <span className="pb-1 text-[10px] uppercase tracking-[0.1em] text-white/45">
                Approx. distance
              </span>
            </div>

            <div className="loc-list border-t border-white/15">
              {destinations.map((item) => (
                <div
                  key={item.no}
                  className="loc-destination group grid grid-cols-[30px_minmax(0,1fr)_82px] items-center gap-3 border-b border-white/15 py-4 transition-colors duration-300 hover:bg-white/[0.025] sm:grid-cols-[34px_minmax(0,1fr)_94px] sm:gap-4"
                >
                  {/* UNIFORM INDEX COLUMN */}

                  <span className="flex h-full items-center justify-center font-sans text-[11px] font-medium tabular-nums leading-none tracking-wider text-[#c4a46a]">
                    {item.no}
                  </span>

                  {/* DESTINATION INFORMATION */}

                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-white/50">
                      {item.type}
                    </p>

                    <h4 className="mt-1 font-display text-[19px] leading-[1.2] text-white transition-colors duration-300 group-hover:text-[#d9bc87] sm:text-[21px]">
                      {item.name}
                    </h4>

                    <p className="mt-2 text-[13px] leading-[1.65] text-white/65">
                      {item.description}
                    </p>
                  </div>

                  {/* FIXED-WIDTH DISTANCE COLUMN */}

                  <div className="flex min-h-[54px] flex-col items-end justify-center text-right">
                    <p className="whitespace-nowrap font-display text-[24px] leading-none tabular-nums text-[#d7b879] sm:text-[27px]">
                      {item.distance}
                    </p>
                    <p className="mt-2 text-[9px] uppercase leading-none tracking-[0.12em] text-white/45">
                      Approx.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[12px] leading-[1.7] text-white/50">
              Reference distances from the published project
              assessment. Actual road distances depend on the route.
            </p>
          </div>
        </div>

        {/* EDUCATION */}

        <div className="loc-education-wrap mt-11 border-t border-white/15 pt-7">
          <div className="grid gap-5 md:grid-cols-[0.65fr_1.35fr] md:items-center">
            <div className="loc-education">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c4a46a]">
                Education
              </p>
              <h3 className="mt-2 font-display text-[25px] leading-tight">
                Schools in the area
              </h3>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {schools.map((school, index) => (
                <div
                  key={school}
                  className="loc-education flex min-h-[68px] items-center gap-3 border border-white/10 px-4 py-3 transition-colors duration-300 hover:border-[#c4a46a]/60"
                >
                  <span className="shrink-0 font-sans text-[11px] tabular-nums leading-none text-[#c4a46a]">
                    0{index + 1}
                  </span>
                  <p className="text-[13px] leading-[1.6] text-white/80">
                    {school}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CLOSING */}

        <div className="mt-11 flex flex-col justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
          <p className="font-display text-[22px] leading-tight text-white/85 sm:text-[25px]">
            A residential address in the heart of Danapur.
          </p>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d9bc87]"
          >
            Explore the location
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              ↗
            </span>
          </a>
        </div>

        <div className="loc-bottom-line mt-7 h-px w-full bg-[#c4a46a]/50" />
      </div>
    </section>
  );
}
