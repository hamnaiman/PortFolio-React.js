import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaGlobe, FaChalkboardTeacher } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#0a0a23] text-white px-6 py-20 flex items-center justify-center"
    >
      <motion.div
        className="max-w-5xl w-full text-center space-y-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Heading */}
        <motion.h2
          className="text-5xl font-extrabold font-heading mb-4"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-white">Who is </span>
          <span className="text-purple-500 drop-shadow-md">Hamna Iman?</span>
        </motion.h2>

        {/* Roles Tags */}
        <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
          <motion.div className="px-4 py-2 bg-purple-600 rounded-full shadow-md flex items-center gap-2">
            <FaCode /> MERN Stack Developer
          </motion.div>
          <motion.div className="px-4 py-2 bg-purple-600 rounded-full shadow-md flex items-center gap-2">
            <FaGlobe /> Geologist
          </motion.div>
          <motion.div className="px-4 py-2 bg-purple-600 rounded-full shadow-md flex items-center gap-2">
            <FaChalkboardTeacher /> Tutor & Mentor
          </motion.div>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
          I'm <span className="text-purple-400 font-semibold">Hamna Iman</span> — a creative technologist with a passion for both the digital world and the natural one.
          With my background as a <span className="text-purple-300">MERN Stack Developer</span> and <span className="text-purple-300">Geologist</span>,
          I bring unique perspectives to every project I take on.
          <br /><br />
          I love building intuitive, powerful web apps, unearthing the secrets of our planet, and sharing knowledge with students through tutoring.
        </p>

        {/* CTA Button */}
        <motion.a
          href="/contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-6 py-3 bg-purple-500 text-white font-semibold rounded-full shadow-lg hover:bg-purple-600 transition duration-300"
        >
          Let’s Collaborate!
        </motion.a>
      </motion.div>
    </section>
  );
};

export default About;
