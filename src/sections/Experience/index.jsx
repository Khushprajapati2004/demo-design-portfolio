import React from "react";
import First from "../../assets/first.png";
import Second from "../../assets/second.png";
import Third from "../../assets/third.png";
import Fourth from "../../assets/forth.png";

const workExperience = [
  {
    title: "CIB on the Mobile",
    description:
      "Take your client onboard seamlessly by our amazing tool of digital onboard process.",
    image: First,
  },
  {
    title: "CIB on the Mobile",
    description:
      "Take your client onboard seamlessly by our amazing tool of digital onboard process.",
    image: Second,
  },
  {
    title: "CIB on the Mobile",
    description:
      "Take your client onboard seamlessly by our amazing tool of digital onboard process.",
    image: Third,
  },
  {
    title: "CIB on the Mobile",
    description:
      "Take your client onboard seamlessly by our amazing tool of digital onboard process.",
    image: Fourth,
  },
];

const WorkExperience = () => {
  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 md:px-12">
      <div className="container relative mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-[40px] font-preahvihear font-normal text-white mb-8 md:mb-10 text-center md:text-left">
          Work Experience
        </h2>

        {/* Background Glow */}
        <div className="absolute inset-0 max-w-md mx-auto my-auto -z-10 bg-[radial-gradient(circle,rgba(128,0,255,0.4)_0%,rgba(128,0,255,0.1)_100%)] blur-3xl"></div>

        {/* Grid Wrapper */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {workExperience.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 border-t-4 border-[#4F228D] bg-gradient-to-br from-[#130525] to-[#2d124f] rounded-2xl p-6 sm:p-8 md:p-10 shadow-lg hover:shadow-purple-500/30 hover:scale-[1.02] transition-all duration-300"
            >
              {/* Image/Icon */}
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain flex-shrink-0"
              />

              {/* Content */}
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3 max-w-[280px]">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-xs font-medium leading-relaxed">
                  {item.description}
                </p>
                <button className="px-6 sm:px-8 py-2 border border-[#693B93] rounded-lg text-[10px] sm:text-xs font-medium bg-[#2C1250] text-white hover:bg-purple-600 hover:border-purple-600 transition-colors duration-300">
                  LEARN MORE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
