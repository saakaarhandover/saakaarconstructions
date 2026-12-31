
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    number: "01",
    category: "PROJECT",
    question: "Where is Saakaar Aqua City located?",
    answer:
      "Saakaar Aqua City is located at Usari Bandh Road, Sahpur, Danapur, Patna, Bihar – 801503. Its location provides access to important destinations across the Patna region.",
  },
  {
    number: "02",
    category: "PROJECT",
    question: "Is Saakaar Aqua City a completed residential project?",
    answer:
      "Yes. Saakaar Aqua City is a completed residential development by Saakaar Constructions. The project can be explored through its photographs and development details on this website.",
  },
  {
    number: "03",
    category: "DEVELOPMENT",
    question: "How large is the Saakaar Aqua City development?",
    answer:
      "Saakaar Aqua City has been developed across approximately 12 acres of land, with 65% open space within the development.",
  },
  {
    number: "04",
    category: "DEVELOPMENT",
    question: "How many towers are there in Saakaar Aqua City?",
    answer:
      "The development comprises 20 residential towers, each designed with 23 storeys.",
  },
  {
    number: "05",
    category: "LIFESTYLE",
    question: "What amenities are available at Saakaar Aqua City?",
    answer:
      "The development features more than 95 amenities, including recreational, sports, leisure and community facilities. Visitors can explore the Amenities & Lifestyle section for a closer look.",
  },
  {
    number: "06",
    category: "LOCATION",
    question: "Which important destinations are accessible from Aqua City?",
    answer:
      "The development is situated in Danapur, with access to railway, healthcare, education and air connectivity across the Patna region. Refer to the Location & Connectivity section for destination details.",
  },
  {
    number: "07",
    category: "ENQUIRY",
    question: "How can I get more information about Saakaar Aqua City?",
    answer:
      "You can contact Saakaar Constructions through the enquiry section on this website for further information about the completed development.",
  },
];

export default function AquaFAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      gsap.fromTo(
        ".faq-intro",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-intro-wrap",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".faq-item",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".faq-side",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-side",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="aqua-faq"
      className="relative overflow-hidden bg-[#f1eee7] px-5 py-16 text-[#25231f] sm:px-8 md:px-12 md:py-20 lg:px-20"
    >
      <div className="relative z-10 mx-auto max-w-[1240px]">

        {/* INTRODUCTION */}

        <div className="faq-intro-wrap mb-11 grid gap-6 border-b border-[#25231f]/15 pb-8 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-16">

          <div>
            <div className="faq-intro mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#927344]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-[#927344]">
                Frequently Asked Questions
              </span>
            </div>

            <h2 className="faq-intro font-display text-[39px] font-medium leading-[1.08] sm:text-[47px] lg:text-[53px]">
              A few things
              <span className="block text-[#927344]">
                you may want to know.
              </span>
            </h2>
          </div>

          <p className="faq-intro max-w-[480px] text-[14px] leading-[1.9] text-[#716c63] md:pb-1">
            Find answers to common questions about Saakaar
            Aqua City, its development, location and residential
            features.
          </p>
        </div>

        {/* FAQ CONTENT */}

        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">

          {/* LEFT SIDE */}

          <div className="faq-side flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927344]">
                Need clarity?
              </p>

              <h3 className="mt-4 font-display text-[29px] leading-[1.18] sm:text-[34px]">
                Information that helps you understand the project.
              </h3>

              <p className="mt-5 text-[14px] leading-[1.9] text-[#777168]">
                Explore the answers or get in touch with
                Saakaar Constructions for additional information.
              </p>
            </div>

            <div className="mt-9 border-t border-[#25231f]/15 pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#927344]">
                About the development
              </p>

              <p className="mt-2 font-display text-[25px] text-[#25231f]">
                Saakaar Aqua City
              </p>

              <p className="mt-1 text-[13px] text-[#827c72]">
                Danapur, Patna, Bihar
              </p>
            </div>
          </div>

          {/* RIGHT SIDE ACCORDION */}

          <div className="faq-list border-t border-[#25231f]/20">

            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.number}
                  className={`faq-item border-b border-[#25231f]/15 transition-colors duration-300 ${
                    isOpen ? "bg-white/65" : "bg-transparent"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                    className="group flex w-full items-center gap-4 px-3 py-5 text-left sm:gap-6 sm:px-5 sm:py-6"
                  >
                    <span className="w-7 shrink-0 font-sans text-[11px] tabular-nums text-[#927344]">
                      {faq.number}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#a09278]">
                        {faq.category}
                      </span>

                      <span
                        className={`block font-display text-[21px] leading-[1.3] transition-colors duration-300 sm:text-[24px] ${
                          isOpen
                            ? "text-[#927344]"
                            : "text-[#292720] group-hover:text-[#927344]"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[#927344] bg-[#927344] text-white"
                          : "rotate-0 border-[#25231f]/20 text-[#927344] group-hover:border-[#927344]"
                      }`}
                      aria-hidden="true"
                    >
                      <span className="text-[22px] font-light leading-none">
                        +
                      </span>
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pl-[55px] pr-12 sm:pl-[76px] sm:pr-16">
                        <p className="max-w-[600px] text-[14px] leading-[1.9] text-[#777168]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM NOTE */}

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#25231f]/15 pt-7 sm:flex-row sm:items-center">
          <p className="text-[13px] leading-[1.7] text-[#777168]">
            Still have a question about Saakaar Aqua City?
          </p>

          <a
            href="#aqua-enquiry"
            className="group inline-flex items-center gap-5 bg-[#25231f] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-white transition-colors duration-300 hover:bg-[#927344]"
          >
            Contact Saakaar
            <span className="text-base transition-transform duration-300 group-hover:translate-x-2">
              ↗
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}
