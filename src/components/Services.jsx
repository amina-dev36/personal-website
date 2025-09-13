import React from "react";
import { motion } from "framer-motion";
import { Rocket, Layout, Zap } from "lucide-react";

const services = [
  {
    icon: <Rocket className="w-7 h-7 text-[var(--color-highlight)]" />,
    title: "MVP Landing Pages",
    description:
      "I craft fast, beautiful landing pages that help founders validate their startup ideas quickly.",
  },
  {
    icon: <Layout className="w-7 h-7 text-[var(--color-highlight)]" />,
    title: "Startup Dashboards",
    description:
      "I build intuitive dashboards with React, Next.js, and Tailwind — making data easy to understand.",
  },
  {
    icon: <Zap className="w-7 h-7 text-[var(--color-highlight)]" />,
    title: "Rapid Prototyping",
    description:
      "I turn ideas into working prototypes in days, not months — helping you launch and iterate fast.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="min-h-screen flex flex-col justify-center px-6 py-20 max-w-4xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-center text-gray-900 dark:text-[var(--color-lightmode)]"
      >
        Services I Offer
      </motion.h2>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4 outline-1 outline-highlight p-4 md:p-8 rounded-xl shadow-md hover:shadow-xl"
          >
            <div className="flex-shrink-0">{service.icon}</div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-[var(--color-lightmode)]">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
