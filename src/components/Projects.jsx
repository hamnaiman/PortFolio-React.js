import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Weather App",
    description: "A real-time weather forecasting app using OpenWeather API.",
  },
  {
    title: "Task Manager",
    description: "Manage daily tasks with deadlines, priorities, and statuses.",
  },
  {
    title: "E-commerce Site",
    description: "Full-stack shopping website with cart, payment, and admin panel.",
  },
  {
    title: "Tic Toe Game",
    description: "A game made with JavaScript , HTML and CSS",
  },
  {
    title: "Backend Form",
    description: "A Registration Form with backend using node.js and express.js",
  },
  {
    title: "Blog App",
    description: "A blog Post app with authentication and CRUD operations",
  },
];

const Projects = () => {
  return (
    <div className="bg-[#0d0b1f] text-white py-12 px-4 md:px-16" id="projects">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center mt-10">My Projects</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-[#1a182f] rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-600 transition duration-300 p-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-sm text-gray-300">{project.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
