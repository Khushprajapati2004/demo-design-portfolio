import React from "react";
import FacebookLogo from "../../assets/facebook.svg";

const AboutSection = () => {
  return (
    <section className="flex justify-center px-4 sm:px-6 md:px-12 py-12 sm:py-20 md:py-28 lg:py-32">
      <div className="w-full container mx-auto flex flex-col justify-center font-preahvihear text-center md:text-left">
        
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-normal mb-4 leading-snug">
          I'm a <span className="text-purple-400">Software Engineer</span>
          <span className="animate-pulse ml-1">|</span>
        </h1>

        {/* Subheading */}
        <p className="text-xs sm:text-base md:text-[21px] font-normal flex flex-wrap justify-center md:justify-start items-center gap-2 mb-6">
          Currently, I'm a Software Engineer at
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-400 hover:underline hover:text-blue-300 transition"
          >
            <img
              src={FacebookLogo}
              alt="facebook-icon"
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
            />
            Facebook
          </a>
          .
        </p>

        {/* Description */}
        <p className="max-w-4xl mx-auto md:mx-0 text-justify text-xs sm:text-base md:text-[22px] font-normal leading-relaxed px-2 sm:px-0">
          A self-taught UI/UX designer, functioning in the industry for 3+ years now.
          I create meaningful and delightful digital products that strike the perfect
          balance between user needs and business goals, ensuring impactful and
          user-friendly experiences.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
