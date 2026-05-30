"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, UserCheck, Download, Copy, CheckCircle, ExternalLink } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("uzma06464@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden mesh-gradient">
      
      {/* Background circles - BARA */}
      <div className="absolute -top-20 -left-20 w-[700px] h-[700px] bg-[#f97316]/10 rounded-full blur-[80px]" />
<div className="absolute -bottom-20 -right-20 w-[800px] h-[800px] bg-[#ea580c]/10 rounded-full blur-[80px]" />
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center mb-8">
          <span className="px-4 py-1.5 glass border border-[#f97316]/20 rounded-full text-[#fdba74] text-[10px] font-black uppercase tracking-[0.3em] inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse" />
            Nexe-Agent Internship • May 2026
          </span>
        </motion.div>

        {/* Photo */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="flex justify-center mb-8">
          <div className="relative w-52 h-52 rounded-full overflow-hidden border-4 border-[#f97316]/30 glass-premium">
            <Image src="/laptop girl.png" alt="Uzma" fill className="object-cover" />
            <div className="absolute -bottom-1 -right-1 bg-[#f97316] p-2 rounded-full border-2 border-[#050505]">
              <UserCheck className="w-4 h-4 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-7xl md:text-9xl font-black mb-2 text-gradient-primary tracking-tighter leading-none">
          Uzma
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="text-gray-400 text-sm mb-1 font-mono">
          Student ID: <span className="text-[#fdba74] font-bold">NXAB100242</span>
        </motion.p>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="text-white font-bold text-lg mb-8">
          Web Developer & Agentic AI Developer
        </motion.p>

        {/* Info pills */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-10">
          <button onClick={copyEmail}
            className="flex items-center gap-2 px-4 py-2 glass-premium rounded-xl text-xs text-gray-300 hover:text-white border border-white/5 transition-all">
            <Mail className="w-3.5 h-3.5 text-[#f97316]" />
            uzma06464@gmail.com
            {copied ? <CheckCircle className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5 text-gray-500" />}
          </button>
          <div className="flex items-center gap-2 px-4 py-2 glass-premium rounded-xl text-xs text-gray-300 border border-white/5">
            <MapPin className="w-3.5 h-3.5 text-[#f97316]" />
            Karachi, Pakistan
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4">
          <a href="/resume.jpeg"
            className="flex items-center gap-2 px-8 py-4 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-2xl font-bold text-sm transition-all hover:scale-105 shadow-2xl shadow-[#f97316]/20">
            <Download className="w-4 h-4" />
            Download CV
          </a>
          <a href="#projects"
            className="flex items-center gap-2 px-8 py-4 glass-premium border border-white/10 hover:border-white/20 text-white rounded-2xl font-bold text-sm transition-all">
            Explore Tasks
            <ExternalLink className="w-4 h-4 opacity-50" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}