
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Leadership() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease,
      },
    },
  };

  return (
    <section
      id="leadership"
      className="overflow-hidden bg-[#faf9f6] px-5 py-10 text-[#22231f] sm:px-8 md:py-12 lg:px-14"
    >
      <div className="mx-auto max-w-[1120px]">

        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.14,
              },
            },
          }}
          className="mb-7 flex flex-col justify-between gap-4 border-b border-[#dedbd2] pb-5 md:flex-row md:items-end"
        >
          <div>
            <motion.span
              variants={fadeUp}
              className="mb-2 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.23em] text-[#9b8657]"
            >
              <span className="h-px w-8 bg-[#b49a62]" />
              The People Behind Saakaar
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="font-display text-[34px] leading-[1.12] tracking-[-0.04em] sm:text-[42px]"
            >
              Leadership With{" "}
              <span className="text-[#b29a65]">
                A Lasting Vision.
              </span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp}
            className="max-w-[330px] pb-1 text-[12px] leading-6 text-[#77766f]"
          >
            Strong organisations are shaped by people, purpose and
            the vision to create something meaningful that stands
            beyond the present.
          </motion.p>
        </motion.div>

        {/* Main profile */}
        <div className="grid items-center gap-8 md:grid-cols-[0.78fr_1.22fr] md:gap-12">

          {/* Portrait */}
          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : -28,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: 0.9,
              ease,
            }}
            className="relative mx-auto w-full max-w-[370px] md:mx-0"
          >
            {/* Decorative corners */}
            <div className="absolute -left-2 -top-2 z-10 h-9 w-9 border-l border-t border-[#b49a62]" />
            <div className="absolute -bottom-2 -right-2 z-10 h-9 w-9 border-b border-r border-[#b49a62]" />

            <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#e9e8e3]">
              <Image
                src="/images/about/vishnu-sir.jpeg"
                alt="Vishnu Kumar Choudhary, Managing Director of Saakaar Constructions"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 370px"
                className="object-cover object-top"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 z-10 text-[9px] font-semibold uppercase tracking-[0.18em] text-white">
                Leadership · Vision · Growth
              </div>
            </div>
          </motion.div>

          {/* Profile information */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.12,
            }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.13,
                  delayChildren: 0.12,
                },
              },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="mb-3 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9b8657]"
            >
              <span className="h-px w-7 bg-[#b49a62]" />
              Managing Director
            </motion.span>

            <motion.h3
              variants={fadeUp}
              className="font-display text-[36px] leading-[1.08] tracking-[-0.04em] sm:text-[43px] lg:text-[47px]"
            >
              Vishnu Kumar{" "}
              <span className="text-[#b29a65]">
                Choudhary
              </span>
            </motion.h3>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#88877f]"
            >
              Architect & Managing Director / Saakaar Constructions
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="my-5 h-px bg-[#dedbd2]"
            />

            <motion.div
              variants={fadeUp}
              className="space-y-3 text-[12px] leading-[1.9] text-[#65665f]"
            >
              <p>
                An architect by profession, Vishnu Kumar Choudhary
                brings an understanding of design, planning and
                development to his leadership at Saakaar Constructions.
              </p>

              <p>
                With a vision rooted in thoughtful development and
                lasting value, his approach reflects the importance
                of creating spaces that respond to the needs of people
                and communities.
              </p>
            </motion.div>

            {/* Education and professional focus */}
            <motion.div
              variants={fadeUp}
              className="mt-5 grid grid-cols-2 gap-5 border-y border-[#dedbd2] py-4"
            >
              <div>
                <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b8657]">
                  Education
                </span>

                <p className="text-[12px] leading-6 text-[#45463f]">
                  Bachelor of Architecture
                  <br />
                  NIT Patna
                </p>
              </div>

              <div>
                <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b8657]">
                  Professional Focus
                </span>

                <p className="text-[12px] leading-6 text-[#45463f]">
                  Architecture
                  <br />
                  Planning & Development
                </p>
              </div>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-5 font-display text-[19px] leading-snug text-[#a38b59] sm:text-[21px]"
            >
              Building with purpose. Leading with vision.
            </motion.p>
          </motion.div>
        </div>

        {/* Closing divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mt-8 h-px origin-left bg-[#dedbd2]"
        />
      </div>
    </section>
  );
}
