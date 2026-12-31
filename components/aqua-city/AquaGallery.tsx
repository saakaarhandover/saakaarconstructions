
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type GalleryItem = {
  title: string;
  category: string;
  description: string;
  image: string;
  featured?: boolean;
};

const galleryItems: GalleryItem[] = [
  {
    title: "Aerial View",
    category: "Development",
    description: "An overview of Saakaar Aqua City, Danapur, Patna.",
    image: "saakaar-aqua-city-aerial-sky-view-residential-complex",
    featured: true,
  },
  {
    title: "Residential Towers",
    category: "Architecture",
    description: "Residential towers within the development.",
    image: "saakaar-aqua-city-aerial-view-residential-towers",
  },
  {
    title: "Tower Exterior",
    category: "Architecture",
    description: "A closer look at the residential architecture.",
    image: "aqua-city-residential-township-danapur-patna",
  },
  {
    title: "Landscaped Spaces",
    category: "Landscaping",
    description: "Landscaped open spaces within the community.",
    image: "aqua-city-patna-landscaped-open-space",
  },
  {
    title: "Swimming Pool",
    category: "Lifestyle",
    description: "Swimming pool and recreational facilities.",
    image: "saakaar-aqua-city-elevated-swimming-pool-aerial-view",
  },
  {
    title: "Community Spaces",
    category: "Lifestyle",
    description: "Spaces designed for everyday community activities.",
    image: "saakaar-aqua-city-family-friendly-community-hall",
  },
  {
    title: "Residential Interiors",
    category: "Interiors",
    description: "A view of the residential interiors.",
    image: "aqua-city-patna-premium-residential-interior",
  },
  {
    title: "Building Entrance",
    category: "Architecture",
    description: "The residential building entrance.",
    image: "aqua-city-patna-residential-building-entrance",
  },
  {
    title: "Children's Play Area",
    category: "Lifestyle",
    description: "A dedicated outdoor play space for children.",
    image: "saakaar-aqua-city-kids-playground-slide",
  },
  {
    title: "Fitness Facilities",
    category: "Lifestyle",
    description: "Fitness and recreation facilities.",
    image: "saakaar-aqua-city-gym-fitness-equipment",
  },
  {
    title: "Outdoor Amphitheatre",
    category: "Lifestyle",
    description: "An outdoor gathering and activity space.",
    image: "saakaar-aqua-city-outdoor-amphitheatre",
  },
  {
    title: "Green Spaces",
    category: "Landscaping",
    description: "Open green areas within the development.",
    image: "saakaar-aqua-city-landscaped-green-garden",
  },
];

const categories = [
  "All",
  "Development",
  "Architecture",
  "Landscaping",
  "Lifestyle",
  "Interiors",
];

function ProjectImage({
  image,
  alt,
  className,
}: {
  image: string;
  alt: string;
  className?: string;
}) {
  const [extensionIndex, setExtensionIndex] = useState(0);
  const extensions = [".webp", ".png", ".jpg", ".jpeg"];

  return (
    <img
      src={`/images/projects/${image}${extensions[extensionIndex]}`}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (extensionIndex < extensions.length - 1) {
          setExtensionIndex((current) => current + 1);
        }
      }}
    />
  );
}

export default function AquaGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".gallery-eyebrow, .gallery-title, .gallery-intro", {
        y: 35,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
        },
      });

      gsap.from(".gallery-card", {
        y: 55,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 80%",
        },
      });

      gsap.from(".gallery-feature", {
        clipPath: "inset(10% 8% 10% 8%)",
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-feature",
          start: "top 85%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null
            ? 0
            : (current + 1) % filteredItems.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? 0
            : (current - 1 + filteredItems.length) %
              filteredItems.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, filteredItems.length]);

  const openImage = (index: number) => {
    setSelectedIndex(index);
  };

  const nextImage = () => {
    setSelectedIndex((current) =>
      current === null
        ? 0
        : (current + 1) % filteredItems.length
    );
  };

  const previousImage = () => {
    setSelectedIndex((current) =>
      current === null
        ? 0
        : (current - 1 + filteredItems.length) %
          filteredItems.length
    );
  };

  return (
    <section
      ref={sectionRef}
      id="aqua-gallery"
      className="relative overflow-hidden bg-[#111110] px-6 py-24 text-[#f2efe8] md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* HEADER */}

        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="gallery-eyebrow mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#c4a46a]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c4a46a]">
                Project Gallery
              </span>
            </div>

            <h2 className="gallery-title font-display text-5xl font-medium leading-[1.08] tracking-tight md:text-6xl lg:text-[76px]">
              A Closer Look
              <br />
              at <span className="text-[#c4a46a]">Aqua City.</span>
            </h2>
          </div>

          <p className="gallery-intro max-w-[540px] text-base leading-[1.9] text-white/65 lg:justify-self-end lg:text-lg">
            Explore Saakaar Aqua City through photographs of its
            residential towers, landscaped surroundings, architectural
            spaces and lifestyle facilities. Discover the completed
            development in Danapur, Patna.
          </p>
        </div>

        {/* FEATURED IMAGE */}

        <div className="gallery-feature group relative mb-16 h-[420px] overflow-hidden bg-[#262522] sm:h-[520px] lg:h-[660px]">
          <ProjectImage
            image="saakaar-aqua-city-aerial-sky-view-residential-complex"
            alt="Aerial photograph of Saakaar Aqua City residential complex in Danapur, Patna"
            className="h-full w-full object-cover object-center transition-transform duration-[1200ms] group-hover:scale-[1.035]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

          <div className="absolute left-7 top-7 flex items-center gap-3 md:left-12 md:top-12">
            <span className="h-px w-9 bg-[#d8bb83]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white">
              Featured Project View
            </span>
          </div>

          <div className="absolute bottom-8 left-7 right-7 md:bottom-12 md:left-12 md:right-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d8bb83]">
                  Danapur · Patna · Bihar
                </p>

                <h3 className="font-display text-4xl font-medium leading-tight text-white md:text-6xl">
                  The Development,
                  <br />
                  From Every Angle.
                </h3>
              </div>

              <button
                onClick={() => openImage(0)}
                className="inline-flex w-fit items-center gap-5 border border-white/70 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
              >
                View Photograph
                <span className="text-lg">↗</span>
              </button>
            </div>
          </div>
        </div>

        {/* GALLERY INTRO */}

        <div className="mb-9 flex flex-col justify-between gap-6 border-b border-white/15 pb-7 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c4a46a]">
              Explore the Details
            </p>

            <h3 className="font-display text-3xl font-medium md:text-4xl">
              Spaces and Surroundings
            </h3>
          </div>

          <p className="max-w-[370px] text-sm leading-7 text-white/55">
            Browse the architecture, open spaces and facilities
            across the residential development.
          </p>
        </div>

        {/* CATEGORY FILTERS */}

        <div className="mb-12 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={`border px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-300 ${
                activeCategory === category
                  ? "border-[#c4a46a] bg-[#c4a46a] text-[#111110]"
                  : "border-white/20 text-white/65 hover:border-[#c4a46a] hover:text-[#e0c895]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* IMAGE GRID */}

        <div className="gallery-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <button
              key={item.image}
              onClick={() => openImage(index)}
              className={`gallery-card group relative block overflow-hidden bg-[#262522] text-left ${
                index % 5 === 0
                  ? "sm:row-span-2"
                  : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  index % 5 === 0
                    ? "h-[430px] sm:h-full sm:min-h-[560px]"
                    : "h-[320px]"
                }`}
              >
                <ProjectImage
                  image={item.image}
                  alt={`${item.title} at Saakaar Aqua City, Danapur, Patna`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute left-5 top-5">
                  <span className="border border-white/35 bg-black/20 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h4 className="font-display text-2xl font-medium text-white md:text-3xl">
                        {item.title}
                      </h4>

                      <p className="mt-2 max-w-[270px] text-xs leading-6 text-white/70">
                        {item.description}
                      </p>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 text-xl text-white transition-all duration-300 group-hover:border-[#c4a46a] group-hover:bg-[#c4a46a] group-hover:text-[#111110]">
                      ↗
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* FOOTER LINE */}

        <div className="mt-20 flex flex-col justify-between gap-5 border-t border-white/15 pt-8 md:flex-row md:items-center">
          <p className="font-display text-2xl text-white/80 md:text-3xl">
            More than a development.
            <span className="text-[#c4a46a]"> A community.</span>
          </p>

          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
            Saakaar Aqua City · Danapur, Patna
          </p>
        </div>

      </div>

      {/* FULL-SCREEN LIGHTBOX */}

      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090908]/95 p-4 backdrop-blur-md md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.title} photograph`}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex h-full w-full max-w-[1250px] flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#c4a46a]">
                  Saakaar Aqua City
                </p>

                <h3 className="mt-1 font-display text-2xl text-white md:text-3xl">
                  {selectedItem.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery"
                className="flex h-11 w-11 items-center justify-center border border-white/30 text-2xl text-white transition hover:border-[#c4a46a] hover:text-[#c4a46a]"
              >
                ×
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden bg-[#1b1b19]">
              <ProjectImage
                image={selectedItem.image}
                alt={`${selectedItem.title} at Saakaar Aqua City`}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-5 pt-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-white/75">
                  {selectedItem.description}
                </p>

                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  {(selectedIndex ?? 0) + 1} / {filteredItems.length}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={previousImage}
                  aria-label="Previous photograph"
                  className="flex h-12 w-12 items-center justify-center border border-white/30 text-xl text-white transition hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
                >
                  ←
                </button>

                <button
                  onClick={nextImage}
                  aria-label="Next photograph"
                  className="flex h-12 w-12 items-center justify-center border border-white/30 text-xl text-white transition hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
