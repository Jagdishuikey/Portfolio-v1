"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Rocket } from "lucide-react";
import { TIMELINE_ITEMS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Experience() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Briefcase":
        return <Briefcase size={18} className="text-blue-400" />;
      case "GraduationCap":
        return <GraduationCap size={18} className="text-purple-400" />;
      case "Award":
        return <Award size={18} className="text-cyan-400" />;
      default:
        return <Rocket size={18} className="text-indigo-400" />;
    }
  };

  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute top-[20%] left-[10%] w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] -z-10 animate-pulse-glow" />

      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Experience & Journey" subtitle="My Career Path" />

        {/* Vertical Timeline container */}
        <div className="relative border-l-2 border-border/80 ml-4 md:ml-32 py-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {TIMELINE_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                variants={staggerItem}
                className="relative pl-8 md:pl-12 group"
              >
                {/* Timeline node point */}
                <div className="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full border-2 border-border bg-bg-primary flex items-center justify-center group-hover:border-blue-500 transition-colors duration-300 z-10">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                </div>

                {/* Left Side: Date timeline label (Desktop only) */}
                <div className="hidden md:block absolute -left-[145px] top-1.5 w-28 text-right">
                  <span className="font-mono text-xs font-bold text-blue-500 tracking-wider">
                    {item.date}
                  </span>
                </div>

                {/* Main Card Content */}
                <div className="p-6 rounded-2xl border border-border bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300 relative">
                  {/* Date label (Mobile only) */}
                  <span className="block md:hidden font-mono text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-2">
                    {item.date}
                  </span>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-white/5 border border-border">
                      {getIcon(item.icon)}
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-white leading-tight">
                        {item.title}
                      </h3>
                      <span className="text-xs text-text-secondary font-medium">
                        {item.organization}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>

                  {/* Skills badges */}
                  {item.skills && (
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-white/5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
