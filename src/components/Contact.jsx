import React from "react";
import { FaFacebook, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#0d0b1f] text-white py-16 px-6 md:px-20" id="contact">
      {/* Animated Catchy Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center mb-16 mt-5"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Let’s Connect <span className="text-purple-500">and Collaborate!</span>
      </motion.h2>

      {/* Main Contact Section */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-12">
        {/* Earth Image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/Contact-Me.png"
            alt="Contact Me"
            className="w-80 h-80 object-contain rounded-xl shadow-lg"
          />
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="w-full md:w-1/2 space-y-6 text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-lg text-gray-300">
            Feel free to connect with me on social media or send me an email!
          </p>
          <div className="flex justify-center md:justify-start gap-8 text-3xl">
            <a
              href="https://facebook.com/hamnaiman"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition duration-300"
            >
              <FaFacebook />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition duration-300"
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:hamnajawaid@gmail.com"
              className="hover:text-red-400 transition duration-300"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
