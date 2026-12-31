
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CompanyIntro() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".intro-copy",
        {
          y: 32,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".intro-image",
        {
          clipPath: "inset(0 0 12% 0)",
          opacity: 0.7,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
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
      id="company"
      className="relative overflow-hidden bg-[#171715] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-14 px-6 md:px-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20 lg:px-20">

        {/* BRAND INTRODUCTION */}

        <div className="order-2 lg:order-1">

          {/* Section label */}

          <div className="intro-copy mb-9 flex items-center gap-4">
            <span className="h-px w-12 bg-[#c4a46a]" />

            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#c4a46a]">
              Who We Are
            </span>
          </div>

          {/* Main brand heading */}

          <h2 className="intro-copy font-display text-[42px] font-normal leading-[1.13] tracking-[-0.035em] text-[#f3f0e9] sm:text-[50px] md:text-[58px] lg:text-[61px] xl:text-[66px]">
            An Enduring
            <br />
            <span className="text-[#c4a46a]">
              Legacy.
            </span>
            <br />
            An Evolving
            <br />
            Vision.
          </h2>

          {/* Brand description */}

          <p className="intro-copy mt-8 max-w-[510px] font-sans text-[15px] leading-[1.9] text-white/75 md:text-[16px]">
            Saakaar Constructions is driven by a vision to shape
            meaningful spaces and create lasting value. Our approach
            goes beyond building structures, bringing together
            thoughtful development, responsible practices and a
            commitment to the communities we serve.
          </p>

          <p className="intro-copy mt-5 max-w-[510px] font-sans text-[15px] leading-[1.9] text-white/65 md:text-[16px]">
            As we look ahead, we continue to evolve with changing
            aspirations, new possibilities and a clear focus on
            building a stronger future.
          </p>

          {/* CTA */}

          <div className="intro-copy mt-10">
            <Link
              href="/about"
              className="group inline-flex items-center gap-5 border-b border-[#c4a46a]/60 pb-3 font-sans text-[11px] font-semibold uppercase tracking-[0.17em] text-[#d4b77d] transition-all duration-300 hover:border-[#e0c895] hover:text-[#e0c895]"
            >
              Discover Our Story

              <ArrowUpRight
                size={17}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

        </div>

        {/* ARCHITECTURAL IMAGE */}

        <div className="intro-image relative order-1 h-[400px] overflow-hidden bg-[#22211e] sm:h-[500px] md:h-[570px] lg:order-2 lg:h-[660px]">

          <Image
            src="/images/about/abou.jpg"
            alt="Contemporary residential architecture"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-center transition-transform duration-[1800ms] hover:scale-[1.035]"
          />

          {/* Image overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/5" />

          {/* Image caption */}

          <div className="absolute bottom-9 left-7 border-l border-[#c4a46a] pl-5 sm:bottom-11 sm:left-10">

            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
              Our Perspective
            </p>

            <p className="mt-2 font-display text-[24px] font-normal text-white sm:text-[27px]">
              Beyond the ordinary.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
