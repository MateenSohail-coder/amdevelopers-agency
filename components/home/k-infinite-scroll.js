"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const TECH_STACK = [
  "NEXT.JS",
  "REACT",
  "NODE.JS",
  "TYPESCRIPT",
  "PYTHON",
  "FLUTTER",
  "AWS",
  "DOCKER",
  "POSTGRESQL",
  "SWIFT",
  "KOTLIN",
];

export default function KInfiniteScroll() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create duplicate content for seamless loop
      const content = containerRef.current;
      const totalWidth = content.scrollWidth;

      gsap.to(content, {
        x: -totalWidth / 2,
        duration: 20,
        ease: "none",
        repeat: -1,
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={triggerRef}
      className="py-20 border-y border-white/5 bg-black overflow-hidden relative z-20"
    >
      <div
        ref={containerRef}
        className="flex whitespace-nowrap items-center w-max"
      >
        {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
          <div
            key={index}
            className="text-5xl md:text-9xl font-bold text-transparent bg-clip-text bg-linear-to-b from-white to-gray-600 stroke-white mx-4 md:mx-10 opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-default"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
          >
            {tech}
          </div>
        ))}
      </div>
    </section>
  );
}
