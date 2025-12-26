"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import KFooter from "@/components/layout/k-footer";

export default function Contact() {
  const [formState, setFormState] = useState("idle"); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormState("success");
    }, 2000);
  };

  return (
    <main className="bg-black min-h-screen pt-24 md:pt-32">
      <div className="px-6 md:px-20 max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-20 mb-20 md:mb-32">
        {/* Left Info */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-8xl font-bold mb-8 md:mb-12 tracking-tighter text-white">
            INITIATE PROTOCOL.
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8 md:mb-12 max-w-md">
            Ready to transcend traditional limits? Transmit your data. Our
            neural networks are listening.
          </p>

          <div className="space-y-4 font-mono text-sm text-gray-500">
            <p>BASE: SILICON VALLEY, CA</p>
            <p>LAT: 37.7749° N, LONG: 122.4194° W</p>
            <p>ENCRYPTION: SHIELD-9</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="md:w-1/2 bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10">
          {formState === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-20"
            >
              <CheckCircle size={64} className="text-white mb-6" />
              <h3 className="text-3xl font-bold mb-2">TRANSMISSION RECEIVED</h3>
              <p className="text-gray-400">
                Our agents will analyze your request within 24 cycles.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="group relative">
                <input
                  type="text"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-white transition-colors peer"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-500 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-white pointer-events-none">
                  ENTITY NAME
                </label>
              </div>

              <div className="group relative">
                <input
                  type="email"
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-white transition-colors peer"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-gray-500 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-white pointer-events-none">
                  DIGITAL CONTACT
                </label>
              </div>

              <div className="group relative">
                <textarea
                  required
                  rows="4"
                  className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-white transition-colors peer resize-none"
                  placeholder=" "
                ></textarea>
                <label className="absolute left-0 top-4 text-gray-500 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-white peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-white pointer-events-none">
                  PROJECT SCOPE
                </label>
              </div>

              <button
                type="submit"
                disabled={formState === "submitting"}
                className="w-full bg-white text-black font-bold py-4 rounded-full hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group"
              >
                {formState === "submitting" ? (
                  "TRANSMITTING..."
                ) : (
                  <>
                    SEND SIGNAL{" "}
                    <Send
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
      <KFooter />
    </main>
  );
}
