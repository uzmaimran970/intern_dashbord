"use client";
import { motion } from "framer-motion";
import { LayoutDashboard, Github, Linkedin, Home, Briefcase, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-6 glass-premium px-4 py-6 rounded-3xl border border-white/5"
    >
      <div className="w-9 h-9 bg-[#f97316] rounded-xl flex items-center justify-center mb-2">
        <LayoutDashboard className="w-5 h-5 text-white" />
      </div>

      <div className="w-[1px] h-4 bg-white/10" />

      {[
        { href: "#", icon: Home, label: "Home" },
        { href: "#projects", icon: Briefcase, label: "Tasks" },
        { href: "#contact", icon: Mail, label: "Contact" },
      ].map(({ href, icon: Icon, label }) => (
        <a key={label} href={href} title={label}
          className="p-2 text-gray-400 hover:text-[#f97316] transition-colors group relative"
        >
          <Icon className="w-5 h-5" />
          <span className="absolute left-12 bg-black/80 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">
            {label}
          </span>
        </a>
      ))}

      <div className="w-[1px] h-4 bg-white/10" />

      <a href="https://github.com/uzmaimran970" target="_blank">
        <Github className="w-4 h-4 text-gray-400 hover:text-[#f97316] transition-colors" />
      </a>
      <a href="https://www.linkedin.com/in/uzma-imranofficial/" target="_blank">
        <Linkedin className="w-4 h-4 text-gray-400 hover:text-[#f97316] transition-colors" />
      </a>
    </motion.nav>
  );
}