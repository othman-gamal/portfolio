// src/components/SocialLinks.jsx
import React from "react";
// Correct icon imports:
// - LinkedIn is in FontAwesome (fa)
// - Gmail and Upwork are in Simple Icons (si)
import { FaLinkedin } from "react-icons/fa";
import { SiGmail, SiUpwork } from "react-icons/si";

export default function SocialLinks() {
  return (
    <div className="flex justify-center gap-6 mt-8
    [filter:drop-shadow(0_0_6px_rgba(255,255,255,1))]">
      {/* mailto: — do NOT use target="_blank" for mailto */}
      <a
        href="mailto:othmangamal2000@gmail.com"
        aria-label="Send email to Othman"
        className="text-red-500 text-3xl hover:scale-125 transition-transform 
        w-12 h-12 flex items-center justify-center rounded-full bg-white/50 text-red-600 hover:bg-red-600 hover:text-white transition-colors duration-300
        bg-white bg-opacity-50 rounded-full p-3"
      >
        <SiGmail />
      </a>

      {/* external links: open in new tab with safe rel */}
      <a
        href="https://www.linkedin.com/in/othman-gamal-4a377623a"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Othman's LinkedIn"
        className="text-blue-500 text-3xl hover:scale-125 transition-transform 
        w-12 h-12 flex items-center justify-center rounded-full bg-white/50 text-blue-700 hover:bg-blue-700 hover:text-white transition-colors duration-300
        bg-white bg-opacity-50 rounded-full p-3"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://www.upwork.com/freelancers/~0130ffdf71814e6db0?mp_source=share"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Othman's Upwork"
        className="text-green-500  text-3xl hover:scale-125 transition-transform  
        w-12 h-12 flex items-center justify-center rounded-full bg-white/50 text-green-600 hover:bg-green-600 hover:text-white transition-colors duration-300
        bg-white bg-opacity-50 rounded-full p-3"
      >
        <SiUpwork />
      </a>
    </div>
  );
}
