import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Research Paper Project",
    description: "A research paper project featuring a chatbot and AI automation.",
    technologies: ["MERN Stack", "AI Automation", "Chatbot"],
    aiHighlight: "AI CHATBOT · AI AUTOMATION",
    status: "Delivered",
    url: "https://research-paper-project-alpha.vercel.app/",
  },
  {
    title: "Pexsen Website",
    description: "A website currently in progress with a chatbot connected to Google Sheets.",
    technologies: ["MERN Stack", "Chatbot", "Google Sheets"],
    aiHighlight: "CHATBOT · GOOGLE SHEETS",
    status: "Ongoing",
    url: "https://pexsen-website.vercel.app/",
  },
  {
    title: "Premium Look Texture",
    description: "A website for Premium Look Texture.",
    technologies: ["MERN Stack"],
    status: "Delivered",
    url: "https://premiumlooktexture.com/",
  },
  {
    title: "Employee Management System",
    description: "An employee management system web application.",
    technologies: ["MERN Stack"],
    status: "Delivered",
    url: "https://ems-frontend-seven-rho.vercel.app/",
  },
  {
    title: "Manzeil",
    description: "A web project for Manzeil.",
    technologies: ["MERN Stack"],
    status: "Delivered",
    url: "https://manzeil-frontend.vercel.app/",
  },
  {
    title: "Factory Management System",
    description: "Personal software developed for a client.",
    technologies: ["MERN Stack"],
    status: "Delivered",
    url: "https://factory-managment-frontend.vercel.app/",
  },
  {
    title: "Spiral Academy",
    description: "An academy web project currently in progress.",
    technologies: ["MERN Stack"],
    status: "Ongoing",
    url: "https://spiral-academy-frontend.vercel.app/",
  },
];

const Projects = () => {
  return (
    <div className="bg-[#0d0b1f] text-white py-12 px-4 md:px-16" id="projects">
      <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center mt-10">
        My Projects
      </h2>
      <p className="text-gray-400 text-center mb-10">
        Delivered projects, current work, and selected builds.
      </p>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="bg-[#1a182f] rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-600 transition duration-300 p-5 flex flex-col"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.07 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-xs uppercase tracking-widest text-purple-300">
                Project {String(index + 1).padStart(2, "0")}
              </span>
              {project.status && (
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    project.status === "Ongoing"
                      ? "bg-amber-400/15 text-amber-300"
                      : "bg-emerald-400/15 text-emerald-300"
                  }`}
                >
                  {project.status}
                </span>
              )}
            </div>
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            {project.aiHighlight && (
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-lg border border-fuchsia-400/50 bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 px-3 py-2 text-xs font-bold tracking-wider text-fuchsia-200 shadow-[0_0_18px_rgba(217,70,239,0.16)]">
                <span aria-hidden="true">✦</span>
                <span>{project.aiHighlight}</span>
              </div>
            )}
            <p className="text-sm text-gray-300 leading-6 flex-grow">
              {project.description}
            </p>
            {project.technologies && (
              <div className="flex flex-wrap gap-2 mt-4 mb-5">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-purple-400/30 bg-purple-400/10 px-3 py-1 text-xs text-purple-200"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            )}
            {project.url && (
              <a
                className="mt-5 inline-flex w-fit items-center rounded-lg border border-purple-400 px-4 py-2 text-sm font-medium text-purple-200 transition hover:bg-purple-500 hover:text-white"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live project`}
              >
                View Project <span aria-hidden="true" className="ml-2">↗</span>
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default Projects;
