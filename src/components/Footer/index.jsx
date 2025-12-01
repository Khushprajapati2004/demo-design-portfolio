import React from "react";
import { FaInstagram, FaDribbble, FaGoogle } from "react-icons/fa";

const Footer = () => {
  return (
    <section className="text-white py-16">
      <div className="container mx-auto px-4 sm:px-2 lg:px-0">
        {/* Heading */}
        <h2 className="text-[25px] font-normal md:text-3xl font-preahvihear mb-6 text-center md:text-left">
          Contact
        </h2>

        {/* Description */}
        <p className="text-gray-300 max-w-[703px] w-full mx-auto md:mx-0 text-sm md:text-base font-normal leading-relaxed mb-4 text-center md:text-left">
          I’m currently looking to join a cross-functional team that values
          improving people’s lives through accessible design. Or have a project
          in mind? Let’s connect.
        </p>

        
        <p className="text-gray-200 text-sm md:text-base font-normal mb-6 text-center md:text-left">
          ibrahimmemon930@gmail.com
        </p>

        
        <div className="flex justify-center md:justify-start items-center gap-6 text-xl">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400 transition"
          >
            <FaDribbble />
          </a>
          <a
            href="mailto:ibrahimmemon930@gmail.com"
            className="hover:text-purple-400 transition"
          >
            <FaGoogle />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Footer;
