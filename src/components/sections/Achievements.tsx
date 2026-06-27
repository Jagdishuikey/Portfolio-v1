"use client";

import { motion } from "framer-motion";
import { Code2, FolderGit2, Building2, Layers } from "lucide-react";
import { ACHIEVEMENTS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Achievements() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="text-blue-400" size={28} />;
      case "FolderGit2":
        return <FolderGit2 className="text-purple-400" size={28} />;
      case "Building2":
        return <Building2 className="text-cyan-400" size={28} />;
      default:
        return <Layers className="text-indigo-400" size={28} />;
    }
  };

  return (
    <section className="section-padding relative bg-bg-secondary/40">
      <div className="absolute top-[30%] right-[10%] w-80 h-80 rounded-full bg-purple-500/5 blur-[120px] -z-10 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Milestones & Impact" subtitle="Achievements" />

        {/* Statistic Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {ACHIEVEMENTS.map((ach) => (
            <motion.div key={ach.id} variants={staggerItem}>
              <GlassCard className="p-8 flex flex-col items-center text-center gap-4 border border-border/80 hover:shadow-glow-blue transition-all duration-300">
                {/* Achievement Icon */}
                <div className="p-4 rounded-full bg-white/5 border border-border flex items-center justify-center">
                  {getIcon(ach.icon)}
                </div>

                {/* Animated Stat Value */}
                <span className="font-heading text-4xl sm:text-5xl font-black text-white tracking-tight">
                  <AnimatedCounter value={ach.value} suffix={ach.suffix} />
                </span>

                {/* Label */}
                <span className="text-xs font-semibold text-text-secondary tracking-widest uppercase">
                  {ach.label}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
