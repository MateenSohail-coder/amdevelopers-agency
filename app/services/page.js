"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Network,
  Zap,
  Globe,
  Shield,
  Database,
} from "lucide-react";
import KFooter from "@/components/layout/k-footer";

const servicesList = [
  {
    icon: Globe,
    title: "WEB DEVELOPMENT",
    description:
      "We build pixel-perfect, responsive, and performant websites. From landing pages to complex web applications, our code is clean, semantic, and SEO-optimized.",
    features: [
      "Next.js & React",
      "E-Commerce Solutions",
      "Progressive Web Apps",
    ],
  },
  {
    icon: Cpu, // Using CPU as a placeholder for App/Device
    title: "MOBILE APP DEVELOPMENT",
    description:
      "Native and cross-platform mobile applications that provide seamless user experiences. We prioritize performance and intuitive design.",
    features: [
      "iOS & Android",
      "React Native / Flutter",
      "App Store Optimization",
    ],
  },
  {
    icon: Database,
    title: "CUSTOM SOFTWARE",
    description:
      "Tailored software solutions to solve your specific business challenges. We architect scalable systems that grow with your company.",
    features: [
      "Enterprise Software",
      "CRM & ERP Systems",
      "Cloud Infrastructure",
    ],
  },
  {
    icon: Zap,
    title: "DIGITAL MARKETING",
    description:
      "Strategies that drive results. We help you reach your target audience and convert leads into loyal customers through data-driven campaigns.",
    features: [
      "SEO & content Strategy",
      "Social Media Growth",
      "PPC Advertising",
    ],
  },
  {
    icon: Shield,
    title: "CYBER SECURITY",
    description:
      "Protecting your digital assets is our priority. We implement robust security protocols to safeguard your data and infrastructure.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Compliance Management",
    ],
  },
  {
    icon: Network,
    title: "DEVOPS & CLOUD",
    description:
      "Streamlining your development lifecycle and infrastructure management with modern DevOps practices and cloud solutions.",
    features: [
      "CI/CD Pipelines",
      "AWS / Azure / GCP",
      "Infrastructure as Code",
    ],
  },
];

export default function Services() {
  return (
    <main className="bg-black min-h-screen pt-24 md:pt-32">
      <div className="px-6 md:px-20 max-w-7xl mx-auto mb-20 md:mb-32">
        <h1 className="text-4xl md:text-8xl font-bold mb-8 md:mb-12 tracking-tighter text-white">
          CORE PROTOCOLS.
        </h1>
        <p className="text-xl text-gray-400 mb-20 max-w-3xl leading-relaxed">
          Our service suite is designed to elevate your digital presence from
          standard to sentient. We don't just write code; we architect
          intelligence.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 border border-white/10 hover:border-white/30 bg-white/5 rounded-2xl transition-all duration-300 hover:bg-white/10"
              >
                <div className="mb-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-gray-500 font-mono"
                    >
                      <div className="w-1 h-1 bg-white rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2 text-white font-bold text-sm tracking-widest group-hover:gap-4 transition-all">
                  DEPLOY <ArrowUpRight size={16} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <KFooter />
    </main>
  );
}
