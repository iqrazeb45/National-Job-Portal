import React, { useState } from "react";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="bg-[#0F172B] fixed w-full z-20 top-0 start-0 border-b"
      style={{
        borderImage: "linear-gradient(to right, #485F4D, #0C1124, #485F4D) 1",
      }}
    >
      <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-3 p-4">
        {/* Logo */}
        <a
          href="https://www.njp.gov.pk"
          className="flex items-center space-x-3"
        >
          <img
            src="https://www.njp.gov.pk/assets/njp-logo-web.svg"
            className="w-[64px]"
            alt="National Jobs Portal Logo"
          />
          <div>
            <p className="text-white text-[18px]">National Jobs Portal</p>
            <p className="text-[12px] text-[#90A1B9]">Government of Pakistan</p>
          </div>
        </a>

        {/* Right Section */}
        <div className="flex items-center md:order-2 space-x-3">
          {/* Desktop Buttons */}
          <div className="hidden md:flex space-x-3">
            <a
              href="https://www.njp.gov.pk/login"
              className="text-white hover:text-blue-400 transition-colors duration-200 rounded-[8px] bg-transparent border border-[#45556C] text-[14px] px-5 py-2"
            >
              Sign In
            </a>
            <a
              href="https://www.njp.gov.pk/register"
              className="text-white hover:text-blue-400 transition-colors duration-200 rounded-[8px] bg-gradient-to-b from-[#4A6741] to-[#6B8C5E] text-[14px] px-5 py-2"
            >
              Sign Up
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-md md:hidden hover:bg-gray-800"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeWidth="2"
                d="M5 7h14M5 12h14M5 17h14"
              />
            </svg>
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:order-1">
          <ul className="flex space-x-8 font-medium">
            <li>
              <a
                href="https://www.njp.gov.pk"
                className="text-white hover:text-blue-400 transition-colors duration-200"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="https://www.njp.gov.pk/jobs/live"
                className="text-white hover:text-blue-400 transition-colors duration-200"
              >
                Find Jobs
              </a>
            </li>

            <li>
              <a
                href="#sucessStory"
                className="text-white hover:text-blue-400 transition-colors duration-200"
              >
                Success Stories
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0F172B] border-t border-[#45556C] px-4 py-4 space-y-3">
          <a href="https://www.njp.gov.pk" className="block text-[#CAD5E2] hover:text-blue-400 transition-colors duration-200">
            Home
          </a>
          <a
            href="https://www.njp.gov.pk/jobs/live"
            className="block text-[#CAD5E2] hover:text-blue-400 transition-colors duration-200"
          >
            Find Jobs
          </a>
          <a href="#sucessStory" className="block text-[#CAD5E2] hover:text-blue-400 transition-colors duration-200">
            Success Stories
          </a>
          <a href="https://www.njp.gov.pk/login" className="block text-[#CAD5E2] hover:text-blue-400 transition-colors duration-200">
            Sign In
          </a>
          <a
            href="https://www.njp.gov.pk/register"
            className="block text-[#CAD5E2] hover:text-blue-400 transition-colors duration-200"
          >
            Sign Up
          </a>
        </div>
      )}
    </nav>
  );
}
