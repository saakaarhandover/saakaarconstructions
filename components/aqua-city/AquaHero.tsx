
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX, Pause, Play, ChevronDown } from "lucide-react";

export default function AquaHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".aqua-hero-content",
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          stagger: 0.18,
          delay: 0.3,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".aqua-scroll",
        { opacity: 0, y: -8 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 1.5,
          ease: "power2.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !muted;
    setMuted(!muted);
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setPlaying(false));
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="aqua-top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#111110] text-white"
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/aqua-city-hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        poster="/images/projects/aqua-city.webp"
      />

      {/* Cinematic gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/85 via-[#090909]/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/70 via-transparent to-[#090909]/20" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-24 pt-36 md:px-12 lg:px-20">

        <div className="max-w-[900px]">

          <div className="aqua-hero-content mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-[#c4a46a]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#e0c895] md:text-xs">
              A Landmark by Saakaar Constructions
            </span>
          </div>

          <h1 className="aqua-hero-content font-display text-5xl font-medium leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl md:text-7xl lg:text-[100px]">
            SAAKAAR
            <br />
            <span className="text-[#e0c895]">AQUA CITY.</span>
          </h1>

          <p className="aqua-hero-content mt-7 max-w-[590px] font-sans text-lg font-light leading-relaxed text-white/85 md:text-xl lg:text-2xl">
            A Vision. A Community. A Landmark.
          </p>

          <div className="aqua-hero-content mt-8 flex flex-wrap items-center gap-4 text-[10px] font-medium uppercase tracking-[0.22em] text-white/70 md:text-xs">
            <span>Danapur</span>
            <span className="h-1 w-1 rounded-full bg-[#c4a46a]" />
            <span>Patna, Bihar</span>
          </div>

          <div className="aqua-hero-content mt-12">
            <a
              href="#aqua-overview"
              className="group inline-flex items-center gap-5 border border-white/50 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
            >
              Explore Aqua City
              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>

        </div>
      </div>

      {/* Video controls */}
      <div className="absolute bottom-8 right-6 z-20 flex items-center gap-2 md:bottom-10 md:right-12 lg:right-20">

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause video" : "Play video"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-md transition hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Turn sound on" : "Mute video"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-md transition hover:border-[#c4a46a] hover:bg-[#c4a46a] hover:text-[#111110]"
        >
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      </div>

      {/* Scroll indicator */}
      <a
        href="#aqua-overview"
        className="aqua-scroll absolute bottom-9 left-6 z-20 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/70 md:left-12 lg:left-20"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/40 p-1.5">
          <span className="h-2 w-1 rounded-full bg-[#c4a46a] animate-bounce" />
        </span>
        Scroll to discover
      </a>

    </section>
  );
}
