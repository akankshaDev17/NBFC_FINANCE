import React, { useEffect, useRef, useState } from "react";
import { HiArrowLongRight } from "react-icons/hi2";
import doc1 from "../assets/doc1.png";
import doc2 from "../assets/doc2.png";
import doc3 from "../assets/doc3.png";
import doc4 from "../assets/doc4.png";

const CONNECTOR_COLOR = "#2F2D72";

const items = [
  { src: doc1, alt: "Application Form and KYCs", lines: ["Application Form", "and KYCs"] },
  { src: doc2, alt: "Latest Company Deck", lines: ["Latest Company Deck"] },
  { src: doc3, alt: "Three-year Portfolio Details and Audited Financial Statements", lines: ["Three-year Portfolio Details", "and Audited Financial Statements"] },
  { src: doc4, alt: "Rating Rationale (if rated)", lines: ["Rating Rationale", "(if rated)"] },
];

export default function Document() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-6xl px-6 sm:px-8 md:px-10 py-8 md:py-12"
    >
      {/* Heading animates first */}
      <h2
        className={`text-center font-bold tracking-tight text-[22px] sm:text-3xl md:text-[36px] transition-all duration-700 ease-out
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        style={{ color: "#1b2559" }}
      >
        Basic Documents <span className="text-[#F7BB04]">Required</span>
      </h2>

      {/* Cards with staggered fade/slide */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {items.map((it, i) => {
          const delay = 150 + i * 160; // ms
          const connectorDelay = delay + 140;
          return (
            <div
              key={i}
              className={`flex flex-col items-center text-center transition-all duration-700 ease-out
              ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${delay}ms` }}
            >
              {/* Image anchor box */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-28 lg:h-28">
                <img
                  src={it.src}
                  alt={it.alt}
                  className="relative z-10 rounded-full w-full h-full object-contain"
                />

                {/* Connector: starts at image edge, arrow at end, animates slightly after the card */}
                {i < items.length - 1 && (
                  <span
                    className={`hidden lg:block absolute z-20 top-1/2 left-full -translate-y-1/2 w-48 xl:w-60 h-2 pointer-events-none transition-opacity duration-500`}
                    style={{ opacity: inView ? 1 : 0, transitionDelay: `${connectorDelay}ms` }}
                    aria-hidden="true"
                  >
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-2 w-[calc(100%-22px)]"
                      style={{
                        backgroundImage: `repeating-linear-gradient(90deg, ${CONNECTOR_COLOR} 0 10px, transparent 10px 22px)`,
                      }}
                    />
                    <HiArrowLongRight
                      className="absolute right-0 top-1/2 -translate-y-1/2"
                      size={22}
                      color={CONNECTOR_COLOR}
                    />
                  </span>
                )}
              </div>

              <div className="mt-3 sm:mt-3.5 leading-tight text-sm sm:text-base" style={{ color: "#2F2D72" }}>
                {it.lines.map((ln, idx) => (
                  <span
                    key={idx}
                    className={`block ${idx === 0 ? "font-semibold" : "font-medium"}`}
                  >
                    {ln}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
