
"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  MapPin,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Saakaar Aqua City",
    location: "Danapur, Patna",
    category: "Residential Township",
    status: "Completed Development",
    image: "/images/past%20projects/aqua.webp",
    description:
      "An expansive residential township created around thoughtful planning, community living and open spaces. Saakaar Aqua City brings together contemporary homes, lifestyle amenities and a community-focused environment.",
    details: [
      ["Location", "Danapur, Patna"],
      ["Development", "Residential Township"],
      ["Project Area", "12 Acres"],
      ["Towers", "20 Towers"],
      ["Height", "23 Storeys"],
      ["Open Space", "65%"],
      ["Amenities", "95+ Amenities"],
      ["Status", "Completed Development"],
    ],
  },
  {
    number: "02",
    name: "Amrapali Gardens",
    location: "Patna–Danapur Main Road",
    category: "Commercial & Residential",
    status: "Completed",
    image: "/images/past%20projects/amarpali-2.webp",
    description:
      "A mixed-use development bringing commercial convenience and residential spaces together at a prominent location on Patna–Danapur Main Road.",
    details: [
      ["Location", "Patna–Danapur Main Road"],
      ["Development", "Commercial-cum-Residential"],
      ["Configuration", "B+G+6"],
      ["Project Size", "70,000 sq. ft."],
      ["Start Date", "2007"],
      ["Completion", "2010"],
      ["Status", "Completed"],
    ],
  },
  {
    number: "03",
    name: "Gulmohar Greens",
    location: "Khagaul Road, Patna",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/gulmohar.webp",
    description:
      "A lifestyle residential development planned around comfortable living, contemporary architecture and everyday convenience.",
    details: [
      ["Location", "Khagaul Road, Patna"],
      ["Development", "Residential"],
      ["Configuration", "B+G+11"],
      ["Project Size", "1,10,000 sq. ft."],
      ["Start Date", "May 2012"],
      ["Completion", "March 2016"],
      ["Status", "Completed"],
    ],
  },
  {
    number: "04",
    name: "Orchid",
    location: "Khagaul Road, Patna",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/orchid.webp",
    description:
      "A residential development designed with a focus on comfortable homes, contemporary architecture and lifestyle amenities.",
    details: [
      ["Location", "Khagaul Road, Patna"],
      ["Development", "Residential"],
      ["Configuration", "B+G+12"],
      ["Project Size", "1,10,000 sq. ft."],
      ["Start Date", "February 2012"],
      ["Completion", "March 2017"],
      ["Status", "Completed"],
    ],
  },
  {
    number: "05",
    name: "Indu Villa",
    location: "Rajbanshi Nagar, Patna",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/indu-villa-1.webp",
    description:
      "A residential project in the heart of Patna, planned to offer well-appointed homes in an established neighbourhood.",
    details: [
      ["Location", "Rajbanshi Nagar, Patna"],
      ["Development", "Residential"],
      ["Configuration", "G+4"],
      ["Project Size", "15,000 sq. ft."],
      ["Start Date", "2010"],
      ["Completion", "2011"],
      ["Status", "Completed"],
    ],
  },
  {
    number: "06",
    name: "Kalptaru",
    location: "Kapasya Chowk, Begusarai",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/kalptaru.webp",
    description:
      "A residential development in Begusarai, adding to the range of projects delivered by Saakaar beyond Patna.",
    details: [
      ["Location", "Kapasya Chowk, Begusarai"],
      ["Development", "Residential"],
      ["Configuration", "G+5"],
      ["Project Size", "1,10,000 sq. ft."],
      ["Start Date", "August 2012"],
      ["Completion", "November 2017"],
      ["Status", "Completed"],
    ],
  },
  {
    number: "07",
    name: "Palm Greens",
    location: "Saguna More, Patna",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/palm-greens.webp",
    description:
      "A residential development planned in the Saguna More area, with an emphasis on comfortable homes and a contemporary lifestyle.",
    details: [
      ["Location", "Saguna More, Patna"],
      ["Development", "Residential"],
      ["Configuration", "2/3 Bedroom Homes"],
      ["Project Type", "Residential Development"],
      ["Status", "Project information available in company profile"],
    ],
  },
  {
    number: "08",
    name: "Saakaar Silver Residency",
    location: "Rajbansi Nagar, Patna",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/Saakaar-Silver-Residency.webp",
    description:
      "A residential development offering thoughtfully planned homes in an established Patna neighbourhood.",
    details: [
      ["Location", "Rajbansi Nagar, Road No. 1 Extension, Patna"],
      ["Development", "Residential"],
      ["Configuration", "G+3"],
      ["Project Size", "8,167 sq. ft."],
      ["Start Date", "27 February 2018"],
      ["Completion", "6 June 2020"],
      ["Status", "Completed"],
    ],
  },
  {
    number: "09",
    name: "Jiten Residency",
    location: "Patna, Bihar",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/jiten-residency.webp",
    description:
      "A residential development featuring planned living spaces and an architectural approach focused on everyday comfort.",
    details: [
      ["Location", "Patna, Bihar"],
      ["Development", "Residential"],
      ["Configuration", "Residential Homes"],
      ["Status", "Completed"],
    ],
  },
  {
    number: "10",
    name: "Sudarshan Mansion",
    location: "Congress Maidan, Patna",
    category: "Residential Development",
    status: "Completed",
    image: "/images/past%20projects/sudarshan.webp",
    description:
      "A residential development at Congress Maidan, Patna, designed to bring comfortable living spaces to an established city location.",
    details: [
      ["Location", "Congress Maidan, Kadam Kuan, Patna"],
      ["Development", "Residential"],
      ["Configuration", "B+G+4"],
      ["Project Size", "14,389 sq. ft."],
      ["Start Date", "April 2011"],
      ["Completion", "March 2014"],
      ["Status", "Completed"],
    ],
  },
];

export default function PastProjects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] =
    useState<(typeof projects)[number] | null>(null);

  const visibleCount = 3;
  const maxIndex = projects.length - visibleCount;

  const nextProject = () => {
    setActiveIndex((current) =>
      current >= maxIndex ? 0 : current + 1
    );
  };

  const previousProject = () => {
    setActiveIndex((current) =>
      current <= 0 ? maxIndex : current - 1
    );
  };

  return (
    <section
      id="past-projects"
      className="relative overflow-hidden bg-[#f8f8f5] py-20 text-[#20251f] md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 lg:px-20">

        {/* SECTION HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-3 block text-[9px] font-medium uppercase tracking-[0.30em] text-[#858b7d]">
              THE JOURNEY WE HAVE BUILT
            </span>

            <h2 className="font-sans text-3xl font-normal leading-tight tracking-[-0.045em] text-[#20251f] md:text-4xl lg:text-[42px]">
              Our Projects
            </h2>

            <span className="mt-3 block h-px w-10 bg-[#a68c4b]" />
          </div>

          <p className="max-w-[370px] text-sm font-normal leading-7 text-[#777b71]">
            Every project represents a chapter in our journey.
            Explore the developments that reflect our experience,
            commitment and approach to building.
          </p>
        </motion.div>

        {/* FEATURED PROJECT */}

        <div className="mb-7 flex items-center justify-between border-y border-[#dedfd5] py-5">
          <div>
            <span className="mb-2 block text-[9px] uppercase tracking-[0.22em] text-[#a68c4b]">
              Featured Development
            </span>

            <AnimatePresence mode="wait">
              <motion.h3
                key={activeIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-sans text-2xl font-normal tracking-tight text-[#254a31] md:text-3xl"
              >
                {projects[activeIndex].name}
              </motion.h3>
            </AnimatePresence>
          </div>

          <span className="text-[10px] tracking-[0.16em] text-[#888b80]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* PROJECT CARDS */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {projects
              .slice(activeIndex, activeIndex + visibleCount)
              .map((project, index) => (
                <motion.button
                  type="button"
                  key={project.number}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  onClick={() => setSelectedProject(project)}
                  className="group relative block w-full overflow-hidden border border-[#e5e5dd] bg-white text-left shadow-[0_5px_25px_rgba(30,50,30,0.03)] transition-shadow duration-500 hover:shadow-[0_15px_45px_rgba(30,50,30,0.12)]"
                >
                  <div className="relative aspect-[4/4.5] overflow-hidden">

                    <Image
                      src={project.image}
                      alt={`${project.name} - Saakaar Constructions`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/5" />

                    <span className="absolute left-5 top-5 text-[9px] font-medium tracking-[0.2em] text-white">
                      PROJECT {project.number}
                    </span>

                    <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-[#c4a46a] group-hover:bg-[#c4a46a] group-hover:text-[#20251f]">
                      <ArrowUpRight size={18} />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-6">

                      <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#d8b879]">
                        {project.category}
                      </span>

                      <h3 className="font-sans text-2xl font-medium leading-tight text-white transition-colors duration-300 group-hover:text-[#e4c58c] md:text-3xl">
                        {project.name}
                      </h3>

                      <div className="mt-3 flex items-center gap-2 text-xs text-white/75">
                        <MapPin size={13} />
                        {project.location}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/30 pt-4">
                        <span className="text-[9px] uppercase tracking-[0.18em] text-white/75">
                          {project.status}
                        </span>

                        <span className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#e4c58c]">
                          Explore Project
                          <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
          </AnimatePresence>
        </div>

        {/* NAVIGATION */}

        <div className="mt-9 flex flex-col items-center justify-between gap-5 border-t border-[#dedfd5] pt-7 sm:flex-row">

          <p className="text-[9px] uppercase tracking-[0.2em] text-[#999b91]">
            A portfolio of considered developments
          </p>

          <div className="flex items-center gap-4">

            <button
              type="button"
              onClick={previousProject}
              aria-label="Previous projects"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d7d9cf] text-[#254a31] transition-all duration-300 hover:border-[#254a31] hover:bg-[#254a31] hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>

            <span className="min-w-[65px] text-center text-[10px] tracking-[0.15em] text-[#777b71]">
              {String(activeIndex + 1).padStart(2, "0")} —{" "}
              {String(projects.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={nextProject}
              aria-label="Next projects"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d7d9cf] text-[#254a31] transition-all duration-300 hover:border-[#254a31] hover:bg-[#254a31] hover:text-white"
            >
              <ArrowRight size={18} />
            </button>

          </div>
        </div>
      </div>

      {/* PROJECT DETAIL MODAL */}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#172019]/70 p-4 backdrop-blur-md md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.name} project details`}
              initial={{ opacity: 0, scale: 0.94, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.4 }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto grid w-full max-w-5xl overflow-hidden border border-[#e6e5dc] bg-[#f8f8f5] shadow-2xl md:grid-cols-2"
            >

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-black/30 text-white transition hover:bg-[#254a31]"
              >
                <X size={18} />
              </button>

              <div className="relative min-h-[280px] md:min-h-[570px]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.2em] text-white">
                  Project {selectedProject.number}
                </span>
              </div>

              <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">

                <span className="mb-4 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#a68c4b]">
                  {selectedProject.category}
                </span>

                <h3 className="font-sans text-4xl font-normal leading-tight tracking-[-0.03em] text-[#254a31] md:text-5xl">
                  {selectedProject.name}
                </h3>

                <p className="mt-4 flex items-center gap-2 text-xs text-[#777b71]">
                  <MapPin size={14} className="text-[#a68c4b]" />
                  {selectedProject.location}
                </p>

                <p className="mt-7 text-sm leading-7 text-[#777b71]">
                  {selectedProject.description}
                </p>

                <div className="my-7 h-px bg-[#dedfd5]" />

                <span className="mb-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#a68c4b]">
                  Project Overview
                </span>

                <div className="grid grid-cols-2 gap-x-5 gap-y-5">
                  {selectedProject.details.map(([label, value]) => (
                    <div key={label}>
                      <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.15em] text-[#a0a195]">
                        {label}
                      </span>

                      <span className="text-xs leading-5 text-[#343c33]">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="mt-9 inline-flex w-fit items-center gap-3 border-b border-[#a68c4b] pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#254a31] transition hover:text-[#a68c4b]"
                >
                  Back to Projects
                  <ArrowUpRight size={15} />
                </button>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
