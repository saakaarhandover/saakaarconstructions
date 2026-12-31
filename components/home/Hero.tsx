
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const ctx = gsap.context(() => {
      const image = hero.querySelector(".hero-image");
      const eyebrow = hero.querySelector(".hero-eyebrow");
      const headingLines = hero.querySelectorAll(".hero-heading-line");
      const description = hero.querySelector(".hero-description");
      const actions = hero.querySelector(".hero-actions");
      const bottomDetails = hero.querySelector(".hero-bottom-details");

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) return;

      // Initial cinematic reveal
      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .fromTo(
          image,
          {
            scale: 1.12,
            opacity: 0.7,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 2,
            ease: "power2.out",
          }
        )
        .fromTo(
          eyebrow,
          {
            y: 14,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
          },
          "-=1.3"
        )
        .fromTo(
          headingLines,
          {
            yPercent: 105,
            opacity: 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.13,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .fromTo(
          description,
          {
            y: 18,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
          },
          "-=0.45"
        )
        .fromTo(
          actions,
          {
            y: 14,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
          },
          "-=0.35"
        )
        .fromTo(
          bottomDetails,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.6,
          },
          "-=0.2"
        );

      // Gentle image movement linked to page scroll
      gsap.to(image, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // Scroll indicator
      gsap.to(".hero-scroll-icon", {
        y: 5,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, hero);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate h-[calc(100svh-84px)] min-h-[560px] max-h-[780px] w-full overflow-hidden bg-[#111110]"
    >
      {/* Background image */}

      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/hero/hero.png"
          alt="Saakaar residential development at night"
          fill
          priority
          sizes="100vw"
          className="hero-image object-cover object-[60%_center]"
        />
      </div>

      {/* Image treatment */}

      <div className="absolute inset-0 bg-black/20" />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

      {/* Main content */}

      <div className="relative z-10 flex h-full items-center px-6 pb-12 pt-12 md:px-12 lg:px-20">
        <div className="w-full max-w-[1250px]">

          {/* Eyebrow */}

          <div className="hero-eyebrow mb-6 flex items-center gap-4 md:mb-7">
            <span className="h-px w-10 bg-[#c4a46a]" />

            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#d6bd8b] md:text-[10px]">
              A Legacy of Building Better
            </span>
          </div>

          {/* Main heading */}

          <h1 className="max-w-[760px] font-display text-[clamp(3.5rem,6.4vw,6.7rem)] font-normal leading-[0.91] tracking-[-0.055em] text-[#f3f0e9]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-heading-line block">
                Building
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-heading-line block">
                Beyond
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-heading-line block text-[#c4a46a]">
                Expectations.
              </span>
            </span>
          </h1>

          {/* Description */}

          <p className="hero-description mt-6 max-w-[420px] text-[13px] leading-[1.8] text-white/75 md:mt-7 md:text-sm">
            Thoughtful spaces. Enduring foundations. A commitment
            to shaping places where life and communities grow.
          </p>

          {/* Buttons */}

          <div className="hero-actions mt-7 flex flex-wrap items-center gap-7">
            <Link
              href="/about"
              className="group flex items-center gap-4 bg-[#c4a46a] px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#111110] transition-colors duration-300 hover:bg-[#dfc58e] md:px-7 md:py-4"
            >
              Discover Saakaar

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/contact"
              className="group relative pb-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white"
            >
              Start a Conversation

              <span className="absolute bottom-0 left-0 h-px w-full bg-white/40 transition-colors duration-300 group-hover:bg-[#c4a46a]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom details */}

      <div className="hero-bottom-details absolute bottom-7 left-6 right-6 z-10 flex items-center justify-between md:left-12 md:right-12 lg:left-20 lg:right-20">
        <div className="flex items-center gap-3">
          <ArrowDown
            size={13}
            className="hero-scroll-icon text-[#c4a46a]"
          />

          <span className="text-[8px] uppercase tracking-[0.22em] text-white/55">
            Scroll to Explore
          </span>
        </div>

        <span className="text-[9px] tracking-[0.2em] text-white/55">
          EST. 1996
        </span>
      </div>
    </section>
  );
}
