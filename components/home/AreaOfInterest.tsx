
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  House,
  TrendingUp,
  MapPin,
  Building2,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

const interests = [
  {
    number: "01",
    title: "Home Buyers",
    icon: House,
    description:
      "Looking for a place to call home? Explore thoughtfully planned developments where quality construction, comfortable living and meaningful spaces come together.",
    action: "EXPLORE OUR PROJECTS",
    link: "/projects",
  },
  {
    number: "02",
    title: "Investors",
    icon: TrendingUp,
    description:
      "Explore real estate opportunities built around thoughtful planning, long-term value and a clear vision for sustainable development.",
    action: "DISCUSS AN OPPORTUNITY",
    link: "/contact?interest=investors",
  },
  {
    number: "03",
    title: "Landowners",
    icon: MapPin,
    description:
      "Have land with potential? Connect with us to explore development possibilities and create something meaningful through the right partnership.",
    action: "EXPLORE A PARTNERSHIP",
    link: "/contact?interest=landowners",
  },
  {
    number: "04",
    title: "Business & Commercial Partners",
    icon: Building2,
    description:
      "We welcome meaningful business relationships with organisations and professionals who share our commitment to quality, collaboration and progress.",
    action: "CONNECT WITH US",
    link: "/contact?interest=business-partners",
  },
  {
    number: "05",
    title: "Channel Partners",
    icon: Users,
    description:
      "Be part of our growing network. Work with us to connect people with the right opportunities through a relationship built on trust and transparency.",
    action: "BECOME A PARTNER",
    link: "/contact?interest=channel-partners",
  },
  {
    number: "06",
    title: "Job Seekers",
    icon: BriefcaseBusiness,
    description:
      "Looking for a place to grow your career? Discover opportunities to work with a team focused on building better spaces and creating lasting value.",
    action: "EXPLORE CAREERS",
    link: "/careers",
  },
];

const AUTO_DELAY = 5000;

export default function AreaOfInterest() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const active = interests[activeIndex];
  const ActiveIcon = active.icon;

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => (current + 1) % interests.length);
  }, []);

  const previousSlide = useCallback(() => {
    setActiveIndex(
      (current) => (current - 1 + interests.length) % interests.length
    );
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused) return;

    const timer = window.setInterval(nextSlide, AUTO_DELAY);

    return () => window.clearInterval(timer);
  }, [isVisible, isPaused, nextSlide]);

  return (
    <section
      ref={sectionRef}
      className={`aoi-section ${isVisible ? "aoi-visible" : ""}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="aoi-container">

        {/* Section heading */}
        <div className="aoi-heading">
          <div>
            <div className="aoi-eyebrow">
              <span />
              YOUR NEXT CHAPTER STARTS HERE
            </div>

            <h2>
              Where Do You
              <br />
              See <em>Yourself?</em>
            </h2>
          </div>

          <div className="aoi-heading-side">
            <span className="aoi-side-number">06</span>

            <p className="aoi-side-title">
              Different aspirations.
              <br />
              One journey forward.
            </p>

            <p className="aoi-heading-description">
              Whether you are looking for a home, exploring an opportunity
              or seeking a partnership, there is a place for you in our journey.
            </p>
          </div>
        </div>

        {/* Main experience */}
        <div className="aoi-main">

          {/* Blue active category panel */}
          <div className="aoi-panel" key={active.number}>
            <div className="aoi-panel-top">
              <span>YOUR JOURNEY WITH SAAKAAR</span>
              <span>{active.number} / 06</span>
            </div>

            <div className="aoi-panel-content">
              <div className="aoi-icon">
                <ActiveIcon size={27} strokeWidth={1.5} />
              </div>

              <div className="aoi-panel-copy">
                <span className="aoi-kicker">A PLACE FOR YOU</span>

                <h3>{active.title}</h3>

                <p>{active.description}</p>

                <Link href={active.link} className="aoi-action">
                  {active.action}
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>

            <div className="aoi-panel-bottom">
              <span>BUILDING WITH PURPOSE</span>
              <span>SAAKAAR CONSTRUCTIONS</span>
            </div>

            <div className="aoi-progress">
              <span
                key={active.number}
                style={{ animationDuration: `${AUTO_DELAY}ms` }}
              />
            </div>
          </div>

          {/* Panel navigation */}
          <div className="aoi-controls">
            <div className="aoi-control-copy">
              <span>EXPLORE YOUR INTEREST</span>
              <p>Find the right place to begin.</p>
            </div>

            <div className="aoi-arrows">
              <span className="aoi-counter">
                {active.number} <i>/</i> 06
              </span>

              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous category"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next category"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Six category selectors */}
        <div className="aoi-categories">
          <div className="aoi-category-heading">
            <span>CHOOSE YOUR INTEREST</span>
            <span>06 CATEGORIES</span>
          </div>

          <div className="aoi-category-grid">
            {interests.map((item, index) => {
              const Icon = item.icon;
              const selected = activeIndex === index;

              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`aoi-category ${
                    selected ? "is-active" : ""
                  }`}
                  aria-pressed={selected}
                >
                  <span className="aoi-category-icon">
                    <Icon size={19} strokeWidth={1.5} />
                  </span>

                  <span className="aoi-category-text">
                    <small>{item.number}</small>
                    <strong>{item.title}</strong>
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="aoi-category-arrow"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Closing statement */}
        <div className="aoi-footer">
          <p>Good relationships build great possibilities.</p>
          <span>LET US BUILD SOMETHING MEANINGFUL TOGETHER.</span>
        </div>
      </div>

      <style jsx>{`
        .aoi-section {
          width: 100%;
          overflow: hidden;
          background: #f8f8f5;
          color: #20211f;
          padding: 46px 5.5% 35px;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .aoi-section.aoi-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .aoi-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* Heading */

        .aoi-heading {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: end;
          gap: 45px;
          margin-bottom: 30px;
        }

        .aoi-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          color: #9c8351;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
        }

        .aoi-eyebrow span {
          width: 34px;
          height: 1px;
          background: #b59a65;
        }

        .aoi-heading h2 {
          margin: 0;
          font-family: var(--font-playfair), Georgia, serif;
          font-size: clamp(46px, 4.5vw, 62px);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.045em;
        }

        .aoi-heading h2 em {
          color: #ad925c;
          font-style: normal;
        }

        .aoi-heading-side {
          max-width: 400px;
          justify-self: end;
          padding-bottom: 5px;
        }

        .aoi-side-number {
          display: block;
          margin-bottom: 8px;
          color: #b39a67;
          font-family: var(--font-playfair), Georgia, serif;
          font-size: 36px;
        }

        .aoi-side-title {
          margin: 0;
          color: #282a2d;
          font-size: 17px;
          line-height: 1.6;
        }

        .aoi-heading-side .aoi-heading-description {
          margin-top: 12px;
          color: #777872;
          font-size: 13px;
          line-height: 1.8;
        }

        /* Main panel layout */

        .aoi-main {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 225px;
          gap: 18px;
          align-items: stretch;
        }

        .aoi-panel {
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 275px;
          padding: 24px 29px 19px;
          overflow: hidden;
          color: #fff;
          background:
            radial-gradient(
              circle at 85% 15%,
              rgba(75, 119, 155, 0.32),
              transparent 42%
            ),
            linear-gradient(115deg, #092f52 0%, #104b76 100%);
          animation: panelEnter 0.4s ease both;
        }

        @keyframes panelEnter {
          from {
            opacity: 0.65;
            transform: translateY(7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .aoi-panel-top,
        .aoi-panel-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          color: rgba(255, 255, 255, 0.72);
          font-size: 10px;
          letter-spacing: 0.13em;
        }

        .aoi-panel-content {
          display: flex;
          align-items: flex-start;
          gap: 23px;
          flex: 1;
          padding: 25px 0 22px;
        }

        .aoi-icon {
          display: flex;
          flex: 0 0 52px;
          align-items: center;
          justify-content: center;
          width: 52px;
          height: 52px;
          border: 1px solid rgba(226, 197, 143, 0.6);
          border-radius: 50%;
          color: #e4c38a;
        }

        .aoi-panel-copy {
          min-width: 0;
          max-width: 650px;
        }

        .aoi-kicker {
          display: block;
          margin-bottom: 7px;
          color: #e4c38a;
          font-size: 10px;
          letter-spacing: 0.17em;
        }

        .aoi-panel h3 {
          margin: 0;
          color: #fff;
          font-family: var(--font-playfair), Georgia, serif;
          font-size: clamp(34px, 3.2vw, 43px);
          font-weight: 400;
          line-height: 1.2;
          letter-spacing: -0.025em;
        }

        .aoi-panel-copy p {
          max-width: 650px;
          margin: 11px 0 16px;
          color: rgba(255, 255, 255, 0.84);
          font-size: 14px;
          line-height: 1.75;
        }

        .aoi-action {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding-bottom: 6px;
          border-bottom: 1px solid rgba(226, 197, 143, 0.7);
          color: #e4c38a;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-decoration: none;
          transition: gap 0.25s ease;
        }

        .aoi-action:hover {
          gap: 16px;
        }

        .aoi-panel-bottom {
          padding-top: 13px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }

        .aoi-progress {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          height: 2px;
          background: rgba(255, 255, 255, 0.15);
        }

        .aoi-progress span {
          display: block;
          width: 100%;
          height: 100%;
          background: #e4c38a;
          transform: scaleX(0);
          transform-origin: left;
          animation: progress linear forwards;
        }

        @keyframes progress {
          to {
            transform: scaleX(1);
          }
        }

        /* Right navigation panel */

        .aoi-controls {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 23px 19px;
          border: 1px solid #e4e1d9;
          background: #fff;
        }

        .aoi-control-copy > span {
          color: #9d8554;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.14em;
        }

        .aoi-control-copy p {
          margin: 12px 0 0;
          color: #333630;
          font-family: var(--font-playfair), Georgia, serif;
          font-size: 24px;
          line-height: 1.4;
        }

        .aoi-arrows {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .aoi-counter {
          flex: 1;
          color: #565a5d;
          font-size: 12px;
          letter-spacing: 0.1em;
        }

        .aoi-counter i {
          color: #aaa;
          font-style: normal;
          padding: 0 3px;
        }

        .aoi-arrows button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 37px;
          height: 37px;
          border: 1px solid #deded8;
          border-radius: 50%;
          background: #fff;
          color: #263e54;
          cursor: pointer;
          transition: 0.25s ease;
        }

        .aoi-arrows button:hover {
          border-color: #0d4169;
          background: #0d4169;
          color: #fff;
        }

        /* Category navigation */

        .aoi-categories {
          margin-top: 25px;
        }

        .aoi-category-heading {
          display: flex;
          justify-content: space-between;
          padding-bottom: 11px;
          border-bottom: 1px solid #e2dfd7;
          color: #85867f;
          font-size: 10px;
          letter-spacing: 0.14em;
        }

        .aoi-category-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 9px;
          padding-top: 12px;
        }

        .aoi-category {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
          min-height: 68px;
          padding: 10px;
          border: 1px solid #e5e2db;
          background: #fff;
          color: #555a5e;
          text-align: left;
          cursor: pointer;
          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            color 0.25s ease;
        }

        .aoi-category:hover {
          border-color: #a78e5d;
        }

        .aoi-category.is-active {
          border-color: #0d4169;
          background: #0d4169;
          color: #fff;
        }

        .aoi-category-icon {
          display: flex;
          flex: 0 0 32px;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border: 1px solid #e6e2d9;
          border-radius: 50%;
          color: #9c8351;
        }

        .aoi-category.is-active .aoi-category-icon {
          border-color: rgba(255, 255, 255, 0.4);
          color: #e4c38a;
        }

        .aoi-category-text {
          display: flex;
          min-width: 0;
          flex-direction: column;
          gap: 4px;
        }

        .aoi-category-text small {
          color: #a38d61;
          font-size: 9px;
          letter-spacing: 0.1em;
        }

        .aoi-category-text strong {
          color: inherit;
          font-size: 11px;
          font-weight: 500;
          line-height: 1.4;
        }

        .aoi-category-arrow {
          flex: 0 0 auto;
          margin-left: auto;
          opacity: 0;
          color: #e4c38a;
          transition: opacity 0.2s ease;
        }

        .aoi-category.is-active .aoi-category-arrow,
        .aoi-category:hover .aoi-category-arrow {
          opacity: 1;
        }

        /* Closing statement */

        .aoi-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-top: 22px;
          padding-top: 15px;
          border-top: 1px solid #e2dfd7;
        }

        .aoi-footer p {
          margin: 0;
          color: #363832;
          font-family: var(--font-playfair), Georgia, serif;
          font-size: 19px;
        }

        .aoi-footer span {
          color: #9a855c;
          font-size: 9px;
          letter-spacing: 0.12em;
        }

        /* Tablet */

        @media (max-width: 1100px) {
          .aoi-section {
            padding-right: 4%;
            padding-left: 4%;
          }

          .aoi-main {
            grid-template-columns: minmax(0, 1fr) 200px;
            gap: 13px;
          }

          .aoi-category-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        /* Mobile */

        @media (max-width: 700px) {
          .aoi-section {
            padding: 38px 20px 28px;
          }

          .aoi-heading {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 22px;
          }

          .aoi-heading h2 {
            font-size: 43px;
          }

          .aoi-heading-side {
            justify-self: start;
            max-width: 440px;
          }

          .aoi-side-number {
            display: none;
          }

          .aoi-side-title {
            font-size: 15px;
          }

          .aoi-heading-side .aoi-heading-description {
            font-size: 13px;
          }

          .aoi-main {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .aoi-panel {
            min-height: 280px;
            padding: 19px;
          }

          .aoi-panel-content {
            gap: 15px;
          }

          .aoi-panel h3 {
            font-size: 34px;
          }

          .aoi-panel-copy p {
            font-size: 13px;
          }

          .aoi-controls {
            flex-direction: row;
            align-items: center;
            gap: 12px;
            padding: 15px;
          }

          .aoi-control-copy p {
            font-size: 18px;
          }

          .aoi-category-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .aoi-category {
            min-height: 64px;
          }

          .aoi-footer {
            align-items: flex-start;
            flex-direction: column;
            gap: 8px;
          }
        }

        @media (max-width: 390px) {
          .aoi-category {
            gap: 6px;
            padding: 8px;
          }

          .aoi-category-text strong {
            font-size: 10px;
          }

          .aoi-category-arrow {
            display: none;
          }

          .aoi-panel-content {
            flex-direction: column;
            gap: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aoi-section {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .aoi-panel,
          .aoi-progress span {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
