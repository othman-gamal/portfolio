// src/components/About.jsx
import { useState } from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import {
  FaHtml5, FaCss3Alt, FaSass, FaJs, FaReact, FaBootstrap,
  FaGitAlt, FaGithub, FaDocker, FaNodeJs,
} from "react-icons/fa";
import {
  SiTypescript, SiTailwindcss, SiRedux, SiMongodb,
  SiPostgresql, SiExpress, SiFirebase, SiPostman, SiJira,
} from "react-icons/si";

export default function About() {
  const [activeTab, setActiveTab] = useState("achievements");

  return (
    <section
      id="about"
      className="min-h-screen py-20 px-8 text-white
             bg-[radial-gradient(circle,rgba(255,255,255,0.6)_1.5px,transparent_1.5px)]
             [background-size:40px_40px] animate-moveDots [filter:drop-shadow(0_0_6px_rgba(255,255,255,0.4))]"
>
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-10"
        >
          About Me
        </motion.h2>

        {/* Intro with ReactTyped */}
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-semibold text-blue-400 mb-16"
        >
          <ReactTyped
            strings={[
              "I’m Othman, a passionate Computer Engineering graduate who thrives on building innovative web solutions that make a real impact.",
              "Always eager to learn, grow, and contribute to projects where creativity and problem-solving meet.",
            ]}
            typeSpeed={50}
            backSpeed={20}
            backDelay={2000}
          />
        </motion.h3>

        {/* ================= Frontend ================= */}
        <SkillSection
          title="Frontend"
          description={[
            "Building modern, responsive, and user-friendly UIs.",
            "Strong knowledge of React, Tailwind, and modern JS frameworks.",
          ]}
          iconsDirection="right"
          icons={[
            { Icon: FaHtml5, color: "text-orange-500", label: "HTML5" },
            { Icon: FaCss3Alt, color: "text-blue-500", label: "CSS3" },
            { Icon: FaSass, color: "text-pink-500", label: "SASS" },
            { Icon: FaJs, color: "text-yellow-400", label: "JavaScript" },
            { Icon: SiTypescript, color: "text-blue-600", label: "TypeScript" },
            { Icon: FaReact, color: "text-cyan-400", label: "React.js" },
            { Icon: SiRedux, color: "text-purple-500", label: "Redux" },
            { Icon: SiTailwindcss, color: "text-sky-400", label: "Tailwind" },
            { Icon: FaBootstrap, color: "text-purple-600", label: "Bootstrap" },
          ]}
        />

        {/* ================= Backend & Tools ================= */}
        <SkillSection
          title="Backend & Tools"
          description={[
            "Developing secure and scalable server-side apps.",
            "Hands-on with databases, APIs, and DevOps tools.",
          ]}
          iconsDirection="left"
          icons={[
            { Icon: FaNodeJs, color: "text-green-500", label: "Node.js" },
            { Icon: SiExpress, color: "text-gray-400", label: "Express.js" },
            { Icon: SiMongodb, color: "text-green-600", label: "MongoDB" },
            { Icon: SiPostgresql, color: "text-sky-600", label: "PostgreSQL" },
            { Icon: FaGitAlt, color: "text-orange-500", label: "Git" },
            { Icon: FaGithub, color: "text-gray-300", label: "GitHub" },
            { Icon: FaDocker, color: "text-blue-500", label: "Docker" },
            { Icon: SiFirebase, color: "text-yellow-500", label: "Firebase" },
            { Icon: SiPostman, color: "text-orange-600", label: "Postman" },
            { Icon: SiJira, color: "text-blue-700", label: "Jira" },
          ]}
        />

        {/* ================= Tabs ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          {/* Tab Buttons */}
          <div className="flex justify-center gap-6 mb-8">
            {["achievements", "courses"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-lg capitalize transition ${
                  activeTab === tab
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-gray-700 p-8 rounded-lg text-left max-w-3xl mx-auto shadow-lg">
            {activeTab === "achievements" && (
              <ul className="list-disc pl-6 space-y-3 leading-relaxed marker:text-blue-400">
                <li>ITI – MERN Stack Track</li>
                <li>React.js Professional Track</li>
                <li>Responsive Web Design Certificate</li>
                <li>Software Developer Intern – XYZ Company</li>
                <li>Frontend Intern – ABC Tech</li>
              </ul>
            )}

            {activeTab === "courses" && (
              <ul className="list-disc pl-6 space-y-3 leading-relaxed marker:text-blue-400">
                <li>The Complete JavaScript Course – Jonas Schmedtmann</li>
                <li>Modern React with Redux – Udemy</li>
                <li>Node.js: The Complete Guide – Udemy</li>
              </ul>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= Reusable Skill Section ================= */
function SkillSection({ title, description, icons, iconsDirection }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mb-20"
    >
      <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
        {title}
      </h3>
      <ul className="list-disc pl-6 mb-8 text-left max-w-2xl mx-auto space-y-2 leading-relaxed marker:text-blue-400">
        {description.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      {/* Marquee container */}
      <div className="overflow-hidden w-full">
        <div
          className={`flex items-center gap-12 ${
            iconsDirection === "left"
              ? "animate-scroll-left"
              : "animate-scroll-right"
          }`}
        >
          {[...icons, ...icons].map(({ Icon, color, label }, i) => (
            <div key={i} className="flex flex-col items-center">
              <Icon className={`text-6xl ${color}`} />
              <p className="mt-2 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
