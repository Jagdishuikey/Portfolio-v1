"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS, SKILL_CATEGORIES } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute top-[20%] left-0 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Skills & Tech Stack" subtitle="My Toolbox" />

        {/* Filter Categories Tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-xs sm:text-sm font-medium rounded-full border transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 border-transparent text-white shadow-glow-blue"
                  : "bg-white/5 border-border hover:bg-white/10 text-text-secondary hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <GlassCard className="p-5 flex flex-col items-center justify-center gap-4 hover:shadow-glow-blue border border-border group relative">
                  {/* Technology Icon */}
                  <span className="text-3xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.15)] group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </span>

                  {/* Tech Name */}
                  <span className="text-sm font-semibold tracking-tight text-white font-heading">
                    {skill.name}
                  </span>

                  {/* Animated Circular Progress Meter */}
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        className="stroke-white/5"
                        strokeWidth="3.5"
                        fill="transparent"
                      />
                      <motion.circle
                        cx="24"
                        cy="24"
                        r="20"
                        className="stroke-blue-500"
                        strokeWidth="3.5"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 20}
                        initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
                        whileInView={{
                          strokeDashoffset:
                            2 * Math.PI * 20 * (1 - skill.proficiency / 100),
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="absolute text-[10px] font-mono text-text-secondary font-bold">
                      {skill.proficiency}%
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
