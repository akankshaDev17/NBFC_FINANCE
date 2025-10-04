import React,{useState, useEffect} from "react";
import contentVideo from "../assets/content video 2.mp4";
import heroBanner from "../assets/hero banner 2.png";

function Content() {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);
  return (
    <div className={`w-full px-6 lg:px-16 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center
        transition-all duration-1000 ease-in-out
        ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
      
      {/* Left Side Content */}
      <div className="space-y-4">
        <h2 className="text-3xl lg:text-4xl font-bold">
          <span className="text-[#1d2b64]">NBFC</span>{" "}
          <span className="text-yellow-500">Finance</span>
        </h2>
        <h3 className="text-lg lg:text-xl font-semibold text-gray-800">
          Paul Merchants Finance Private Ltd. - Enabling Growth Through NBFC Lending
        </h3>
        <p className="text-gray-600 leading-relaxed text-justify">
          Non-Banking Financial Companies (NBFCs) play a vital role in strengthening
          India’s financial ecosystem by driving credit access to segments that are often
          overlooked by traditional banking channels. As NBFCs work towards expanding
          their reach and supporting diverse customer bases, access to reliable funding
          becomes a key enabler for sustained growth.
        </p>
        <p className="text-gray-600 leading-relaxed text-justify">
          Paul Merchants Finance Private Ltd. supports this mission by offering flexible
          and need-based lending solutions that empower NBFCs to scale their portfolios.
          With a strong emphasis on ethical lending practices, financial discipline, and
          strategic product structuring, the company facilitates onward lending that helps
          NBFCs serve a larger population.
        </p>
        <p className="text-gray-600 leading-relaxed text-justify">
          The company offers Term Loans to NBFCs, enabling them to strengthen their
          lending capacity and broaden customer access to financial services. In addition,
          Paul Merchants Finance Private Ltd. actively explores Strategic Alliances with
          peer institutions to foster mutual growth, operational synergy, and new market
          opportunities.
        </p>
        <p className="text-gray-600 leading-relaxed text-justify">
          Through its focused approach, governance standards, and commitment to supporting
          inclusive finance, Paul Merchants Finance Private Ltd. continues to contribute
          to India’s vision of economic empowerment—helping individuals and enterprises
          take confident steps toward fulfilling their financial aspirations.
        </p>
      </div>

      {/* Right Side Video */}
      <div>
        <video
          src={contentVideo}
          autoPlay
          muted
          loop
          className="h-[30vw]  w-full"
        />
      </div>
    </div>
  );
}

export default Content;
