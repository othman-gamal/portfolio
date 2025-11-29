// Footer.jsx
import React from "react";
import { FaArrowUp } from "react-icons/fa";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth", // ✅ smooth transition
    });
  };

  return (
    <footer className="bg-gray-800 text-gray-300 py-3 mt-0.1 relative">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
        
        {/* Copyright */}
        <p className="text-sm">
          © {new Date().getFullYear()} Othman Gamal. All Rights Reserved.
        </p>

        {/* Social Links */}
        <SocialLinks />

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="absolute right-6 bottom-6 bg-teal-500 text-white p-3 rounded-full shadow-lg hover:bg-teal-600 transition"
        >
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}
