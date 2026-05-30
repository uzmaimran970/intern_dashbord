"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, MessageSquare, Mail, MapPin, Github, Linkedin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-center mb-16">
        <span className="text-[#f97316] font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Contact</span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Get In Touch</h2>
        <div className="w-20 h-1.5 bg-[#f97316] rounded-full mx-auto mt-6" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* Left — Info */}
        <div className="space-y-6">
          <p className="text-gray-400 text-lg leading-relaxed">Have a question or want to collaborate? Drop a message!</p>
          
          <div className="space-y-4">
            {[
              { icon: Mail, text: "uzma06464@gmail.com" },
              { icon: MapPin, text: "Karachi, Pakistan" },
              { icon: Github, text: "github.com/uzmaimran970" },
              { icon: Linkedin, text: "linkedin.com/in/uzma-imranofficial" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-4 glass-premium px-5 py-4 rounded-2xl border border-white/5">
                <Icon className="w-5 h-5 text-[#f97316] shrink-0" />
                <span className="text-gray-300 text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Form */}
        <div className="glass-premium p-8 rounded-3xl border border-white/5 relative overflow-hidden">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1 block mb-2">Full Name</label>
              <input required type="text" placeholder="Your name"
                value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-3.5 glass border border-white/5 rounded-xl text-white placeholder:text-gray-700 focus:outline-none focus:border-[#f97316]/40 transition-all text-sm" />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1 block mb-2">Email</label>
              <input required type="email" placeholder="your@email.com"
                value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-5 py-3.5 glass border border-white/5 rounded-xl text-white placeholder:text-gray-700 focus:outline-none focus:border-[#f97316]/40 transition-all text-sm" />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1 block mb-2">Message</label>
              <textarea required rows={4} placeholder="Your message..."
                value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-5 py-3.5 glass border border-white/5 rounded-xl text-white placeholder:text-gray-700 focus:outline-none focus:border-[#f97316]/40 transition-all text-sm resize-none" />
            </div>
            <button disabled={isSubmitting} type="submit"
              className="w-full py-4 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-xl font-black text-xs uppercase tracking-[0.3em] transition-all hover:scale-[1.01] disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl shadow-[#f97316]/20">
              {isSubmitting ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send className="w-4 h-4" /> Send Message</>}
            </button>
          </form>

          <AnimatePresence>
            {isSuccess && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 glass-premium flex flex-col items-center justify-center text-center p-10 bg-[#050505]/95 rounded-3xl">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-black text-white mb-2">Message Sent! 🎉</h3>
                <p className="text-gray-500 text-sm max-w-xs">I'll get back to you within 24 hours.</p>
                <button onClick={() => setIsSuccess(false)} className="mt-6 text-[10px] font-black uppercase tracking-widest text-[#f97316] hover:text-[#fdba74] transition-colors">
                  Send another
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}