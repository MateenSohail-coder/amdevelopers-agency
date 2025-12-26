"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What industries does AM Developers specialize in?",
    answer:
      "We work across various sectors including FinTech, Healthcare, E-commerce, and SaaS. Our diverse experience allows us to bring cross-industry insights to every project.",
  },
  {
    question: "How long does a typical software project take?",
    answer:
      "Timelines vary based on complexity. A standard web application ranges from 8-12 weeks, while complex enterprise software can take 4-6 months. We provide detailed roadmaps during our initial consultation.",
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer:
      "Yes, AM Developers offers comprehensive maintenance packages. We ensure your systems remain secure, up-to-date, and optimized for performance long after deployment.",
  },
  {
    question: "How do you handle data security and privacy?",
    answer:
      "Security is core to our development process. We adhere to industry best practices (OWASP) and compliance standards (GDPR, HIPAA) to ensure your data is rigorously protected.",
  },
];

export default function KFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 md:px-20 bg-black relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
          FREQUENTLY ASKED
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-xl font-medium">{faq.question}</span>
                <span
                  className={`transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-45" : "rotate-0"
                  }`}
                >
                  <Plus />
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
