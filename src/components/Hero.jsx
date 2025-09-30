import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import myPhoto from "../assets/my-photo.jpg";

const Hero = () => {
  return (
    <div
      className="min-h-screen flex flex-col sm:flex-row justify-center items-center text-center px-6 sm:px-12 sm:gap-15 md:gap-20 sm:pt-10 transition-colors duration-300"
      id="home"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: {
            opacity: { duration: 0.6, delay: 0.2 },
            scale: { duration: 0.6, delay: 0.2 },
          },
        }}
        whileHover={{
          scale: 1.05,
          transition: {
            duration: 0.3,
          },
        }}
        className="mb-5 md:flex-1"
      >
        <img
          src={myPhoto}
          alt="developer photo"
          className="rounded-full h-40 md:h-60 object-cover shadow-lg "
        />
      </motion.div>
      {/* Hero Text */}
      <div className="flex flex-col items-start px-2 justify-center md:flex-2 ">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 max-w-2xl text-xl md:text-2xl md:mb-2  dark:text-gray-100 text-gray-900 font-semibold"
        >
          Hi, I'm Amina Farah 👋
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-lightmode text-start"
        >
          Frontend Developer <br />
          <span className="text-highlight">crafting responsive web apps</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-gray-600 dark:text-gray-300 text-start"
        >
          Passionate about building fast, accessible, and user-friendly websites
          using React, Next.js, Tailwind CSS, and modern JavaScript. I’m eager
          to bring value as a frontend developer and collaborate on impactful
          projects.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8 flex gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-highlight text-lightmode font-semibold flex items-center gap-2  transition group"
          >
            See My Work{" "}
            <ArrowRight
              size={18}
              className="transform transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <a
            href="/resume.pdf"
            download="Amina_Farah_Resume.pdf"
            className="px-6 py-3 rounded-full border border-gray-800 dark:border-lightmode text-gray-700 dark:text-gray-200 font-semibold transition"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
