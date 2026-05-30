"use client";
import { motion } from "framer-motion";
import { Code2, Cpu, Database, Globe, Layout, Megaphone, Bot, PenTool } from "lucide-react";

const skills = [
  { name: "Web Development", icon: Layout, level: "92%" },
  { name: "React / Next.js", icon: Code2, level: "90%" },
  { name: "Agentic AI", icon: Bot, level: "88%" },
  { name: "TypeScript", icon: Cpu, level: "85%" },
  { name: "Digital Marketing", icon: Megaphone, level: "90%" },
  { name: "Content Creation", icon: PenTool, level: "93%" },
  { name: "API Integration", icon: Globe, level: "87%" },
  { name: "Database", icon: Database, level: "82%" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16">
        <span className="text-[#f97316] font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Expertise</span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Technical Skills</h2>
        <div className="w-20 h-1.5 bg-[#f97316] rounded-full mx-auto mt-6" />
      </motion.div>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, i) => (
          <motion.div key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="flex items-center gap-3 px-6 py-4 glass-premium rounded-2xl border border-white/5 hover:border-[#f97316]/40 transition-all group cursor-default">
            <div className="p-2 bg-[#f97316]/10 rounded-xl group-hover:bg-[#f97316]/20 transition-all">
              <skill.icon className="w-5 h-5 text-[#fdba74]" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">{skill.name}</p>
              <p className="text-[#f97316] text-xs font-black">{skill.level}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}