"use client";

import { Github, ExternalLink, ImageIcon } from "lucide-react";
import { Project } from "@/lib/data";

type Props = {
  project: Project;
  taskNumber: number;
};

export default function TaskSubmissionLinks({ project, taskNumber }: Props) {
  return (
    <div className="pt-6 border-t border-white/5 space-y-4 relative z-10">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#00838d]">
          Submission Links
        </p>
        <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-white/5 text-gray-500 border border-white/5">
          Task {taskNumber}
        </span>
      </div>

      {/* GitHub Link */}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#00838d]/40 hover:bg-[#00838d]/10 transition-all group"
        >
          <Github className="w-4 h-4 text-gray-400 group-hover:text-[#00f2fe] shrink-0" />
          <span className="text-xs text-gray-400 group-hover:text-white font-medium truncate flex-1">
            GitHub Repository
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-gray-600 group-hover:text-[#00f2fe] shrink-0" />
        </a>
      )}

      {/* Vercel Link */}
      {project.vercelUrl && (
        <a
          href={project.vercelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#00838d]/40 hover:bg-[#00838d]/10 transition-all group"
        >
          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#00f2fe] shrink-0" />
          <span className="text-xs text-gray-400 group-hover:text-white font-medium truncate flex-1">
            Live Demo
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-gray-600 group-hover:text-[#00f2fe] shrink-0" />
        </a>
      )}

      {/* Screenshot (when no Vercel link) */}
      {!project.vercelUrl && project.screenshot && (
        <div className="rounded-xl overflow-hidden border border-white/10">
          <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border-b border-white/5">
            <ImageIcon className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">
              Preview
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.screenshot}
            alt={`Task ${taskNumber} preview`}
            className="w-full h-36 object-cover object-top"
          />
        </div>
      )}
    </div>
  );
}