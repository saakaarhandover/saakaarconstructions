
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Leadership() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(
          ".lead-intro, .lead-copy, .lead-name-word, .lead-detail",
          { opacity: 1, y: 0, rotateX: 0 }
        );

        gsap.set(".lead-image-inner", {
          scale: 1,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
        });

        return;
      }

      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });

      intro
        .fromTo(
          ".lead-intro",
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          }
        )
        .fromTo(
          ".lead-image-inner",
          {
            clipPath: "inset(12% 0% 0% 0%)",
            scale: 1.08,
            opacity: 0.7,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 1.4,
            ease: "power3.inOut",
          },
          "-=0.4"
        )
        .fromTo(
          ".lead-name-word",
          {
            y: 55,
            opacity: 0,
            rotateX: -35,
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.85,
            stagger: 0.13,
            ease: "power4.out",
          },
          "-=0.7"
        )
        .fromTo(
          ".lead-copy",
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .fromTo(
          ".lead-detail",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.3"
        );

      gsap.fromTo(
        ".lead-accent-line",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".lead-accent-line",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.to(".lead-image-parallax", {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="leadership"
      className="relative overflow-hidden bg-[#171715] py-20 md:py-24 lg:py-28"
    >
      {/* Background detail */}

      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#c4a46a]/[0.035] blur-[120px]" />

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">

        {/* Section heading */}

        <div className="mb-12 grid grid-cols-1 items-end gap-7 md:mb-16 md:grid-cols-[1.2fr_0.8fr]">

          <div>
            <div className="lead-intro mb-5 flex items-center gap-4">
              <span className="h-px w-11 bg-[#c4a46a]" />

              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.27em] text-[#c4a46a]">
                The People Behind Saakaar
              </span>
            </div>

            <h2 className="lead-intro font-display text-5xl leading-[1.08] tracking-[-0.04em] text-[#f3f0e9] md:text-6xl lg:text-[68px]">
              Leadership With
              <br />
              <span className="text-[#c4a46a]">
                A Lasting Vision.
              </span>
            </h2>
          </div>

          <p className="lead-intro max-w-[410px] font-sans text-[14px] leading-[1.9] text-white/65 md:justify-self-end md:pb-2">
            Strong organisations are shaped by people,
            purpose and the vision to create something
            meaningful that stands beyond the present.
          </p>

        </div>

        {/* Leadership profile */}

        <div className="grid grid-cols-1 items-center gap-10 border-t border-white/15 pt-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:gap-24 lg:pt-14">

          {/* Portrait */}

          <div
            ref={imageRef}
            className="relative mx-auto w-full max-w-[470px]"
          >
            <div className="lead-image-inner relative aspect-[4/5] overflow-hidden bg-[#292722]">

              <div className="lead-image-parallax absolute inset-0">
                <Image
                  src="/images/about/Vishnu%20Choudhary.JFIF"
                  alt="Vishnu Kumar Choudhary, Managing Director of Saakaar Constructions"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.25em] text-[#e0c895]">
                  Leadership · Vision · Growth
                </span>
              </div>

            </div>

            {/* Decorative frame */}

            <div className="pointer-events-none absolute -bottom-3 -right-3 -z-0 h-24 w-24 border-b border-r border-[#c4a46a]/50" />

            <div className="absolute -left-3 -top-3 h-14 w-14 border-l border-t border-[#c4a46a]/50" />

          </div>

          {/* Leadership information */}

          <div className="relative">

            <div className="lead-copy mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#c4a46a]" />

              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c4a46a]">
                Managing Director
              </span>
            </div>

            {/* Animated name */}

            <h3
              className="mb-4 overflow-hidden font-display text-[42px] leading-[1.12] tracking-[-0.025em] text-[#f3f0e9] sm:text-5xl lg:text-[60px]"
              style={{ perspective: "700px" }}
            >
              <span className="lead-name-word inline-block">
                Vishnu Kumar
              </span>
              <br />
              <span className="lead-name-word inline-block text-[#c4a46a]">
                Choudhary
              </span>
            </h3>

            <p className="lead-copy font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
              Architect & Managing Director
              <span className="mx-2 text-[#c4a46a]">/</span>
              Saakaar Constructions
            </p>

            <div className="lead-accent-line my-7 h-px w-full bg-gradient-to-r from-[#c4a46a]/80 via-white/15 to-transparent" />

            <p className="lead-copy max-w-[620px] font-sans text-[15px] leading-[1.95] text-white/80 md:text-[16px]">
              An architect by profession, Vishnu Kumar
              Choudhary brings an understanding of design,
              planning and development to his leadership
              at Saakaar Constructions.
            </p>

            <p className="lead-copy mt-5 max-w-[620px] font-sans text-[15px] leading-[1.95] text-white/65 md:text-[16px]">
              With a vision rooted in thoughtful development
              and lasting value, his approach reflects the
              importance of creating spaces that respond
              to the needs of people and communities.
            </p>

            {/* Credentials */}

            <div className="mt-9 grid grid-cols-1 gap-6 border-y border-white/15 py-6 sm:grid-cols-2">

              <div className="lead-detail">
                <span className="mb-3 block font-sans text-[10px] font-semibold uppercase tracking-[0.19em] text-[#c4a46a]">
                  Education
                </span>

                <p className="font-sans text-[14px] leading-7 text-white/80">
                  Bachelor of Architecture
                  <br />
                  NIT Patna
                </p>
              </div>

              <div className="lead-detail">
                <span className="mb-3 block font-sans text-[10px] font-semibold uppercase tracking-[0.19em] text-[#c4a46a]">
                  Professional Focus
                </span>

                <p className="font-sans text-[14px] leading-7 text-white/80">
                  Architecture
                  <br />
                  Planning & Development
                </p>
              </div>

            </div>

            {/* Closing statement */}

            <div className="lead-detail mt-8 flex items-start gap-4">
              <span className="mt-2 h-7 w-px shrink-0 bg-[#c4a46a]" />

              <p className="max-w-[520px] font-display text-[22px] leading-[1.5] text-[#e0c895] md:text-[25px]">
                Building with purpose. Leading with vision.
              </p>
            </div>

          </div>

        </div>

        {/* Bottom signature */}

        <div className="lead-copy mt-16 flex items-center justify-between border-t border-white/10 pt-6">
          <span className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-white/40">
            Saakaar Constructions
          </span>

          <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#c4a46a]/70">
            Leadership & Legacy
          </span>
        </div>

      </div>
    </section>
  );
}
