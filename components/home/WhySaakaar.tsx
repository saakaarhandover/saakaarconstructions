
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheck,
  Compass,
  Layers3,
  Users,
  ArrowUpRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    number: "01",
    title: "Experience & Understanding",
    description:
      "Our approach begins with understanding the needs of people, places and the purpose behind every development.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Commitment to Quality",
    description:
      "Thoughtful planning, attention to detail and quality guide every stage of our work.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Thoughtful Development",
    description:
      "We bring planning and execution together to create spaces with lasting value.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "People at the Centre",
    description:
      "The everyday experiences and aspirations of people remain central to our perspective.",
    icon: Users,
  },
];

export default function WhySaakaar() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      // Heading reveal
      gsap.fromTo(
        ".why-heading-reveal",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-heading",
            start: "top 88%",
            once: true,
          },
        }
      );

      // Image reveal
      gsap.fromTo(
        ".why-image-frame",
        {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".why-visual",
            start: "top 85%",
            once: true,
          },
        }
      );

      // Soft image movement
      gsap.fromTo(
        ".why-image",
        { scale: 1.1, y: 10 },
        {
          scale: 1.02,
          y: -5,
          ease: "none",
          scrollTrigger: {
            trigger: ".why-visual",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );

      // Statement animation
      gsap.fromTo(
        ".why-statement-line",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-statement",
            start: "top 85%",
            once: true,
          },
        }
      );

      // Principles animation
      gsap.fromTo(
        ".why-principle",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-principles",
            start: "top 88%",
            once: true,
          },
        }
      );

      // Closing statement
      gsap.fromTo(
        ".why-closing",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".why-closing",
            start: "top 92%",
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
      id="why-saakaar"
      className="relative overflow-hidden bg-[#faf9f6] px-5 pt-5 pb-12 text-[#22231f] sm:px-8 sm:pt-6 md:px-12 md:pt-8 md:pb-14 lg:px-14 lg:pb-16"
    >
      <div className="mx-auto max-w-[1160px]">

        {/* Section heading */}
        <div className="why-heading mb-7 grid items-end gap-4 border-b border-[#dedbd2] pb-5 md:grid-cols-[1.2fr_0.8fr]">

          <div>
            <div className="why-heading-reveal mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#b49a62]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9b8657]">
                The Saakaar Difference
              </span>
            </div>

            <h2 className="overflow-hidden font-display text-[clamp(34px,4.2vw,52px)] font-normal leading-[1.08] tracking-[-0.04em]">
              <span className="why-heading-reveal block">
                Built on Trust.
              </span>
              <span className="why-heading-reveal block text-[#ad9560]">
                Driven by Purpose.
              </span>
            </h2>
          </div>

          <p className="why-heading-reveal max-w-[370px] pb-1 text-[12px] leading-[1.85] text-[#77766f] md:justify-self-end">
            Since 1996, our journey has been shaped by thoughtful
            development, meaningful relationships and a commitment
            to creating spaces that stand the test of time.
          </p>
        </div>

        {/* Main visual */}
        <div className="why-visual mb-8 grid items-stretch overflow-hidden md:grid-cols-2">

          <div className="why-image-frame relative min-h-[220px] overflow-hidden bg-[#e7e5df] sm:min-h-[270px] md:min-h-[310px]">
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
              alt="Thoughtfully designed contemporary living space"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="why-image object-cover"
            />
          </div>

          <div className="why-statement flex flex-col justify-center bg-[#f0eee8] px-6 py-7 sm:px-9 md:px-9 lg:px-11">

            <span className="why-statement-line mb-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9b8657]">
              More Than Construction
            </span>

            <h3 className="font-display text-[clamp(27px,3vw,39px)] font-normal leading-[1.18] tracking-[-0.03em]">
              <span className="why-statement-line block">
                We believe every
              </span>
              <span className="why-statement-line block">
                space should have
              </span>
              <span className="why-statement-line block text-[#ad9560]">
                a reason to exist.
              </span>
            </h3>

            <p className="why-statement-line mt-4 max-w-[410px] text-[12px] leading-[1.85] text-[#77766f]">
              Our work considers the people who will use a space,
              the environment around it and the value it can create
              over the years.
            </p>

            <div className="why-statement-line mt-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#b49a62]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b8657]">
                Our Philosophy
              </span>
            </div>
          </div>
        </div>

        {/* Guiding principles */}
        <div className="why-principles">

          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="font-display text-[23px] font-normal tracking-tight">
              What Defines Us
            </h3>

            <span className="text-right text-[9px] uppercase tracking-[0.16em] text-[#9b8657]">
              Four Guiding Principles
            </span>
          </div>

          <div className="grid grid-cols-1 border-y border-[#dedbd2] sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="why-principle group relative border-b border-[#dedbd2] px-4 py-5 transition-colors duration-500 hover:bg-[#f0eee8] sm:border-r sm:last:border-r-0 lg:border-b-0"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[10px] tracking-widest text-[#a69b83]">
                      {item.number}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dedbd2] text-[#ad9560] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#ad9560] group-hover:bg-[#ad9560] group-hover:text-white">
                      <Icon size={17} strokeWidth={1.5} />
                    </div>
                  </div>

                  <h4 className="font-display text-[18px] font-normal leading-tight tracking-[-0.02em]">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-[11px] leading-[1.8] text-[#77766f]">
                    {item.description}
                  </p>

                  <div className="mt-4 h-px w-7 bg-[#b49a62] transition-all duration-500 group-hover:w-14" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing */}
        <div className="why-closing mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-display text-[19px] text-[#8f7b50]">
            A lasting development begins with a thoughtful vision.
          </p>

          <a
            href="/about"
            className="group inline-flex w-fit items-center gap-2 border-b border-[#b49a62] pb-2 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#8f7b50] transition-colors hover:text-[#22231f]"
          >
            Discover Our Story
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
}
