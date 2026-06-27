"use client";

import { motion } from "framer-motion";
import { Monitor, Server, Database, Cloud } from "lucide-react";
import { PERSONAL_INFO, SPECIALTIES, ABOUT_STATS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function About() {
  const getSpecialtyIcon = (iconName: string) => {
    switch (iconName) {
      case "Monitor":
        return <Monitor className="text-blue-400" size={24} />;
      case "Server":
        return <Server className="text-purple-400" size={24} />;
      case "Database":
        return <Database className="text-cyan-400" size={24} />;
      default:
        return <Cloud className="text-indigo-400" size={24} />;
    }
  };

  return (
    <section id="about" className="section-padding relative">
      {/* Background radial glow */}
      <div className="absolute top-[30%] right-0 w-80 h-80 rounded-full bg-purple-500/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading title="About Me" subtitle="My Story & Expertise" />

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Side: Professional Graphic / Branding */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden group">
              {/* Animated outer frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-3xl p-[1px] -z-10 group-hover:opacity-100 transition-opacity" />
              
              {/* Graphic Block */}
              <div className="w-full h-full bg-[#111118]/80 backdrop-blur-md rounded-3xl border border-border flex flex-col justify-between p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-blue-500/10 to-purple-500/10 rounded-full blur-[40px] -z-10" />
                
                <div className="flex justify-between items-start">
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/60" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <span className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-[10px] font-mono text-text-muted">system_log.sh</span>
                </div>

                <div className="my-auto font-mono text-xs sm:text-sm text-blue-400/90 leading-relaxed space-y-2">
                  <p>&gt; const developer = new FullStackDeveloper();</p>
                  <p>&gt; developer.skills = ["React", "Node", "Cloud"];</p>
                  <p>&gt; developer.experience = "1 Internship";</p>
                  <p>&gt; developer.status = "Open to Offers";</p>
                  <p>&gt; developer.buildScalableApplications();</p>
                  <p className="text-emerald-400/90">&gt; "Execution completed successfully. ✨"</p>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between">
                  <span className="text-xs text-text-secondary font-semibold">Location:</span>
                  <span className="text-xs font-mono text-cyan-400">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Text & Counters */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-4"
            >
              <h3 className="font-heading text-2xl font-bold text-white">
                Who I Am
              </h3>
              <p className="text-text-secondary leading-relaxed text-base">
                {PERSONAL_INFO.bio}
              </p>
              <p className="text-text-secondary leading-relaxed text-base">
                I enjoy engineering robust system architectures, optimizing application performance, and maintaining clean codebases. Throughout my academic journey and internship, I have honed my ability to quickly adapt to new frameworks and deliver scalable solutions.
              </p>
            </motion.div>

            {/* Counters Grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {ABOUT_STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={staggerItem}
                  className="p-4 rounded-2xl border border-border bg-white/5 backdrop-blur-sm text-center flex flex-col justify-center items-center h-28 hover:bg-white/10 transition-colors"
                >
                  <span className="font-heading text-2xl sm:text-3xl font-extrabold text-blue-400 mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-xs text-text-secondary font-medium tracking-tight">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Specialty Cards Grid */}
        <div className="mt-20">
          <motion.h4
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="font-heading text-xl font-bold text-center text-white mb-10"
          >
            My Domains of Expertise
          </motion.h4>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {SPECIALTIES.map((spec) => (
              <motion.div key={spec.title} variants={staggerItem}>
                <GlassCard className="p-6 flex flex-col justify-between h-72 border border-border">
                  <div className="space-y-4">
                    <div className="p-3 w-fit rounded-xl bg-white/5 border border-border">
                      {getSpecialtyIcon(spec.icon)}
                    </div>
                    <h5 className="font-heading text-lg font-bold text-white">
                      {spec.title}
                    </h5>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {spec.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {spec.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
