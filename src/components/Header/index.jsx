import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Lab", href: "/lab" },
  ];

  return (
    <header className="bg-[#1A0B2E] sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center h-20 md:h-28 px-4">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <svg
            width="35"
            height="39"
            viewBox="0 0 35 43"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0 2H35" stroke="white" strokeWidth="4" />
            <path d="M0 40.5518H35" stroke="white" strokeWidth="4" />
            <path
              d="M21.4375 2L7 20.8276L21.4375 41"
              stroke="white"
              strokeWidth="4"
            />
          </svg>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex font-jakarta space-x-16 lg:space-x-32 text-lg font-semibold">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="hover:text-gray-300 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none text-white"
          aria-label="Toggle Menu"
        >
          {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <nav
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out bg-[#1A0B2E] ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col font-jakarta items-center space-y-4 py-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="hover:text-gray-300 transition-colors"
                onClick={() => setIsOpen(false)} // close menu after click
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
