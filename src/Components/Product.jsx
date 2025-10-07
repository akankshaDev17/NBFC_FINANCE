// src/components/Product.jsx
import { useEffect, useRef, useState } from "react";
import { GiTakeMyMoney } from "react-icons/gi";
import { IoDocumentTextSharp } from "react-icons/io5";

export default function Product() {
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
      { threshold: 0.2 } // 20% of section visible triggers animation
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`bg-white px-4 py-6 sm:py-8 transition-all duration-700 ${
        isVisible ? "fadeInUp" : "opacity-0"
      }`}
    >
      <div className="mx-auto max-w-5xl text-center">
        {/* Section Heading */}
        <h2
          className={`mb-6 text-4xl font-bold text-[#2F2D72] sm:text-4xl transition-all duration-700 ${
            isVisible ? "fadeInUp" : "opacity-0"
          }`}
        >
          Our Products for <span className="text-[#F7BB04]">NBFCs</span> 
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 mt-4 sm:mt-16 sm:grid-cols-2">
          {/* Card */}
          <div className="group rounded-2xl border-4 border-[#F7BB04] bg-[#FFFDEB] p-4 shadow-sm transition-all duration-500 hover:shadow-lg hover:bg-[#FFF7DA] hover:scale-105 sm:p-5">
            <div className="mx-auto -mt-10 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[#F7BB04] bg-[#FFF7DA] text-[#2F2D72] transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20">
              <GiTakeMyMoney className="h-14 w-14" />
            </div>

           
              <h3 className="text-base font-bold text-[#2F2D72] sm:text-lg">
                Term loans
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                Facilitating capital infusion to help NBFCs build new loan portfolios and 
                enhance their overall lending capabilities.
              </p>
            
          </div>

          {/* Card */}
          <div className="group rounded-2xl border-4 border-[#F7BB04] bg-[#FFFDEB] p-4 shadow-sm transition-all duration-500 hover:shadow-lg hover:bg-[#FFF7DA] hover:scale-105 sm:p-5">
            <div className="mx-auto -mt-10 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[#F7BB04] bg-[#FFF7DA] text-[#2F2D72] transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20">
              <IoDocumentTextSharp className="h-14 w-14" />
            </div>

           
              <h3 className="text-base font-bold text-[#2F2D72] sm:text-lg">
                Structure Offerings
              </h3>
              <p className="mt-2 text-sm text-gray-700">
                Customized funding solutions, including pool purchases, to boost liquidity and improve financial strength.
              </p>
            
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
