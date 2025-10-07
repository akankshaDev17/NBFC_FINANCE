// components/Content.jsx
import { useEffect, useRef, useState } from "react";
import content2 from "../assets/content2.png";

export default function Content() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={` py-12 px-6 sm:px-12 transition-all duration-700 ${
        isVisible ? "fadeInUp" : "opacity-0"
      }`}
      style={{
        background: "linear-gradient(to right, #FFF7DA, #F7BB04)", // left lighter to right darker
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading + Subheading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2F2D72]">
            Why Borrow With Paul Merchants?
          </h2>
          <p className="text-lg sm:text-xl mt-3 text-[#2F2D72]">
            Paul Merchants Finance Private Ltd. - Enabling Growth Through NBFC Lending
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Text on Left */}
          <div>
            <p className="text-[#2F2D72] leading-relaxed text-base font-semibold text-justify">
              Non-Banking Financial Companies (NBFCs) play a vital role in strengthening India's
              financial ecosystem by driving credit access to segments that are often overlooked by
              traditional banking channels. As NBFCs work towards expanding their reach and supporting
              diverse customer bases, access to reliable funding becomes a key enabler for sustained
              growth. Paul Merchants Finance Private Ltd. supports this mission by offering flexible
              and need-based lending solutions that empower NBFCs to scale their portfolios. With a
              strong emphasis on ethical lending practices, financial discipline, and strategic product
              structuring, the company facilitates onward lending that helps NBFCs serve a larger
              population. The company offers Term Loans to NBFCs, enabling them to strengthen their
              lending capacity and broaden customer access to financial services. In addition, Paul
              Merchants Finance Private Ltd. actively explores Strategic Alliances with peer
              institutions to foster mutual growth, operational synergy, and new market opportunities.
              Through its focused approach, governance standards, and commitment to supporting inclusive
              finance, Paul Merchants Finance Private Ltd. continues to contribute to India's vision of
              economic empowerment — helping individuals and enterprises take confident steps toward
              fulfilling their financial aspirations.
            </p>
          </div>

          {/* Image on Right */}
          <div className="flex justify-center">
            <img
              src={content2}
              alt="Content Illustration"
              className="w-full max-w-lg h-[400px] object-contain border-4 border-[#2F2D72] rounded-lg shadow-lg filter brightness-110 contrast-125 transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      
      </div>

      {/* Custom animation styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fadeInUp {
          animation: fadeInUp 0.9s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
