// src/components/Product.jsx
import React from "react";
import TermLoanImg from "../assets/Term_Loan.png";
import StructureImg from "../assets/Structure.png";

const products = [
  {
    title: "Term Loans",
    desc:
      "Facilitating capital infusion to help NBFCs build new loan portfolios and enhance their overall lending capabilities.",
    img: TermLoanImg,
    alt: "Term Loans",
  },
  {
    title: "Structured Offerings",
    desc:
      "Customized funding solutions, including pool purchases, to boost liquidity and improve financial strength.",
    img: StructureImg,
    alt: "Structured Offerings",
  },
];

const Product = () => {
  const styles = `
  @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
  
  .animate-floatY { animation: floatY 3.2s ease-in-out infinite }
 
  .card-ring::before{
    content:""; position:absolute; inset:-2px; border-radius:1.1rem;
    background: conic-gradient(from 140deg at 30% 20%, #2F2D72 0 20%, #F7BB04 20% 34%, transparent 34% 100%);
    filter: blur(18px); opacity:.12; transition: opacity .4s ease;
  }
  .card:hover .card-ring::before{ opacity:.2 }
  `;
  return (
    <section
      className="w-full"
      style={{ background: "linear-gradient(to bottom, #ffffff, rgba(241,245,249,0.6))" }}
    >
      <style>{styles}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight" style={{ color: "#2F2D72" }}>
            Our Products for NBFCs
          </h2>
          <div className="mt-3 h-1 w-24 mx-auto rounded-full" style={{ backgroundColor: "#F7BB04" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {products.map((p) => (
            <article
              key={p.title}
              className="card relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_-10px_rgba(47,45,114,0.25)] hover:shadow-[0_16px_40px_-12px_rgba(47,45,114,0.35)] transition-shadow duration-300"
            >
              <div className="card-ring absolute inset-0 pointer-events-none" />

              {/* Tighter header and badge overlap */}
              <div className="relative">
                {/* Reduced header height to minimize empty gap */}
                <div className="h-16 sm:h-18 w-full bg-slate-50 border-b border-slate-200 rounded-t-2xl" />
                {/* Pull badge up more so it sits right on the border */}
                <div className="absolute left-1/2 -bottom-6 -translate-x-1/2">
                  <div
                    className="h-18 w-18 sm:h-20 sm:w-20 rounded-full border-4 shadow-[0_6px_18px_rgba(0,0,0,0.12)] flex items-center justify-center animate-floatY"
                    style={{ borderColor: "#ffffff", backgroundColor: "#ffffff" }}
                  >
                    <div
                      className="h-[78%] w-[78%] rounded-full grid place-items-center"
                      style={{ backgroundColor: "#F7BB04" }}
                    >
                      <img
                        src={p.img}
                        alt={p.alt}
                        className="h-9 w-9 sm:h-10 sm:w-10 object-contain"
                        style={{ filter: "drop-shadow(0 1px 0 rgba(0,0,0,0.05))" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="pt-10 pb-6 px-6 sm:px-8">
                {/* Reduced top padding so content hugs the badge more closely */}
                <h3 className="text-center text-lg sm:text-xl font-semibold mb-2" style={{ color: "#2F2D72" }}>
                  {p.title}
                </h3>
                <p className="text-center text-slate-700 text-sm sm:text-base leading-relaxed max-w-prose mx-auto">
                  {p.desc}
                </p>

                {/* Removed the underline animation block below */}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;
