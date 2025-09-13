import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

export default function Contact() {
  return (
    <>
      <section
        id="contact"
        className="py-20 bg-[var(--color-lightmode)] dark:bg-[var(--color-darkmode)]"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-gray-900 dark:text-white"
          >
            Let’s work together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-gray-600 dark:text-gray-400"
          >
            Whether you’re building a new product or need help polishing your
            MVP, I’d love to hear from you.
          </motion.p>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 space-y-5"
            action="https://formspree.io/f/xandkngd"
            method="POST"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 px-4 py-3 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-[var(--color-highlight)] outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 px-4 py-3 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-[var(--color-highlight)] outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              name="message"
              className="w-full rounded-2xl border border-gray-300 dark:border-gray-700 px-4 py-3 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-[var(--color-highlight)] outline-none"
            ></textarea>
            <button
              type="submit"
              className="w-full rounded-2xl bg-[var(--color-highlight)] text-white font-semibold py-3 hover:opacity-90 transition"
            >
              Send Message
            </button>
          </motion.form>

          {/* Direct Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex justify-center gap-6"
          >
            <a
              href="mailto:aminafarah386@gmail.com"
              className="text-gray-600 dark:text-gray-400 hover:text-[var(--color-highlight)]"
            >
              <Mail size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/amina-farah-a5a2a736b/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-[var(--color-highlight)]"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/amina-dev36"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-[var(--color-highlight)]"
            >
              <Github size={24} />
            </a>
          </motion.div>
        </div>
        
        
      </section>
      <hr className="dark:text-lightmode" />
      <p className="text-center dark:text-lightmode py-5">© 2025 Amina Farah</p>
    </>
  );
}
