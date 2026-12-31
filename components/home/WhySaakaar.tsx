
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ShieldCheck,
  Compass,
  Layers3,
  Users,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    number: "01",
    title: "Experience & Understanding",
    description:
      "Built on decades of industry experience, our approach begins with understanding the needs of people, places and the purpose behind every development.",
    icon: Compass,
    keyword: "EXPERIENCE",
  },
  {
    number: "02",
    title: "Commitment to Quality",
    description:
      "We believe lasting developments are shaped by thoughtful planning, attention to detail and a consistent commitment to quality at every stage.",
    icon: ShieldCheck,
    keyword: "QUALITY",
  },
  {
    number: "03",
    title: "Thoughtful Development",
    description:
      "From the initial vision to the final details, we bring planning and execution together to create spaces with purpose and lasting value.",
    icon: Layers3,
    keyword: "PURPOSE",
  },
  {
    number: "04",
    title: "People at the Centre",
    description:
      "Every development is ultimately about people. Their everyday experiences, aspirations and sense of belonging remain central to our perspective.",
    icon: Users,
    keyword: "PEOPLE",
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

      if (reduceMotion) {
        gsap.set(".why-reveal", { opacity: 1, y: 0 });
        gsap.set(".why-image", { clipPath: "inset(0 0 0 0)" });
        return;
      }

      gsap.fromTo(
        ".why-heading",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".why-image",
        {
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
          scale: 1.06,
        },
        {
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".why-visual",
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".why-card",
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".why-bottom",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-bottom",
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
      id="why-saakaar"
      className="relative overflow-hidden bg-[#111110] py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">

        {/* Section heading */}
        <div className="why-heading mb-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-11 bg-[#c4a46a]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c4a46a]">
                The Saakaar Difference
              </span>
            </div>

            <h2 className="font-display text-[42px] font-normal leading-[1.08] tracking-[-0.04em] text-[#f3f0e9] sm:text-5xl md:text-6xl lg:text-[70px]">
              Built on Trust.
              <br />
              <span className="text-[#c4a46a]">
                Driven by Purpose.
              </span>
            </h2>
          </div>

          <div className="max-w-[430px] lg:justify-self-end">
            <p className="text-sm leading-7 text-white/65 md:text-[15px]">
              Since 1996, our journey has been shaped by a
              commitment to thoughtful development, meaningful
              relationships and creating spaces that stand the
              test of time.
            </p>
          </div>
        </div>

        {/* Main visual and statement */}
        <div className="why-visual relative mb-14 grid min-h-[330px] overflow-hidden bg-[#22211e] md:min-h-[410px] lg:grid-cols-[1.05fr_0.95fr]">

          <div className="why-image relative min-h-[300px] overflow-hidden md:min-h-[410px]">
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
              alt="Contemporary architectural development"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-[1600ms] hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute bottom-6 left-6">
              <span className="border border-white/40 bg-black/20 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                A Perspective Built Over Time
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center px-7 py-10 md:px-12 lg:px-14">
            <span className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c4a46a]">
              More Than Construction
            </span>

            <h3 className="max-w-[480px] font-display text-3xl leading-[1.2] tracking-[-0.025em] text-[#f3f0e9] md:text-4xl lg:text-[46px]">
              We believe every space should have a reason to exist.
            </h3>

            <p className="mt-6 max-w-[460px] text-sm leading-7 text-white/60">
              Our work is guided by a wider perspective — one
              that considers the people who will use a space,
              the environment around it and the value it can
              create over the years.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-[#c4a46a]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c4a46a]">
                Our Philosophy
              </span>
            </div>
          </div>
        </div>

        {/* Four principles */}
        <div className="mb-5 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
            What Defines Us
          </span>

          <span className="text-[9px] uppercase tracking-[0.16em] text-[#c4a46a]">
            Four Guiding Principles
          </span>
        </div>

        <div className="why-grid grid grid-cols-1 border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">

          {principles.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="why-card group relative border-b border-white/15 py-8 sm:px-6 lg:border-b-0 lg:border-l lg:px-7 lg:py-9 first:lg:border-l-0 first:lg:pl-0"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.15em] text-white/35">
                    {item.number}
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#c4a46a] transition-all duration-500 group-hover:rotate-12 group-hover:border-[#c4a46a] group-hover:bg-[#c4a46a] group-hover:text-[#111110]">
                    <Icon size={17} strokeWidth={1.5} />
                  </div>
                </div>

                <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c4a46a]">
                  {item.keyword}
                </span>

                <h3 className="max-w-[230px] font-display text-[23px] leading-[1.25] text-[#f3f0e9] transition-colors duration-300 group-hover:text-[#d8b879]">
                  {item.title}
                </h3>

                <p className="mt-5 text-[12px] leading-[1.9] text-white/55">
                  {item.description}
                </p>

                <div className="mt-7 h-px w-8 bg-[#c4a46a]/60 transition-all duration-500 group-hover:w-16" />
              </div>
            );
          })}

        </div>

        {/* Closing statement */}
        <div className="why-bottom mt-12 flex flex-col justify-between gap-5 border-t border-white/15 pt-7 md:flex-row md:items-center">
          <p className="max-w-[650px] font-display text-xl leading-relaxed text-white/75 md:text-2xl">
            A lasting development begins with a thoughtful vision.
          </p>

          <a
            href="/about"
            className="group inline-flex w-fit items-center gap-4 border-b border-[#c4a46a]/60 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c4a46a] transition-colors hover:text-white"
          >
            Discover Our Story
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
}
