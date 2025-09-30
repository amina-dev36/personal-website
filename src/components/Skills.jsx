import React from "react";
import { motion } from "framer-motion";

const Skills = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center px-6 py-20 max-w-5xl mx-auto"
    >
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-center text-gray-900 dark:text-[var(--color-lightmode)]"
      >
        Skills
      </motion.h2>

      <div className="mt-12 flex flex-col gap-5 md:gap-8">
        {/* Languages & Frameworks */}
        <motion.div
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
        >
          <h3 className="text-xl font-semibold text-gray-900 dark:text-[var(--color-lightmode)] mb-4">
            Languages & Frameworks
          </h3>
          <ul className="flex flex-wrap gap-3">
            {[
              "JavaScript (ES6+)",
              "React.js",
              "Next.js",
              "HTML5",
              "CSS3",
              "Tailwind CSS",
              "Bootstrap",
              "Shadcn",
              "MUI",
              "Redux Toolkit",
            ].map((item, i) => (
              <li
                key={i}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                 text-gray-700 dark:text-gray-200 text-sm md:text-base 
                 hover:bg-[var(--color-highlight)] hover:text-white 
                 transition duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Development Toolkit */}
        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
        >
          <h3 className="text-xl font-semibold text-gray-900 dark:text-[var(--color-lightmode)] mb-4">
            Development Toolkit
          </h3>
          <ul className="flex flex-wrap gap-3">
            {[
              "Git",
              "GitHub",
              "VS Code",
              "Cursor",
              "Postman",
              "REST Clients",
              "Figma",
              "Vercel",
            ].map((item, i) => (
              <li
                key={i}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                 text-gray-700 dark:text-gray-200 text-sm md:text-base 
                 hover:bg-[var(--color-highlight)] hover:text-white 
                 transition duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Skills & Qualifications */}
        <motion.div
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
        >
          <h3 className="text-xl font-semibold text-gray-900 dark:text-[var(--color-lightmode)] mb-4">
            Skills & Qualifications
          </h3>
          <ul className="flex flex-wrap gap-3">
            {[
              "Responsive Web Design",
              "API Integration",
              "Problem-Solving",
              "Debugging",
              "Agile & Remote Collaboration",
              "Proficient in English",
              "Strong Communication Skills",
            ].map((item, i) => (
              <li
                key={i}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                 text-gray-700 dark:text-gray-200 text-sm md:text-base 
                 hover:bg-[var(--color-highlight)] hover:text-white 
                 transition duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
