
"use client";

import { useEffect, useState } from "react";
import "./PhilosophySection.css";

const philosophies = [
  {
    number: "01",
    title: "Thoughtful Design",
    display: "DESIGNED\nFOR LIFE.",
    description:
      "Every space we create begins with a thoughtful approach to design, functionality and comfort. We believe a well-designed home should make everyday living better.",
    keyword: "DESIGN",
    theme: "design",
  },
  {
    number: "02",
    title: "Green Living",
    display: "ROOM TO\nBREATHE.",
    description:
      "We believe nature should be an essential part of everyday living. Our approach embraces open spaces, greenery and environments that bring people closer to nature.",
    keyword: "NATURE",
    theme: "nature",
  },
  {
    number: "03",
    title: "Community First",
    display: "MORE THAN\nFOUR WALLS.",
    description:
      "A home is where relationships grow and memories are made. We create spaces that encourage connection, belonging and a meaningful community life.",
    keyword: "COMMUNITY",
    theme: "community",
  },
  {
    number: "04",
    title: "Built on Trust",
    display: "PROMISES\nBUILT TO LAST.",
    description:
      "Trust is the foundation of everything we do. From planning to execution, we believe in responsible development, transparency and lasting value.",
    keyword: "TRUST",
    theme: "trust",
  },
];

export default function PhilosophySection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((current) => (current + 1) % philosophies.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const item = philosophies[active];

  return (
    <section className="saakaar-philosophy">
      <div className="philosophy-inner">

        <div className="philosophy-heading">
          <span className="philosophy-eyebrow">
            THE WAY WE THINK
          </span>
          <h2>Our Philosophy</h2>
          <span className="philosophy-heading-line" />
        </div>

        <div className="philosophy-content">

          <div className={`philosophy-visual ${item.theme}`} key={item.theme}>
            <div className="philosophy-watermark">
              SAAKAAR
            </div>

            <div className="philosophy-number">
              {item.number}
              <span> / 04</span>
            </div>

            <div className="philosophy-main-title">
              {item.display.split("\n").map((line, index) => (
                <span key={index}>{line}</span>
              ))}
            </div>

            <div className="philosophy-keyword">
              {item.keyword}
            </div>

            <div className="philosophy-description" key={active}>
              {item.description}
            </div>

            <div className="philosophy-decor">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="philosophy-navigation">
            <div className="philosophy-nav-label">
              WHAT GUIDES US
            </div>

            {philosophies.map((philosophy, index) => (
              <button
                key={philosophy.number}
                type="button"
                className={`philosophy-nav-item ${
                  active === index ? "active" : ""
                }`}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                <span className="nav-number">
                  {philosophy.number}
                </span>

                <span className="nav-title">
                  {philosophy.title}
                </span>

                <span className="nav-indicator">
                  <span
                    className="nav-progress"
                    key={`${active}-${index}`}
                  />
                </span>
              </button>
            ))}

            <div className="philosophy-nav-footer">
              Thoughtfully planned. Responsibly built.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
