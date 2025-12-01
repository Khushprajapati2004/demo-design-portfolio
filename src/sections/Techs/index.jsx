import React from "react";
import Icon1 from "../../assets/svg/Rectangle 1.svg";
import Icon2 from "../../assets/svg/Rectangle 2.svg";
import Icon3 from "../../assets/svg/Rectangle 3.svg";
import Icon4 from "../../assets/svg/Rectangle 4.svg";
import Icon5 from "../../assets/svg/Rectangle 5.svg";
import Icon6 from "../../assets/svg/Rectangle 6.svg";
import Icon7 from "../../assets/svg/Rectangle 7.svg";
import Icon8 from "../../assets/svg/Rectangle 8.svg";
import Icon9 from "../../assets/svg/Rectangle 9.svg";
import Icon10 from "../../assets/svg/Rectangle 10.svg";
import Icon11 from "../../assets/svg/Rectangle 11.svg";
import Icon12 from "../../assets/svg/Rectangle 12.svg";
import Icon13 from "../../assets/svg/Rectangle 13.svg";

import Ellipse1 from "../../assets/Ellipse 21.svg";
import Ellipse2 from "../../assets/Ellipse 22.svg";
import Ellipse3 from "../../assets/Ellipse 23.svg";
import Ellipse4 from "../../assets/Ellipse 24.svg";
import Ellipse5 from "../../assets/Ellipse 25.svg";

import Vector1 from "../../assets/Vector 25.svg";
import Vector2 from "../../assets/Vector 26.svg";
import Vector3 from "../../assets/Vector 27.svg";
import Vector4 from "../../assets/Vector 28.svg";
import Vector5 from "../../assets/Vector 29.svg";
import Vector6 from "../../assets/Vector 30.svg";

import Code from "../../assets/code.svg";
import Figma from "../../assets/figma.svg";
import Google from "../../assets/g.svg";
import Linkedin from "../../assets/in.svg";
import Html from "../../assets/html.svg";
import Js from "../../assets/js.svg";
import Js1 from "../../assets/js1.svg";
import Rt from "../../assets/react.svg";
import Ai from "../../assets/ai.svg";
import Xd from "../../assets/xd.svg";
import Ic from "../../assets/ic.svg";

const SkillsSection = () => {
  const skills = [
    Icon1, Icon2, Icon3, Icon4, Icon5, Icon6, Icon7,
    Icon8, Icon9, Icon10, Icon11, Icon12, Icon13,
  ];

  return (
    <section className="relative font-preahvihear flex flex-col items-center justify-center text-center py-20 px-4 overflow-hidden">
      {/* Heading */}
      <h2 className="text-white text-2xl md:text-3xl mb-2 max-w-[90%]">
        I&apos;m currently looking to join a{" "}
        <span className="text-purple-400">cross-functional</span> team
      </h2>
      <p className="text-gray-400 text-sm md:text-base mb-12 max-w-[90%]">
        that values improving people&apos;s lives through accessible design
      </p>

      {/* Icons */}
      <div className="flex flex-col gap-5 mb-16 scale-[0.85] sm:scale-100">
        <div className="flex gap-3 justify-center flex-wrap">
          {skills.slice(0, 7).map((icon, i) => (
            <div
              key={i}
              className="bg-[#1b1b1b]  rounded-full w-10 sm:w-11 h-10 sm:h-11 flex items-center justify-center shadow-lg hover:shadow-purple-500/30 transition"
            >
              <img src={icon} className="w-5 sm:w-6 h-5 sm:h-6" alt={`icon-${i}`} />
            </div>
          ))}
        </div>
        <div className="flex gap-3 justify-center flex-wrap">
          {skills.slice(7, 13).map((icon, i) => (
            <div
              key={i}
              className="bg-[#1b1b1b] rounded-full w-10 sm:w-11 h-10 sm:h-11 flex items-center justify-center shadow-lg hover:shadow-purple-500/30 transition"
            >
              <img src={icon} className="w-5 sm:w-6 h-5 sm:h-6" alt={`icon-${i + 7}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Outer container */}
      <div className="relative w-[90%] max-w-[800px] h-[400px] sm:h-[550px] flex items-center justify-center">
        {/* Ellipse Container */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img src={Ellipse1} alt="ellipse1" className="absolute w-[88%] h-[90%] opacity-70" />
          <img src={Ellipse2} alt="ellipse2" className="absolute w-[78%] h-[86%] opacity-60" />
          <img src={Ellipse3} alt="ellipse3" className="absolute w-[68%] h-[95%] opacity-50" />
          <img src={Ellipse4} alt="ellipse4" className="absolute w-[44%] h-[32%] opacity-45" />
          <img src={Ellipse5} alt="ellipse5" className="absolute w-[30%] h-[35%] opacity-45" />

          {/* Icons Around Ellipses (scaled down on mobile) */}
          <img src={Linkedin} alt="LinkedIn" className="absolute top-[42%] left-[11%] w-2.5 sm:w-3 h-3 sm:h-3.5" />
          <img src={Ai} alt="AI" className="absolute top-[36%] left-[19%] w-2.5 sm:w-3 h-3 sm:h-3.5" />
          <img src={Google} alt="Google" className="absolute top-[49%] left-[17%] w-2.5 sm:w-3 h-3 sm:h-3.5" />
          <img src={Html} alt="HTML" className="absolute top-[54%] left-[6%] w-3 sm:w-3.5 h-4 sm:h-5" />
          <img src={Code} alt="Code" className="absolute top-[37%] right-[24%] w-3 sm:w-4 h-3 sm:h-4" />
          <img src={Js} alt="JS" className="absolute top-[36%] right-[18%] w-2.5 sm:w-3 h-2.5 sm:h-3" />
          <img src={Rt} alt="React" className="absolute top-[40%] right-[10%] w-4 sm:w-5 h-3.5 sm:h-4.5" />
          <img src={Xd} alt="XD" className="absolute bottom-[45%] right-[9.5%] w-2.5 sm:w-3 h-3 sm:h-3.2" />
          <img src={Figma} alt="Figma" className="absolute bottom-[36%] right-[14%] w-3 sm:w-4 h-3 sm:h-4" />
          <img src={Js1} alt="JS1" className="absolute top-[48%] right-[5%] w-3 sm:w-4 h-3 sm:h-4" />
          <img src={Ic} alt="Ic" className="absolute bottom-[38%] left-[19%] w-3 sm:w-4 h-3 sm:h-4" />
        </div>

        {/* Vectors */}
        <div className="absolute -z-10 inset-0">
          <img src={Vector1} className="absolute -top-[15%] left-[53%] scale-75 sm:scale-100" alt="line1" />
          <img src={Vector2} className="absolute -top-[14%] left-[52%] -z-0 scale-75 sm:scale-100" alt="line2" />
          <img src={Vector3} className="absolute -top-[13%] left-[50%] scale-75 sm:scale-100" alt="line3" />
          <img src={Vector4} className="absolute -top-[15%] left-[32%] scale-75 sm:scale-100" alt="line4" />
          <img src={Vector5} className="absolute -top-[14%] left-[39%] scale-75 sm:scale-100" alt="line5" />
          <img src={Vector6} className="absolute -top-[13%] left-[46.5%] scale-75 sm:scale-100" alt="line6" />
        </div>

        {/* Center Logo */}
        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 
          bg-gradient-to-t from-[#7840AD] to-[#301080]
          rounded-full w-28 sm:w-40 h-28 sm:h-40 flex items-center justify-center 
          shadow-[0_0_120px_rgba(148,25,268,1)] sm:shadow-[0_0_180px_rgba(148,25,268,1)]">
          <svg width="60" height="70" className="sm:w-[77px] sm:h-[90px]" viewBox="0 0 105 119" fill="none">
            {/* Your SVG paths remain unchanged */}
            <g filter="url(#filter0_d_16_266)">
              <path fillRule="evenodd" clipRule="evenodd" d="M90.5079 17.8906C90.5079 20.1397 88.6846 21.9631 86.4354 21.9631H18.4361C16.187 21.9631 14.3636 20.1397 14.3636 17.8906C14.3636 15.6414 16.187 13.8181 18.4361 13.8181H86.4354C88.6846 13.8181 90.5079 15.6414 90.5079 17.8906Z" fill="white" />
              <path fillRule="evenodd" clipRule="evenodd" d="M90.5079 99.7455C90.5079 101.995 88.6846 103.818 86.4354 103.818H18.4361C16.187 103.818 14.3636 101.995 14.3636 99.7455C14.3636 97.4964 16.187 95.673 18.4361 95.673H86.4354C88.6846 95.673 90.5079 97.4964 90.5079 99.7455Z" fill="white" />
              <path d="M61.002 17.8906L29.5925 57.8664L61.002 100.698" stroke="white" strokeWidth="8" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
