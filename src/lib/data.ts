import { Globe, Layout, ShoppingCart, User, MessageSquare, Cpu } from "lucide-react";

export interface Project {
  id: number;
  name: string;
  description: string;
  techStack: string[];
  status: "Completed" | "In Progress";
  icon: any;
  githubUrl?: string;
  vercelUrl?: string;
  screenshot?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Portfolio Website with Contact Backend",
    description: "A high-performance personal brand architecture featuring a serverless contact backend, automated email notifications, and real-time database synchronization.",
    techStack: ["Next.js 15", "MongoDB", "Framer Motion", "Resend API"],
    status: "Completed",
    icon: User,
    githubUrl: "https://github.com/uzmaimran970/intern_portfolio_task",
    vercelUrl: "https://intern-portfolio-task-nsh4.vercel.app/",
  },
  {
    id: 2,
    name: "Authentication-Based To-Do App",
    description: "Secure task orchestration platform utilizing JWT-based stateless authentication, complex CRUD operations, and persistent state management for seamless productivity.",
    techStack: ["React", "Express.js", "JWT", "PostgreSQL", "Tailwind"],
    status: "Completed",
    icon: Layout,
    githubUrl: "https://github.com/uzmaimran970/intern_task_2",
    vercelUrl: "https://intern-task-2-seven.vercel.app/",
  },
  {
    id: 3,
    name: "Blog Platform with Admin Panel",
    description: "Sophisticated content management system featuring a custom Rich Text Editor, dynamic SEO-optimized routing, and a multi-role administrative dashboard.",
    techStack: ["Next.js", "Prisma ORM", "TipTap", "Shadcn UI"],
    status: "Completed",
    icon: MessageSquare,
    githubUrl: "https://github.com/uzmaimran970/intern_task_3",
    screenshot: "/screenshots/task3.png",
  },
  {
    id: 4,
    name: "E-Commerce Website",
    description: "Scalable e-commerce engine integrated with Stripe for secure global transactions, featuring real-time inventory tracking and customer order analytics.",
    techStack: ["Next.js", "Stripe SDK", "Redux Toolkit", "Cloudinary"],
    status: "Completed",
    icon: ShoppingCart,
    githubUrl: "https://github.com/uzmaimran970/intern_task_4",
    vercelUrl: "https://intern-task-4.vercel.app/",
  },
  {
    id: 5,
    name: "SaaS Dashboard",
    description: "Role-based intelligence dashboard with high-fidelity data visualizations, interactive activity logs, and granular permission management for SaaS environments.",
    techStack: ["Next.js", "Recharts", "NextAuth.js", "Zustand"],
    status: "Completed",
    icon: Globe,
    githubUrl: "https://github.com/uzmaimran970/intern_task_5",
    screenshot: "/screenshots/task5.png",
  },
  {
    id: 6,
    name: "AI-Integrated Web App",
    description: "Advanced AI application leveraging LLMs to perform deep semantic analysis of PDF resumes, providing data-driven scores and improvement recommendations.",
    techStack: ["Next.js", "Gemini AI", "PDF-parse", "Tailwind"],
    status: "Completed",
    icon: Cpu,
    githubUrl: "https://github.com/uzmaimran970/intern_task_6",
    vercelUrl: "https://intern-task-6.vercel.app/",
  },
];