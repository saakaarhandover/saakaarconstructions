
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

const AUTO_DELAY = 3000;

export default function AreaOfInterest() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const selectSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => (current + 1) % interests.length);
  }, []);

  const previousSlide = useCallback(() => {
    setActiveIndex(
      (current) => (current - 1 + interests.length) % interests.length
    );
  }, []);

  // Reveal section when it enters the viewport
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
      {
        threshold: 0.12,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Automatically rotate categories every 3 seconds
  useEffect(() => {
    if (!isVisible || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % interests.length);
    }, AUTO_DELAY);

    return () => window.clearInterval(timer);
  }, [isVisible, isPaused]);

  const active = interests[activeIndex];
  const ActiveIcon = active.icon;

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
        <div className="aoi-top">
          <span className="aoi-eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <span className="aoi-top-right">
            EXPLORE YOUR INTEREST
          </span>
        </div>

        <div className="aoi-layout">

          {/* Intro */}
          <div className="aoi-intro">
            <h2>
              Where Do You
              <br />
              See Yourself?
            </h2>

            <p>
              Whether you are looking for a home, exploring
              an opportunity or seeking a partnership, there
              is a place for you in our journey.
            </p>

            <div className="aoi-navigation">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous category"
              >
                <ArrowLeft size={17} />
              </button>

              <span>
                {active.number} <i>/</i> 06
              </span>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next category"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          {/* Active category information */}
          <div className="aoi-display">
            <div className="aoi-display-top">
              <span>YOUR JOURNEY WITH SAAKAAR</span>
              <span>{active.number} / 06</span>
            </div>

            <div
              className="aoi-display-content"
              key={active.number}
              aria-live="polite"
            >
              <div className="aoi-icon">
                <ActiveIcon size={25} strokeWidth={1.25} />
              </div>

              <span className="aoi-small-label">
                A PLACE FOR YOU
              </span>

              <h3>{active.title}</h3>

              <p>{active.description}</p>

              <Link href={active.link} className="aoi-action">
                {active.action}
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="aoi-display-bottom">
              <span>BUILDING WITH PURPOSE</span>
              <span>SAAKAAR CONSTRUCTIONS</span>
            </div>

            <div className="aoi-timer">
              <span
                key={active.number}
                className="aoi-timer-progress"
                style={{ animationDuration: `${AUTO_DELAY}ms` }}
              />
            </div>
          </div>
        </div>

        {/* All category buttons */}
        <div className="aoi-category-section">
          <div className="aoi-category-heading">
            <span>CHOOSE YOUR INTEREST</span>
            <span>06 CATEGORIES</span>
          </div>

          <div className="aoi-category-buttons">
            {interests.map((item, index) => {
              const Icon = item.icon;
              const selected = activeIndex === index;

              return (
                <button
                  key={item.number}
                  type="button"
                  className={`aoi-category-button ${
                    selected ? "active" : ""
                  }`}
                  onClick={() => selectSlide(index)}
                  aria-pressed={selected}
                >
                  <Icon size={15} strokeWidth={1.5} />
                  <span>{item.title}</span>
                  {selected && (
                    <ArrowUpRight size={14} className="aoi-button-arrow" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="aoi-footer">
          <p>
            Good relationships build great possibilities.
            <span>LET US BUILD SOMETHING MEANINGFUL TOGETHER.</span>
          </p>
        </div>

      </div>

      <style jsx>{`
        .aoi-section {
          width: 100%;
          background: #fff;
          color: #202020;
          padding: 48px 25px 35px;
          font-family: inherit;
          overflow: hidden;

          opacity: 0;
          transform: translateY(35px);
          transition:
            opacity 1s ease,
            transform 1s cubic-bezier(.2,.7,.2,1);
        }

        .aoi-section.aoi-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .aoi-container {
          width: 100%;
          max-width: 1030px;
          margin: 0 auto;
        }

        .aoi-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .aoi-eyebrow,
        .aoi-top-right {
          font-size: 8px;
          letter-spacing: .17em;
          color: #999;
        }

        .aoi-layout {
          display: grid;
          grid-template-columns: 1fr .85fr;
          align-items: center;
          gap: 75px;
        }

        .aoi-intro h2 {
          margin: 0;
          font-size: clamp(42px, 5vw, 62px);
          font-weight: 400;
          line-height: .98;
          letter-spacing: -.065em;
          color: #202020;
        }

        .aoi-intro > p {
          max-width: 370px;
          margin: 18px 0 25px;
          color: #777;
          font-size: 11px;
          line-height: 1.85;
        }

        .aoi-navigation {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .aoi-navigation button {
          width: 34px;
          height: 34px;
          border: 1px solid #dedede;
          background: transparent;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #333;
          cursor: pointer;
          transition: background .25s ease, color .25s ease;
        }

        .aoi-navigation button:hover {
          background: #202020;
          color: #fff;
        }

        .aoi-navigation span {
          color: #333;
          font-size: 9px;
          letter-spacing: .1em;
        }

        .aoi-navigation i {
          color: #aaa;
          font-style: normal;
          padding: 0 3px;
        }

        /* Information panel */

        .aoi-display {
          min-height: 290px;
          position: relative;
          display: flex;
          flex-direction: column;
          padding: 23px 27px 19px;
          background: #f5f5f3;
        }

        .aoi-display-top,
        .aoi-display-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          color: #999;
          font-size: 7px;
          letter-spacing: .13em;
        }

        .aoi-display-content {
          margin: 25px 0 22px;
          animation: aoiEnter .45s ease both;
        }

        @keyframes aoiEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .aoi-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          margin-bottom: 20px;
          border: 1px solid #d8d8d5;
          border-radius: 50%;
          color: #333;
        }

        .aoi-small-label {
          display: block;
          margin-bottom: 9px;
          color: #999;
          font-size: 7px;
          letter-spacing: .15em;
        }

        .aoi-display h3 {
          margin: 0;
          color: #202020;
          font-size: clamp(26px, 3vw, 34px);
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -.05em;
        }

        .aoi-display-content p {
          max-width: 370px;
          margin: 12px 0 16px;
          color: #777;
          font-size: 10px;
          line-height: 1.8;
        }

        .aoi-action {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #202020;
          font-size: 8px;
          letter-spacing: .07em;
          text-decoration: none;
          border-bottom: 1px solid #333;
          padding-bottom: 5px;
          transition: gap .25s ease;
        }

        .aoi-action:hover {
          gap: 17px;
        }

        .aoi-display-bottom {
          margin-top: auto;
        }

        /* Auto-rotation progress */

        .aoi-timer {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: #e7e7e5;
          overflow: hidden;
        }

        .aoi-timer-progress {
          display: block;
          height: 100%;
          width: 100%;
          background: #333;
          transform-origin: left;
          animation: aoiTimer linear forwards;
        }

        @keyframes aoiTimer {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        /* Category selector buttons */

        .aoi-category-section {
          margin-top: 26px;
        }

        .aoi-category-heading {
          display: flex;
          justify-content: space-between;
          padding-bottom: 10px;
          border-bottom: 1px solid #dedede;
          color: #999;
          font-size: 7px;
          letter-spacing: .15em;
        }

        .aoi-category-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding-top: 13px;
        }

        .aoi-category-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 35px;
          padding: 8px 12px;
          border: 1px solid #e4e4e4;
          border-radius: 2px;
          background: #fff;
          color: #777;
          font-family: inherit;
          font-size: 9px;
          cursor: pointer;
          transition:
            color .25s ease,
            border-color .25s ease,
            background .25s ease;
        }

        .aoi-category-button:hover,
        .aoi-category-button.active {
          background: #202020;
          border-color: #202020;
          color: #fff;
        }

        .aoi-button-arrow {
          margin-left: 2px;
        }

        /* Footer */

        .aoi-footer {
          margin-top: 23px;
          padding-top: 13px;
          border-top: 1px solid #e5e5e5;
        }

        .aoi-footer p {
          margin: 0;
          font-size: 11px;
          line-height: 1.7;
          color: #292929;
        }

        .aoi-footer p span {
          display: block;
          font-size: 8px;
          letter-spacing: .06em;
        }

        /* Responsive */

        @media (max-width: 700px) {
          .aoi-section {
            padding: 42px 21px 30px;
          }

          .aoi-layout {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .aoi-intro h2 {
            font-size: 48px;
          }

          .aoi-intro > p {
            margin: 14px 0 18px;
          }

          .aoi-display {
            min-height: 280px;
          }

          .aoi-category-buttons {
            gap: 7px;
          }
        }

        @media (max-width: 400px) {
          .aoi-intro h2 {
            font-size: 42px;
          }

          .aoi-display {
            padding: 20px;
          }

          .aoi-display h3 {
            font-size: 27px;
          }

          .aoi-category-button {
            font-size: 8px;
            padding: 8px 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aoi-section {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .aoi-display-content,
          .aoi-timer-progress {
            animation: none;
          }

          .aoi-action,
          .aoi-navigation button,
          .aoi-category-button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
