import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Frontend Developer",
    company: "NovaDev Studios",
    duration: "May 2025 - Present",
    details: [
      "Developed responsive web applications using React.js and Tailwind.",
      "Collaborated with design and product teams to improve UI/UX.",
      "Implemented API integrations and backend services.",
    ],
  },
  {
    role: "Tutor - Html & Css",
    company: "The Frontend Forge Academy",
    duration: "Jan 2025 - Present",
    details: [
      "Tutored students in full stack development and basic concepts.",
      "Created course materials and exercises.",
      "Provided mentorship and project guidance.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Intern Intelligence",
    duration: "2025",
    details: [
      "Developed Responsive Web Designs and Pages.",
      "Designed E-commerce Website with modern Techniques.",
      "Designed Modern Web Applications.",
    ],
  },
];

const Experience = () => {
  return (
    <motion.section
      className="min-h-screen bg-[#0a0a23] text-white px-6 sm:px-12 md:px-20 py-24"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2
        className="text-4xl font-extrabold mb-16 text-center font-heading cursor-pointer select-none inline-block"
        onMouseEnter={(e) => {
          e.currentTarget.style.filter = "drop-shadow(0 0 8px #9f7aea)";
          e.currentTarget.style.transform = "scale(1.07)";
          e.currentTarget.style.transition = "all 0.3s ease";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.filter = "none";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Milestones on <span className="text-purple-500">My Dev Path</span>
      </h2>

      <div className="max-w-4xl mx-auto grid gap-10 sm:grid-cols-1 md:grid-cols-2">
        {experiences.map(({ role, company, duration, details }, idx) => (
          <motion.div
            key={idx}
            className="bg-[#121236] p-6 rounded-xl shadow-lg cursor-pointer hover:shadow-purple-600 transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            whileHover={{ scale: 1.03 }}
          >
            <h3 className="text-xl font-semibold text-purple-400 mb-1">{role}</h3>
            <p className="text-gray-300 italic mb-2">{company}</p>
            <p className="text-sm text-gray-500 mb-4">{duration}</p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 text-sm">
              {details.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;
