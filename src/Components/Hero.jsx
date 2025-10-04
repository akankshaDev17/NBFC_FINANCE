import React from 'react';
import banner from "../assets/nbfc-banner.jpg";
import contentVideo from "../assets/hero video 4.mp4";

function Hero() {
  return (
    <div className="relative w-full">
      {/* Background Banner */}
      {/* <img src={banner} alt="NBFC Banner" className="w-full object-cover" /> */}

      {/* Centered Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-base sm:text-3xl md:text-5xl font-bold text-[#1d2b64] leading-snug">
          Empowering NBFCs, <br />
          Fueling India's{" "}
          <span className="text-yellow-500">Growth!</span>
        </h1>
        <p className=" text-gray-600 text-[10px] md:text-2xl">
          Your Strategic Partner in Expanding Credit Access.
        </p>
      </div>
      <video src={contentVideo} autoPlay muted loop className="w-full h-[15vw] object-cover " />
    </div>
  );
}

export default Hero;
