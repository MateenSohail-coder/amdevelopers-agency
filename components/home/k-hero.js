"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function KHero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Split text simulation (simpler than plugin)
    const chars = textRef.current.innerText.split("");
    // In a real scenario with Plugin we'd use SplitText.
    // For now, we animate the block or lines.

    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.8, filter: "blur(10px)" },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5 }
    )
      .fromTo(
        textRef.current,
        {
          y: 100,
          opacity: 0,
          clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
        },
        {
          y: 0,
          opacity: 1,
          clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
          duration: 1.5,
        },
        "-=1"
      )
      .fromTo(
        subRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=1"
      )
      .fromTo(
        btnRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8 },
        "-=0.5"
      );
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-20 overflow-hidden"
    >
      <div className="max-w-5xl z-20">
        <div ref={logoRef} className="mb-8 relative w-32 h-32 md:w-48 md:h-48">
          <Image
            src="/logoam.png"
            alt="AM Dev Logo"
            fill
            className="object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            priority
          />
        </div>

        <h1
          ref={textRef}
          className="text-4xl sm:text-6xl md:text-9xl font-bold tracking-tighter leading-none mb-8 bg-clip-text text-transparent bg-linear-to-b from-white to-gray-600"
        >
          DIGITAL <br /> SOLUTIONS.
        </h1>

        <p
          ref={subRef}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12 font-light tracking-wide"
        >
          We build robust digital ecosystems. Elevating brands through
          cutting-edge web, mobile, and software engineering.
        </p>

        <Link href="/contact">
          <div ref={btnRef}>
            <button className="group relative px-8 py-4 bg-white text-black rounded-full font-bold tracking-wide overflow-hidden hover:scale-105 transition-transform duration-300">
              <span className="relative z-10 flex items-center gap-2">
                START PROJECT{" "}
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
              <div className="absolute inset-0 bg-gray-200 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>
        </Link>
      </div>

      {/* Decorative Grid or Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[100px_100px] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_70%)] pointer-events-none"></div>
    </section>
  );
}
