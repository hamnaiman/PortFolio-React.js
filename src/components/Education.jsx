import React from "react";
import { motion } from "framer-motion";
import kuLogo from "../Images/Ku-Logo.png";
import smitLogo from "../Images/smit-Logo.png";

const timelineData = [
  {
    img: kuLogo,
    alt: "Geology Degree",
    title: "Bachelor's Degree in Geology",
    institute: "Karachi University (2020–2024)",
  },
  {
    img: smitLogo,
    alt: "Web Development Diploma",
    title: "Web and App Development Diploma",
    institute: "SMIT (2023–2025)",
  },
];

const EducationAndCertificates = () => {
  return (
    <section className="bg-[#0a0a23] text-white py-20 px-6 md:px-20 min-h-screen">
      {/* Section Heading */}
      <motion.h2
        className="text-4xl font-extrabold mb-20 text-center font-heading"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-white">Milestones in </span>
        <span className="text-purple-500">My Learning Journey</span>
      </motion.h2>

      {/* Timeline */}
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-purple-500"></div>

        <div className="space-y-20">
          {timelineData.map((item, idx) => (
            <motion.div
              key={idx}
              className={`relative w-full md:w-1/2 px-6 py-4 bg-[#121236] rounded-xl shadow-lg border border-purple-600
                ${idx % 2 === 0 ? "ml-auto" : "mr-auto"} 
              `}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <div className="absolute top-5 -left-10 w-16 h-16 bg-white p-2 rounded-full shadow-md border border-purple-500">
                <img src={item.img} alt={item.alt} className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-bold text-purple-400 mb-1">{item.title}</h3>
              <p className="text-gray-300">{item.institute}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificates */}
      <motion.div
        className="mt-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h3 className="text-3xl font-bold mb-10 text-center text-purple-500 font-heading">
          Certificates & Achievements
        </h3>

        <div className="space-y-8 max-w-4xl mx-auto">
          {[
            {
              title:
                "Microsoft Learn Student Ambassador - Front-end Web Development Hackathon",
              description:
                "Successfully attended and completed the Hackathon organized by Microsoft Student Ambassadors.",
            },
            {
              title: "Web Development Marathon 2025",
              description:
                "3-day frontend marathon organized by GDGoC UET & FLUXXION DEV.",
            },
            {
              title: "Web Dev Hackathon at SMIT 2024",
              description:
                "Built a Post App in 3 hours and scored 83% in the competition.",
            },
          ].map((cert, i) => (
            <motion.div
              key={i}
              className="bg-[#121236] rounded-lg p-6 border border-purple-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
            >
              <h4 className="text-lg font-semibold text-purple-400 mb-2">{cert.title}</h4>
              <p className="text-gray-300">{cert.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default EducationAndCertificates;
