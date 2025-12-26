"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Service Data
const services = [
  {
    title: "WEB DEVELOPMENT",
    description:
      "Building scalable, high-performance web applications with modern technologies.",
  },
  {
    title: "MOBILE APPLICATIONS",
    description:
      "Crafting intuitive and robust mobile experiences for iOS and Android platforms.",
  },
  {
    title: "SOFTWARE SOLUTIONS",
    description:
      "Custom software architecture designed to streamline and automate your business operations.",
  },
  {
    title: "DIGITAL MARKETING",
    description:
      "Data-driven marketing strategies to maximize your reach and accelerate growth.",
  },
];

function ServiceCard({ title, description, index }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className="group relative border border-white/10 bg-black p-8 hover:border-white/30 transition-colors duration-500 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.1),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="text-sm font-mono text-gray-500 mb-4">
            0{index + 1}
          </div>
          <h3 className="text-2xl font-bold mb-4">{title}</h3>
          <p className="text-gray-400 group-hover:text-gray-200 transition-colors">
            {description}
          </p>
        </div>
        <div className="mt-8 flex justify-end">
          <ArrowUpRight className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
        </div>
      </div>
    </div>
  );
}

export default function KServices() {
  return (
    <section className="py-24 px-6 md:px-20 bg-black relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 border-b border-white/10 pb-8">
          OUR CAPABILITIES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href="/services"
            className="group relative px-8 py-3 bg-white/5 border border-white/10 rounded-full overflow-hidden hover:bg-white/10 transition-colors"
          >
            <span className="relative z-10 flex items-center gap-2 text-sm font-bold tracking-widest text-white">
              VIEW ALL PROTOCOLS{" "}
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
