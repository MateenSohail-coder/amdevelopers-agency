"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, Briefcase, Mail, Menu, X, Cpu } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: User },
  { name: "Services", href: "/services", icon: Cpu },
  { name: "Work", href: "/work", icon: Briefcase },
  { name: "Contact", href: "/contact", icon: Mail },
];

export default function KNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const pathname = usePathname();

  const toggleNav = () => setIsOpen(!isOpen);

  // Close navbar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target) && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isOpen]);

  // Close navbar on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleNav();
        }}
        className="fixed top-6 left-6 z-[60] p-3 bg-black/50 backdrop-blur-md rounded-full border border-white/20 md:hidden hover:bg-white/10 transition-colors"
        aria-label="Toggle Menu"
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <Menu size={24} className="text-white" />
        )}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Vertical Navbar */}
      <nav
        ref={navRef}
        className={clsx(
          "fixed left-0 top-0 h-screen w-64 md:w-24 bg-black/95 backdrop-blur-2xl border-r border-white/10 z-50 flex flex-col items-center py-10 transition-transform duration-500 ease-in-out md:translate-x-0",
          isOpen
            ? "translate-x-0 shadow-[0_0_50px_rgba(255,255,255,0.1)]"
            : "-translate-x-full"
        )}
      >
        {/* Logo / Brand */}
        <div className="mb-12">
          <div className="w-10 h-10 bg-white rounded-full mx-auto animate-pulse shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
        </div>

        {/* Links */}
        <div className="flex-1 flex flex-col gap-6 w-full px-6 md:px-0 items-start md:items-center">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  "relative group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 w-full md:w-auto md:justify-center z-50",
                  isActive
                    ? "bg-white/20 text-white shadow-inner"
                    : "text-gray-500 hover:text-white hover:bg-white/5"
                )}
                aria-label={item.name}
              >
                <Icon size={24} strokeWidth={1.5} />

                {/* Text Label - Visible on Mobile, Hidden on Desktop */}
                <span className="md:hidden text-sm font-bold tracking-wider">
                  {item.name}
                </span>

                {/* Tooltip - Desktop Only */}
                <span className="hidden md:block absolute left-full ml-4 bg-white/10 backdrop-blur-md border border-white/10 text-white px-3 py-1.5 rounded-lg text-sm font-bold opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-[100] shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  {item.name}
                  {/* Arrow */}
                  <span className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-white/10 border-l border-b border-white/10 transform rotate-45"></span>
                </span>

                {/* Active Indicator - Desktop */}
                {isActive && (
                  <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-white rounded-r-full shadow-[0_0_10px_white]"></span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Bottom Social or Info */}
        <div className="mt-auto text-xs text-gray-600 font-mono -rotate-90 whitespace-nowrap mb-8">
          AM Developers
        </div>
      </nav>
    </>
  );
}
