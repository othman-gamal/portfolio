import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section
      id="home"
    className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 md:px-20 bg-gray-900
             bg-[linear-gradient(45deg,purple_2px,transparent_1px)]
             [background-size:40px_40px] animate-moveDots"   
             >
      {/* Profile Image with Gradient Glow */}
      <div className="relative flex-shrink-0  mb-6 md:mb-0 md:mr-8 md:-mt-6">
  {/* Glowing gradient ring */}
  <motion.div
    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
                  blur-lg opacity-80 animate-spin-slow"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
  ></motion.div>

  {/* Actual image */}
  <motion.img
    src={profile}
    alt="Profile"
    className="relative w-56 h-56 md:w-72 md:h-72 object-cover rounded-full shadow-lg border-4 border-blue-500"
        initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
  />
</div>
      {/* Text Content */}
      <div className="text-center md:text-left max-w-2xl">
        <motion.h1
          className="text-3xl md:text-4xl font-bold mb-4 text-gray-100"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <ReactTyped
            strings={[
              "Hi, I’m Othman Gamal 👋",
            ]}
            typeSpeed={100}
          />
        </motion.h1>

        <motion.h2
          className="text-2xl md:text-3xl font-semibold text-blue-400 mb-6"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <ReactTyped
            strings={[
              "Welcome to my Portfolio 🚀",
              "Full Stack Developer",
              "React and Node.js Enthusiast",
              "Web Application Builder",
            ]}
            typeDelay={1000}
            typeSpeed={60}
            backSpeed={40}
            loop
            backDelay={2000}
          />
        </motion.h2>

        <motion.p
          className="text-lg text-gray-400 mb-6"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          Passionate about crafting fast, modern, and user-friendly web
          applications with clean code and creative design.
        </motion.p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <motion.a
            href="#contact"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            📩 Contact Me
          </motion.a>
          <motion.a
            href="/resume.pdf"
            target="_blank"
            className="px-6 py-3 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-600 transition"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            📄 Download Resume
          </motion.a>
        </div>
      </div>
    </section>
  );
}


