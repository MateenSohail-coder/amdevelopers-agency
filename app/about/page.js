"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import KFooter from "@/components/layout/k-footer";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-black min-h-screen pt-32" ref={containerRef}>
      <div className="px-6 md:px-20 max-w-5xl mx-auto mb-32">
        <h1 className="text-5xl md:text-8xl font-bold mb-12 tracking-tighter text-white">
          WE ARE THE ARCHITECTS.
        </h1>
        <div
          ref={textRef}
          className="space-y-8 text-xl md:text-2xl text-gray-400 font-light leading-relaxed"
        >
          <p>
            In a digital-first world, your technology defines your success. We
            build the systems that power modern enterprises.
          </p>
          <p>
            We don't just write code; we architect solutions. From complex web
            platforms to intuitive mobile applications, every line of code is
            crafted with purpose, precision, and performance in mind.
          </p>
          <p>
            Our team is a collective of expert engineers, designers, and
            strategists. We work in unison to convert your vision into robust,
            scalable software that drives real business growth.
          </p>
        </div>
      </div>

      <div className="h-[60vh] flex items-center justify-center relative w-full overflow-hidden">
        <Image
          src="/about.avif"
          alt="About AM Developers"
          fill
          className="object-cover opacity-60 hover:scale-105 transition-transform duration-1000"
        />
      </div>

      <KFooter />
    </main>
  );
}
