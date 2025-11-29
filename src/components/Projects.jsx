import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiRedux, SiMongodb, SiBootstrap } from "react-icons/si";

const techIcons = {
  React: <FaReact className="text-cyan-400 text-2xl hover:scale-125 transition" />,
  Tailwind: <SiTailwindcss className="text-sky-400 text-2xl hover:scale-125 transition" />,
  Redux: <SiRedux className="text-purple-500 text-2xl hover:scale-125 transition" />,
  Node: <FaNodeJs className="text-green-500 text-2xl hover:scale-125 transition" />,
  MongoDB: <SiMongodb className="text-green-600 text-2xl hover:scale-125 transition" />,
  Bootstrap: <SiBootstrap className="text-purple-600 text-2xl hover:scale-125 transition" />,
  GitHub: <FaGithub className="text-gray-300 text-2xl hover:scale-125 transition" />,
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [unavailablePopup, setUnavailablePopup] = useState(false);
  const modalRef = useRef();

  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "A modern personal portfolio built with React and Tailwind CSS.",
      tech: ["React", "Tailwind"],
      images: ["/assets/temp1.png", "/assets/temp2.png"],
      github: "https://github.com/your-username/portfolio",
      demo: "", // ❌ No live demo
    },
    {
      id: 2,
      title: "Movie App",
      description: "Movie database app with favorites and search features.",
      tech: ["React", "Redux", "Bootstrap", "MongoDB"],
      images: ["/assets/temp2.png", "/assets/temp3.png"],
      github: "https://github.com/your-username/movie-app",
      demo: "https://your-movie-demo.netlify.app", // ✅ Has demo
    },
  ];

  // Close modal if click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setSelectedProject(null);
        setUnavailablePopup(false);
      }
    };
    if (selectedProject || unavailablePopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedProject, unavailablePopup]);

  return (
    <section
      id="projects"
      className="min-h-screen py-16 px-8 text-white 
                 bg-[radial-gradient(circle,rgba(255,255,255,0.6)_1.5px,transparent_1.5px)]
                 [background-size:35px_35px]  [filter:drop-shadow(0_0_6px_rgba(255,255,255,0.5))]"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12"
        >
          Projects
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              onClick={() => {
                setSelectedProject(project);
                setCurrentIndex(0);
              }}
              className="bg-gray-800 rounded-lg shadow-lg p-6 cursor-pointer 
                         hover:scale-105 transition-transform"
            >
              <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-3 justify-center">
                {project.tech.map((t, index) => (
                  <span key={index}>{techIcons[t]}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <>
              {/* Overlay */}
              <motion.div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              {/* Modal */}
              <motion.div
                ref={modalRef}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 flex items-center justify-center z-50 px-4"
              >
                <div className="bg-gray-800 p-6 rounded-lg max-w-3xl w-full relative shadow-lg">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-2 right-2 text-gray-400 hover:text-white text-2xl"
                  >
                    &times;
                  </button>

                  <h3 className="text-2xl font-bold mb-4">{selectedProject.title}</h3>

                  {/* Carousel */}
                  <div className="relative w-full overflow-hidden rounded-lg">
                    <div
                      className="flex transition-transform duration-500 ease-in-out"
                      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                      {selectedProject.images.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`screenshot-${index}`}
                          className="w-full h-64 object-cover flex-shrink-0"
                        />
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        setCurrentIndex(
                          currentIndex > 0
                            ? currentIndex - 1
                            : selectedProject.images.length - 1
                        )
                      }
                      className="absolute top-1/2 left-2 transform -translate-y-1/2 
                                 bg-gray-700 px-3 py-2 rounded-full hover:bg-gray-600"
                    >
                      ‹
                    </button>
                    <button
                      onClick={() =>
                        setCurrentIndex(
                          currentIndex < selectedProject.images.length - 1
                            ? currentIndex + 1
                            : 0
                        )
                      }
                      className="absolute top-1/2 right-2 transform -translate-y-1/2 
                                 bg-gray-700 px-3 py-2 rounded-full hover:bg-gray-600"
                    >
                      ›
                    </button>
                  </div>

                  {/* Action buttons */}
                  <div className="flex justify-center gap-4 mt-6">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
                    >
                      <FaGithub /> GitHub
                    </a>
                    <button
                      onClick={() => {
                        if (selectedProject.demo) {
                          window.open(selectedProject.demo, "_blank");
                        } else {
                          setSelectedProject(null);
                          setUnavailablePopup(true);
                        }
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Unavailable Demo Popup */}
        <AnimatePresence>
          {unavailablePopup && (
            <>
              {/* Overlay */}
              <motion.div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              <motion.div
                ref={modalRef}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 flex items-center justify-center z-50 px-4"
              >
                <div className="bg-red-600 p-6 rounded-lg shadow-lg text-center text-white relative">
                  <button
                    onClick={() => setUnavailablePopup(false)}
                    className="absolute top-2 right-2 text-gray-200 hover:text-white text-2xl"
                  >
                    &times;
                  </button>
                  <p className="text-xl font-semibold mb-4">🚫 Unavailable right now</p>
                  <button
                    onClick={() => setUnavailablePopup(false)}
                    className="px-4 py-2 bg-gray-900 rounded-lg hover:bg-gray-700"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
