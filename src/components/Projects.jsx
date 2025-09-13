import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import cohesivePhoto from "../assets/cohesive-ss.png";
import altfolioPhoto from "../assets/altfolio-homepage.png";
import ecommercePhoto from "../assets/StreetStyle-collections.png";

const projects = [
  {
    title: "Landing Page",
    description:
      "A sleek responsive landing page built with React and Tailwind.",
    github: "https://github.com/amina-dev36/cohesive-landing-page-project",
    demo: "https://cohesive-landing-page-project.vercel.app/",
    image: cohesivePhoto,
  },
  {
    title: "Altfolio",
    description:
      "A crypto portfolio tracker with Supabase auth, dark mode, and live market data.",
    github: "https://github.com/amina-dev36/Altfolio",
    demo: "https://altfolio-5hgiit1je-thi-ris-projects.vercel.app/",
    image: altfolioPhoto,
  },
  {
    title: "Ecommerce App",
    description:
      "A modern e-commerce web app with cart, checkout, and product pages.",
    github: "https://github.com/amina-dev36/StyleStreet",
    demo: "https://style-street-frontend.vercel.app",
    image: ecommercePhoto,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[var(--color-lightmode)] dark:bg-[var(--color-darkmode)] py-20 px-6"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-lightmode text-center mb-12"
        >
          My Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold text-[var(--color-darkmode)] dark:text-[var(--color-lightmode)] mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[var(--color-highlight)] hover:underline"
                  >
                    <Github size={18} /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[var(--color-highlight)] hover:underline"
                  >
                    <ExternalLink size={18} /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
