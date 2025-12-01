import React from "react";
import Proj_1_Img from "../../assets/project1.png";
import Proj_2_Img from "../../assets/project2.png";
import Star from "../../assets/star.svg";

const ProjectSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center gap-20 px-4 md:px-12 lg:px-20 py-16 overflow-hidden">
      {/* ---------- Project 1 ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full max-w-6xl">
        {/* Text */}
        <div className="flex flex-col lg:text-left text-center order-1">
          <span className="text-[#9857D3] text-base tracking-wide">
            Featured Project
          </span>
          <h2 className="text-white text-3xl md:text-4xl mb-8 font-semibold">
            Example Project
          </h2>

          <div
            className="
              relative z-20 bg-[#242e42]/40 backdrop-blur-md p-6 rounded-xl shadow-lg
              text-white text-sm md:text-lg font-medium leading-relaxed
              md:w-full lg:w-[630px] max-w-[630px] mx-auto lg:mx-0 lg:-mr-20
            "
          >
            A web app for visualizing personalized Spotify data. View your top
            artists, top tracks, recently played tracks, and detailed audio
            information about each track. Create and save new playlists of
            recommended tracks based on your existing playlists and more.
          </div>

          <div className="flex gap-4 lg:justify-start justify-center mt-8 ml-4">
            <span className="text-white">
              <img src={Star} alt="star" />
            </span>
            <span className="text-white">
              <img src={Star} alt="star" />
            </span>
          </div>
        </div>

        {/* Image */}
        <div className="order-2 relative">
          {/* Gradient circle (always visible) */}
          <div className="absolute -top-20 -left-20 w-[650px] h-[450px] rounded-full gradient-radial -z-20"></div>

          {/* Dark background box — visible only on desktop */}
          <div className="hidden lg:block absolute -top-7 -left-10 w-[600px] h-[351px] bg-[#2B0B3A] rounded-xl -z-10"></div>

          <img
            src={Proj_1_Img}
            alt="project 1"
            className="rounded-tl-lg rounded-br-lg shadow-2xl w-full object-cover relative z-10"
          />
        </div>
      </div>

      {/* ---------- Project 2 ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full max-w-6xl">
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          {/* Gradient circle */}
          <div className="absolute -top-20 -left-20 w-[400px] h-[450px] rounded-full gradient-radial -z-20"></div>

          
          <div className="hidden lg:block absolute -top-7 -right-10 w-[600px] h-[352px] bg-[#2B0B3A] rounded-xl -z-10"></div>

          <img
            src={Proj_2_Img}
            alt="project 2"
            className="rounded-tr-lg rounded-bl-lg shadow-2xl w-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col lg:text-right text-center order-1 lg:order-2">
          <span className="text-[#9857D3] text-base tracking-wide">
            Featured Project
          </span>
          <h2 className="text-white text-3xl md:text-4xl mb-8 font-semibold">
            Example Project
          </h2>

          <div
            className="
              relative z-20 bg-[#242e42]/40 backdrop-blur-md p-6 rounded-xl shadow-lg
              text-white text-sm md:text-lg font-medium leading-relaxed text-left
              md:w-full lg:w-[630px] max-w-[630px] mx-auto lg:mx-0 lg:-ml-18
            "
          >
            A web app for visualizing personalized Spotify data. View your top
            artists, top tracks, recently played tracks, and detailed audio
            information about each track. Create and save new playlists of
            recommended tracks based on your existing playlists and more.
          </div>

          <div className="flex gap-4 mt-8 lg:justify-end justify-center mr-4">
            <span className="text-white">
              <img src={Star} alt="star" />
            </span>
            <span className="text-white">
              <img src={Star} alt="star" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
