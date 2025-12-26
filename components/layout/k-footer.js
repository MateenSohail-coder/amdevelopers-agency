"use client";

import Link from "next/link";
import Image from "next/image";
import { Twitter, Linkedin, Instagram, Github, ArrowRight } from "lucide-react";

export default function KFooter() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-12 px-6 md:px-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="mb-8 relative w-24 h-24">
              <Image
                src="/logoam.png"
                alt="AM Dev Logo"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              We build robust digital ecosystems. Elevating brands through
              cutting-edge web, mobile, and software engineering.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Twitter size={18} />
              </Link>
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Linkedin size={18} />
              </Link>
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Instagram size={18} />
              </Link>
              <Link
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Github size={18} />
              </Link>
            </div>
          </div>

          {/* Services Column - NEW */}
          <div>
            <h3 className="text-white font-bold mb-6 tracking-widest text-sm">
              SERVICES
            </h3>
            <ul className="space-y-4 text-gray-500 font-mono text-sm">
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Web Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Software Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  Cyber Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="text-white font-bold mb-6 tracking-widest text-sm">
              SITEMAP
            </h3>
            <ul className="space-y-4 text-gray-500 font-mono text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  HOME
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  ABOUT
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white transition-colors"
                >
                  SERVICES
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="hover:text-white transition-colors"
                >
                  WORK
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  CONTACT
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Contact Column */}
          <div>
            <h3 className="text-white font-bold mb-6 tracking-widest text-sm">
              CONTACT
            </h3>
            <ul className="space-y-4 text-gray-500 font-mono text-sm">
              <li>
                <a
                  href="mailto:contact@amdev.co"
                  className="hover:text-white transition-colors"
                >
                  contact@amdev.co
                </a>
              </li>
              <li>
                <span>San Francisco, CA</span>
              </li>
              <li className="pt-4">
                <Link href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-700 font-mono">
          <p>
            © {new Date().getFullYear()} AM DEVELOPERS. ALL RIGHTS RESERVED.
          </p>
          <p className="mt-4 md:mt-0">DESIGNED FOR THE FUTURE.</p>
        </div>
      </div>
    </footer>
  );
}
