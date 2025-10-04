// src/components/Document.jsx
import React from "react";
import { HiCheckCircle } from "react-icons/hi2";
import DocImg from "../assets/Document.png";

const items = [
  "Application Form and KYCs",
  "Latest Company Deck",
  "Three-year Portfolio Details and Audited Financial Statements",
  "Rating Rationale (if rated)",
];

const Document = () => {
  const styles = `
  @keyframes floatY { 0%,100%{ transform: translateY(0) } 50%{ transform: translateY(-8px) } }
  @keyframes bobX { 0%{ transform: translateX(0) } 50%{ transform: translateX(6px) } 100%{ transform: translateX(0) } }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 10px 30px -10px rgba(47,45,114,0.25), 0 0 0 0 rgba(247,187,4,0.00) }
    50% { box-shadow: 0 16px 40px -12px rgba(47,45,114,0.35), 0 0 0 6px rgba(247,187,4,0.10) }
  }
  .animate-floatY { animation: floatY 4s ease-in-out infinite }
  .animate-bobX { animation: bobX 5.2s ease-in-out infinite }
  .animate-pulseGlow { animation: pulseGlow 3.2s ease-in-out infinite }

  /* Decorative glow safely clipped inside the rounded card */
  .ring-glow::before{
    content:""; position:absolute; inset:2px; border-radius:1rem;
    background: conic-gradient(at 25% 25%, #2F2D72 0 18%, #F7BB04 18% 34%, transparent 34% 100%);
    filter: blur(18px); opacity:.10; transition: opacity .4s ease;
  }
  .card:hover .ring-glow::before{ opacity:.2 }
  `;

  return (
    <section className="w-full">
      <style>{styles}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left: Illustration */}
          <div className="relative">
            <div
              className="absolute -inset-6 blur-3xl opacity-20 rounded-[32px]"
              style={{
                background:
                  "radial-gradient(600px 220px at 20% 30%, #2F2D72 10%, transparent 60%), radial-gradient(400px 180px at 80% 70%, #F7BB04 10%, transparent 60%)",
              }}
            />
            <div className="relative">
              <img
                src={DocImg}
                alt="Documents"
                className="w-full max-w-xl mx-auto animate-floatY drop-shadow-md"
              />
            </div>
          </div>

          {/* Right: Content */}
          <div className="relative">
            <div className="mb-6">
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight"
                style={{ color: "#2F2D72" }}
              >
                Basic Documents Required
              </h2>
              <div
                className="mt-3 h-1 w-28 rounded-full"
                style={{ backgroundColor: "#F7BB04" }}
              />
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {items.map((text) => (
                <div
                  key={text}
                  className="card relative rounded-2xl border border-slate-200 bg-white transition-transform duration-300 overflow-hidden"
                  style={{ boxShadow: "0 10px 30px -10px rgba(47,45,114,0.25)" }}
                >
                  <div className="ring-glow absolute inset-0 pointer-events-none" />
                  {/* Move pulse to inner wrapper to avoid any banding */}
                  <div className="p-5 hover:-rotate-1 hover:translate-y-0.5">
                    <div className="animate-pulseGlow rounded-xl">
                      <div className="flex items-start gap-3">
                        <span className="animate-bobX">
                          <HiCheckCircle className="h-6 w-6 mt-0.5" color="#22C55E" />
                        </span>
                        <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                          {text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Corner badge (unchanged) */}
            <span
              className="hidden lg:inline-block absolute -right-6 -top-6 rotate-6 text-xs text-white/95 px-3 py-1 rounded-md shadow-md"
              style={{ backgroundColor: "#2F2D72" }}
            >
              NBFC Docs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Document;
