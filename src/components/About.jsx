import React from "react";
import { motion } from "framer-motion";
import { Code2, Rocket, Target } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20 transition-colors duration-300"
    >
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-lightmode text-center"
      >
        About Me
      </motion.h2>

      {/* Intro Text */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300 text-center"
      >
        I’m a frontend developer specializing in{" "}
        <span className="font-semibold text-highlight">
          high-converting MVP landing pages
        </span>{" "}
        for startups. My mission is simple: help founders validate their ideas
        fast, impress investors, and attract early users with modern, clean, and
        scalable UI.
      </motion.p>

      {/* Skills / Highlights */}
      <div className="mt-12 grid gap-8 md:grid-cols-3 max-w-5xl">
        {/* Card 1 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
        >
          <Code2 className="w-10 h-10 text-highlight mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-lightmode">
            Modern Tech
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            I use React, Next.js, Tailwind, and Framer Motion to deliver fast,
            responsive, and visually engaging landing pages.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
        >
          <Rocket className="w-10 h-10 text-highlight mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-lightmode">
            Startup Speed
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            I move fast without breaking things—helping founders launch MVPs and
            iterate quickly based on real user feedback.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
        >
          <Target className="w-10 h-10 text-highlight mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-lightmode">
            Conversion First
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Every design choice is made with one goal: to capture attention and
            drive signups, leads, or funding opportunities.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
