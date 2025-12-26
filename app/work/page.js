"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import KFooter from "@/components/layout/k-footer";

const projects = [
  { id: 1, title: "SYNTH GLO", category: "AI BRANDING", year: "2024" },
  { id: 2, title: "NEURAL NET", category: "WEB INFRASTRUCTURE", year: "2024" },
  { id: 3, title: "VOID WALKER", category: "IMMERSIVE 3D", year: "2023" },
  { id: 4, title: "ECHO CHAMBER", category: "GENERATIVE AUDIO", year: "2023" },
];

export default function Work() {
  return (
    <main className="bg-black min-h-screen pt-24 md:pt-32">
      <div className="px-6 md:px-20 max-w-7xl mx-auto mb-20 md:mb-32">
        <h1 className="text-4xl md:text-8xl font-bold mb-12 md:mb-24 tracking-tighter text-white">
          SELECTED_WORKS
        </h1>

        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {projects.map((project) => (
            <Link
              key={project.id}
              href="#"
              className="group block relative border-b border-white/10 pb-12 hover:border-white transition-colors duration-500"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between">
                <h2 className="text-4xl md:text-6xl font-bold group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-white group-hover:to-gray-500 transition-all">
                  {project.title}
                </h2>
                <div className="flex gap-4 mt-4 md:mt-0 font-mono text-gray-500 group-hover:text-white transition-colors">
                  <span>{project.category}</span>
                  <span>—</span>
                  <span>{project.year}</span>
                </div>
              </div>
              <motion.div
                className="absolute right-0 top-0 w-64 h-40 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-lg backdrop-blur-sm"
                initial={{ scale: 0.8, rotate: -5 }}
                whileHover={{ scale: 1, rotate: 0 }}
              >
                {/* Placeholder for project preview image */}
                <div className="w-full h-full flex items-center justify-center text-xs text-gray-500">
                  [PREVIEW_IMG]
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
      <KFooter />
    </main>
  );
}
