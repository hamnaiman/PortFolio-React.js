import React from "react";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <motion.div
      className="min-h-screen bg-[#0a0a23] text-white px-4 sm:px-6 md:px-20 pt-24 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-between max-w-7xl mx-auto gap-12">
        {/* Left Column: Name, Typewriter, Paragraph, Resume */}
        <motion.div
          className="space-y-6"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight font-heading">
            Hi, I'm <span className="text-purple-500">Hamna Iman</span>
          </h1>

          <p className="text-xl sm:text-2xl font-semibold font-heading">
            I am{" "}
            <span className="text-white">
              <Typewriter
                options={{
                  strings: ["Mern Stack Developer", "Geologist", "Tutor"],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 50,
                  pauseFor: 1000,
                }}
              />
            </span>
          </p>

          <p className="text-base sm:text-lg text-gray-300 max-w-md">
            I'm a passionate full-stack developer with a background in geology. I love creating modern, responsive web applications and sharing knowledge through tutoring.
          </p>

          <a
            href="/Hamna Resume.pdf"
            download
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-300"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Right Column: Image with Circular Backgrounds */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          {/* Purple Circular Frame Backgrounds */}
          <div className="absolute w-60 h-60 sm:w-72 sm:h-72 bg-purple-700 rounded-full z-0"></div>
          <div className="absolute w-40 h-40 bg-purple-800 rounded-full top-[-30px] right-[-20px] z-0 opacity-70"></div>
          <div className="absolute w-24 h-24 bg-purple-600 rounded-full bottom-[-20px] left-[-20px] z-0 opacity-50"></div>

          {/* Computer Image */}
          <img
            src="/your-monitor-image.png"
            alt="Computer Setup"
            className="relative z-10 w-[250px] sm:w-[300px] md:w-[400px] lg:w-[500px] rounded-xl transition-all duration-500"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Home;
