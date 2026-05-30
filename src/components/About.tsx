"use client";
import { motion } from "framer-motion";
import { Target, Rocket, Heart, User } from "lucide-react";

export default function About() {
  const highlights = [
    { icon: Target, title: "Mission", text: "To build smart, scalable digital solutions by combining web development, AI agents, and creative content strategies." },
    { icon: Rocket, title: "Vision", text: "Becoming a leading voice in AI-powered web development and digital marketing innovation." },
    { icon: Heart, title: "Values", text: "Creativity, consistency, and delivering real impact through every project and piece of content." },
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16">
        <span className="text-[#f97316] font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">About Me</span>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Who is Uzma?</h2>
        <div className="w-20 h-1.5 bg-[#f97316] rounded-full mx-auto mb-8" />
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          A <span className="text-white font-bold">Web Developer & Agentic AI Developer</span> at Nexe-Agent, bridging clean engineering with intelligent automation — plus a creative edge in{" "}
          <span className="text-[#fdba74] font-bold">Digital Marketing</span> and{" "}
          <span className="text-[#fdba74] font-bold">Content Creation</span>.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {highlights.map((item, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass-card p-8 rounded-3xl border border-white/5 text-center">
            <div className="w-14 h-14 bg-[#f97316]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <item.icon className="w-7 h-7 text-[#f97316]" />
            </div>
            <h4 className="text-white font-black text-lg uppercase tracking-widest mb-3">{item.title}</h4>
            <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}