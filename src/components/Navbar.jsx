// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const toggleMenu = () => setIsOpen(!isOpen);

  // 🔥 Scroll spy logic with IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { threshold: 0.6 } // 60% of section must be visible
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const smoothScrollTo = (targetY, duration = 800) => {
    const startY = window.scrollY;
    const diff = targetY - startY;
    let start;

    function step(timestamp) {
      if (!start) start = timestamp;
      const time = timestamp - start;
      const percent = Math.min(time / duration, 1);

      window.scrollTo(0, startY + diff * percent);

      if (time < duration) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  };

  const handleLinkClick = (link) => {
    setActiveLink(link);
    setIsOpen(false);

    const section = document.getElementById(link);
    if (section) {
      const top = section.offsetTop - 60; // adjust for navbar height
      smoothScrollTo(top, 800); // 800ms slower scroll
    }
  };
  
  const links = ["home", "about", "projects", "contact"];


   return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">Othman Gamal</h1>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-8">
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => handleLinkClick(link)}
                className={`relative pb-1 transition-colors ${
                  activeLink === link
                    ? "text-teal-400 font-semibold"
                    : "text-gray-300 hover:text-teal-400"
                }`}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}

                {/* Smooth underline animation */}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-teal-400 transition-all duration-300 ${
                    activeLink === link ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden focus:outline-none">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-gray-800 px-6 py-4 space-y-4">
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => handleLinkClick(link)}
                className={`block w-full text-left relative pb-1 transition-colors ${
                  activeLink === link
                    ? "text-teal-400 font-semibold"
                    : "text-gray-300 hover:text-teal-400"
                }`}
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}

                {/* Underline for mobile too */}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-teal-400 transition-all duration-300 ${
                    activeLink === link ? "w-full" : "w-0"
                  }`}
                ></span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
