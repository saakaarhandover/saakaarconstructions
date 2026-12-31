
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    number: "01",
    year: "1996",
    title: "The Beginning",
    subtitle: "A vision takes shape.",
    description:
      "Saakaar Constructions began its journey in Bihar with an ambition that went beyond constructing buildings. It was the beginning of a long-term commitment to creating places that make a lasting difference.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=90",
    alt: "Contemporary architectural building",
  },
  {
    number: "02",
    year: "The Early Years",
    title: "Building Trust",
    subtitle: "One project. One relationship at a time.",
    description:
      "Experience was built project by project and relationship by relationship. Every development strengthened the belief that quality, commitment and trust are the foundations of lasting relationships.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=90",
    alt: "Construction and development",
  },
  {
    number: "03",
    year: "The Next Chapter",
    title: "Expanding the Vision",
    subtitle: "Looking beyond individual developments.",
    description:
      "The vision evolved towards larger communities and commercial opportunities, bringing together people, infrastructure and progress through thoughtful development.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=90",
    alt: "Modern architectural development",
  },
  {
    number: "04",
    year: "Today",
    title: "Building with Purpose",
    subtitle: "Experience shaping the future.",
    description:
      "Saakaar is shaped by experience, people and values. The focus remains on responsible development, thoughtful planning and creating places that serve communities over time.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
    alt: "Contemporary residential architecture",
  },
  {
    number: "05",
    year: "Tomorrow",
    title: "Building for Scale",
    subtitle: "A stronger vision for the future.",
    description:
      "The next chapter is about building a stronger, more capable and future-ready organisation, embracing innovation, sustainable development and opportunities across Eastern India.",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=90",
    alt: "Contemporary city architecture",
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const conditions = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          reducedMotion: boolean;
        };

        if (conditions.reducedMotion) return;

        // Hero image movement
        gsap.fromTo(
          section.querySelector(".journey-hero-image"),
          { scale: 1.18, yPercent: -3 },
          {
            scale: 1,
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section.querySelector(".journey-hero"),
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        // Hero text reveal
        const opening = gsap.timeline({
          scrollTrigger: {
            trigger: section.querySelector(".journey-hero"),
            start: "top 70%",
            once: true,
          },
        });

        opening
          .from(section.querySelector(".journey-eyebrow"), {
            opacity: 0,
            x: -30,
            duration: 0.8,
          })
          .from(
            section.querySelector(".journey-year"),
            {
              opacity: 0,
              y: 100,
              scale: 0.85,
              duration: 1.3,
              ease: "power4.out",
            },
            "-=0.3"
          )
          .from(
            section.querySelector(".journey-opening-title"),
            {
              opacity: 0,
              y: 70,
              duration: 1.1,
              ease: "power3.out",
            },
            "-=0.7"
          )
          .from(
            section.querySelector(".journey-opening-copy"),
            {
              opacity: 0,
              y: 25,
              duration: 0.8,
            },
            "-=0.5"
          );

        // Timeline progress
        gsap.fromTo(
          section.querySelector(".journey-progress"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section.querySelector(".journey-timeline"),
              start: "top 55%",
              end: "bottom 55%",
              scrub: 0.8,
            },
          }
        );

        // Chapter reveals
        const chapterElements = gsap.utils.toArray<HTMLElement>(
          section.querySelectorAll(".journey-chapter")
        );

        chapterElements.forEach((chapter) => {
          const image = chapter.querySelector(".journey-photo");
          const content = chapter.querySelector(".journey-content");
          const marker = chapter.querySelector(".journey-marker");
          const year = chapter.querySelector(".journey-chapter-year");
          const title = chapter.querySelector(".journey-chapter-title");
          const copy = chapter.querySelector(".journey-chapter-copy");

          const direction =
            chapter.classList.contains("journey-reverse") ? -1 : 1;

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: chapter,
              start: "top 72%",
              once: true,
            },
          });

          timeline
            .fromTo(
              marker,
              { scale: 0, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: "back.out(2)",
              }
            )
            .fromTo(
              image,
              {
                clipPath: "inset(0 0 100% 0)",
                y: 35,
              },
              {
                clipPath: "inset(0 0 0% 0)",
                y: 0,
                duration: 1.2,
                ease: "power4.inOut",
              },
              "-=0.1"
            )
            .fromTo(
              content,
              {
                opacity: 0,
                x: conditions.desktop ? 55 * direction : 0,
                y: conditions.mobile ? 30 : 0,
              },
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 1,
                ease: "power3.out",
              },
              "-=0.8"
            )
            .from(year, { opacity: 0, y: 20, duration: 0.5 }, "-=0.45")
            .from(title, { opacity: 0, y: 30, duration: 0.7 }, "-=0.25")
            .from(copy, { opacity: 0, y: 20, duration: 0.7 }, "-=0.35");

          // Image parallax
          if (image) {
            const imageElement = image.querySelector("img");

            if (imageElement) {
              gsap.to(imageElement, {
                yPercent: 10,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              });
            }
          }
        });

        // Finale reveal
        const finale = section.querySelector(".journey-finale");
        const finaleContent = section.querySelector(
          ".journey-finale-content"
        );

        gsap.fromTo(
          finaleContent,
          { opacity: 0, y: 55 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: finale,
              start: "top 75%",
              once: true,
            },
          }
        );

        // Finale typography: flowing entrance
        const finaleWords = section.querySelectorAll(".finale-word");

        gsap.fromTo(
          finaleWords,
          {
            opacity: 0,
            y: 85,
            rotateX: -18,
            skewY: 4,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            skewY: 0,
            duration: 1.35,
            stagger: 0.18,
            ease: "power4.out",
            scrollTrigger: {
              trigger: finale,
              start: "top 65%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          section.querySelector(".finale-watermark"),
          { opacity: 0, x: -45 },
          {
            opacity: 1,
            x: 0,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: finale,
              start: "top 65%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          section.querySelector(".finale-gold-line"),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: finale,
              start: "top 70%",
              once: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="journey-section overflow-hidden"
    >
      {/* HERO */}

      <div className="journey-hero relative flex min-h-[65vh] flex-col justify-end overflow-hidden px-6 pb-12 pt-24 md:min-h-[75vh] md:px-12 md:pb-16 lg:px-20">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2200&q=90"
            alt="Contemporary architecture"
            fill
            sizes="100vw"
            className="journey-hero-image object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f8f8f5] via-[#f8f8f5]/65 to-[#f8f8f5]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1450px]">
          <div className="journey-eyebrow mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-[#aa9656]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#8e8051]">
              Our Journey
            </span>
          </div>

          <div className="overflow-hidden">
            <div className="journey-year font-sans text-[clamp(7rem,20vw,17rem)] font-semibold leading-[0.78] tracking-[-0.09em] text-[#214d36]">
              1996
            </div>
          </div>

          <div className="journey-opening-title mt-10 grid gap-8 border-t border-[#20251f]/20 pt-7 md:grid-cols-[1.3fr_0.7fr] md:items-end">
            <h2 className="font-display text-5xl leading-[1.04] tracking-[-0.04em] text-[#20251f] md:text-7xl lg:text-8xl">
              Where We
              <br />
              <span className="text-[#214d36]">Came From.</span>
            </h2>

            <p className="journey-opening-copy max-w-[390px] text-sm leading-7 text-[#777970]">
              A journey that began with a simple belief:
              what we build should make a lasting difference.
            </p>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-[#20251f]/15 pt-4">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#777970]">
              Scroll to discover our story
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[#9b8950]">
              EST. 1996
            </span>
          </div>
        </div>
      </div>

      {/* TIMELINE INTRODUCTION */}

      <div className="mx-auto max-w-[1450px] px-6 pb-7 pt-16 md:px-12 md:pt-20 lg:px-20">
        <div className="grid gap-7 border-b border-[#20251f]/15 pb-8 md:grid-cols-[1fr_0.55fr] md:items-end">
          <div>
            <span className="mb-4 block text-[10px] uppercase tracking-[0.3em] text-[#9b8950]">
              Five Chapters. One Vision.
            </span>

            <h2 className="font-display text-5xl leading-[1.08] text-[#20251f] md:text-7xl">
              The journey of
              <br />
              <span className="text-[#214d36]">becoming.</span>
            </h2>
          </div>

          <p className="max-w-[390px] text-sm leading-7 text-[#777970]">
            Every chapter has shaped our perspective.
            Every experience has strengthened the foundation
            for what comes next.
          </p>
        </div>
      </div>

      {/* TIMELINE */}

      <div className="journey-timeline relative mx-auto max-w-[1450px] px-6 pb-12 md:px-12 lg:px-20">
        <div className="pointer-events-none absolute bottom-0 left-[35px] top-0 w-px bg-[#20251f]/15 md:left-1/2" />

        <div className="journey-progress pointer-events-none absolute bottom-0 left-[35px] top-0 w-px origin-top bg-[#aa9656] md:left-1/2" />

        {chapters.map((chapter, index) => (
          <article
            key={chapter.number}
            className={`journey-chapter relative mb-14 grid grid-cols-1 gap-5 md:mb-20 md:grid-cols-2 md:items-center md:gap-20 ${
              index % 2 === 1 ? "journey-reverse" : ""
            }`}
          >
            <div className="journey-marker absolute left-[24px] top-4 z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-[#aa9656] bg-[#f8f8f5] md:left-1/2 md:-translate-x-1/2">
              <span className="h-2 w-2 rounded-full bg-[#aa9656]" />
            </div>

            <div className="journey-photo relative ml-12 h-[230px] overflow-hidden bg-[#e8e8e2] md:ml-0 md:h-[360px]">
              <Image
                src={chapter.image}
                alt={chapter.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/5" />

              <div className="absolute bottom-5 left-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#aa9656]" />
                <span className="text-[9px] uppercase tracking-[0.25em] text-white">
                  Chapter {chapter.number}
                </span>
              </div>
            </div>

            <div className="journey-content ml-12 max-w-[500px] md:ml-0">
              <div className="journey-chapter-year mb-4 flex items-center gap-4">
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#9b8950]">
                  {chapter.year}
                </span>
                <span className="h-px w-10 bg-[#20251f]/20" />
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#92928a]">
                  {chapter.number} / 05
                </span>
              </div>

              <h3 className="journey-chapter-title mb-3 font-display text-4xl leading-[1.1] tracking-[-0.03em] text-[#20251f] md:text-5xl lg:text-6xl">
                {chapter.title}
              </h3>

              <p className="mb-4 text-sm font-medium text-[#4f554e]">
                {chapter.subtitle}
              </p>

              <p className="journey-chapter-copy max-w-[430px] text-sm leading-7 text-[#777970]">
                {chapter.description}
              </p>

              <div className="mt-6 h-px w-16 bg-[#aa9656]/70" />
            </div>
          </article>
        ))}
      </div>

      {/* WHITE TYPOGRAPHIC FINALE */}

      <section className="journey-finale">
        <div className="finale-inner">
          <div className="finale-heading">
            <span className="finale-eyebrow">THE WAY WE BUILD</span>
            <h2>Our Vision</h2>
            <span className="finale-gold-line" />
          </div>

          <div className="finale-artwork">
            <span className="finale-counter">05 / 05</span>

            <span className="finale-watermark" aria-hidden="true">
              SAAKAAR
            </span>

            <div className="finale-words">
              <div className="finale-word finale-word-solid">
                BUILDING
              </div>

              <div className="finale-word finale-word-outline">
                FOR LIFE.
              </div>
            </div>

            <span className="finale-caption">OUR PURPOSE</span>
          </div>

          <div className="finale-bottom">
            <p>
              Our ambition is not simply to build more.
              <br />
              <span>It is to build better.</span>
            </p>

            <div className="finale-footer">
              <span />
              <small>SAKAAR CONSTRUCTIONS</small>
              <span />
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .journey-section {
          background: #f8f8f5;
          color: #20251f;
        }

        .journey-finale {
          position: relative;
          overflow: hidden;
          background: #f8f8f5;
          color: #20251f;
          padding: 65px 7vw 55px;
          border-top: 1px solid rgba(32, 37, 31, 0.13);
        }

        .finale-inner {
          max-width: 1180px;
          margin: 0 auto;
        }

        .finale-heading {
          margin-bottom: 48px;
        }

        .finale-eyebrow {
          display: block;
          margin-bottom: 15px;
          color: #858477;
          font-size: 9px;
          letter-spacing: 0.28em;
        }

        .finale-heading h2 {
          margin: 0;
          font-family: inherit;
          font-size: clamp(27px, 3vw, 38px);
          font-weight: 400;
          letter-spacing: -0.055em;
          line-height: 1.1;
        }

        .finale-gold-line {
          display: block;
          width: 34px;
          height: 2px;
          margin-top: 17px;
          background: #aa9656;
          transform-origin: left center;
        }

        .finale-artwork {
          position: relative;
          min-height: 260px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-left: 3%;
          isolation: isolate;
        }

        .finale-counter {
          position: relative;
          z-index: 2;
          margin-bottom: 22px;
          color: #92928a;
          font-size: 9px;
          letter-spacing: 0.2em;
        }

        .finale-watermark {
          position: absolute;
          z-index: -1;
          top: 50%;
          left: 18%;
          color: rgba(32, 37, 31, 0.035);
          font-size: clamp(70px, 12vw, 150px);
          font-weight: 800;
          letter-spacing: -0.08em;
          transform: translateY(-50%);
          white-space: nowrap;
          pointer-events: none;
        }

        .finale-words {
          position: relative;
          width: fit-content;
          perspective: 800px;
        }

        .finale-word {
          font-family: inherit;
          font-size: clamp(55px, 9vw, 112px);
          font-weight: 750;
          letter-spacing: -0.075em;
          line-height: 0.88;
          white-space: nowrap;
          will-change: transform, opacity;
        }

        .finale-word-solid {
          color: #214d36;
        }

        .finale-word-outline {
          margin-top: 7px;
          color: transparent;
          -webkit-text-stroke: 1.2px #829187;
        }

        .finale-caption {
          display: block;
          margin-top: 24px;
          color: #9b925e;
          font-size: 8px;
          font-weight: 600;
          letter-spacing: 0.3em;
        }

        .finale-bottom {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-top: 42px;
          padding-top: 23px;
          border-top: 1px solid #deded7;
        }

        .finale-bottom p {
          margin: 0;
          color: #252a25;
          font-size: clamp(17px, 2vw, 23px);
          line-height: 1.5;
          letter-spacing: -0.035em;
        }

        .finale-bottom p span {
          color: #214d36;
        }

        .finale-footer {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-bottom: 5px;
        }

        .finale-footer span {
          width: 25px;
          height: 1px;
          background: #aa9656;
        }

        .finale-footer small {
          color: #858477;
          font-size: 8px;
          letter-spacing: 0.2em;
          white-space: nowrap;
        }

        @media (max-width: 600px) {
          .journey-finale {
            padding: 48px 22px 38px;
          }

          .finale-heading {
            margin-bottom: 35px;
          }

          .finale-artwork {
            min-height: 205px;
            padding-left: 0;
          }

          .finale-word {
            font-size: clamp(49px, 12vw, 72px);
          }

          .finale-watermark {
            left: 0;
            font-size: 75px;
          }

          .finale-bottom {
            align-items: flex-start;
            flex-direction: column;
            margin-top: 30px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .finale-word,
          .finale-watermark {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
