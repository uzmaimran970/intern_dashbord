"use client";
import { motion } from "framer-motion";
import { Project } from "@/lib/data";
import TaskSubmissionLinks from "@/components/TaskSubmissionLinks";

export default function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5 }}
      className="relative flex flex-col h-full group rounded-[2rem] overflow-hidden border border-white/5 hover:border-[#f97316]/40 transition-all duration-500"
      style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)" }}
    >
      {/* Glowing corner */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#f97316]/10 blur-[80px] rounded-full group-hover:bg-[#f97316]/20 transition-all duration-700" />

      {/* Task number badge — top left corner */}
      <div className="absolute top-5 left-5 w-10 h-10 bg-[#f97316] rounded-xl flex items-center justify-center font-black text-white text-sm shadow-lg shadow-[#f97316]/30 z-10">
        {project.id}
      </div>

      {/* Status badge — top right */}
      <div className="absolute top-5 right-5 flex items-center gap-1.5 px-3 py-1.5 bg-[#f97316]/10 border border-[#f97316]/20 rounded-full z-10">
        <div className="w-1.5 h-1.5 bg-[#f97316] rounded-full animate-pulse" />
        <span className="text-[9px] font-black text-[#fdba74] uppercase tracking-[0.2em]">
          {project.status}
        </span>
      </div>

      <div className="p-7 pt-20 flex flex-col flex-grow relative z-10">

        {/* Icon */}
        <div className="w-12 h-12 bg-[#f97316]/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#f97316]/20 transition-all">
          <Icon className="w-6 h-6 text-[#f97316]" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-black mb-3 text-white group-hover:text-[#fdba74] transition-colors tracking-tight leading-tight">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-gray-500 mb-6 text-sm leading-relaxed line-clamp-3 flex-grow">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span key={tech}
              className="text-[10px] font-bold px-3 py-1.5 rounded-lg text-gray-400 border border-white/5 bg-white/3 hover:text-[#fdba74] hover:border-[#f97316]/30 transition-all">
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <TaskSubmissionLinks project={project} taskNumber={project.id} />
      </div>
    </motion.div>
  );
}