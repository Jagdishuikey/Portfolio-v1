"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Search } from "lucide-react";
import { PROJECTS } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "featured">("featured");

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) =>
        tech.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesFilter = filterType === "all" || project.featured;

    return matchesSearch && matchesFilter;
  });

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute top-[40%] right-0 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Featured Projects" subtitle="My Creations" />

        {/* Toolbar: Search input & Filter tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12"
        >
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input
              type="text"
              placeholder="Search projects by tech stack, name, description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-border bg-white/5 backdrop-blur-sm text-sm text-white placeholder-text-muted focus:bg-white/10 focus:border-blue-500 focus:outline-none transition-all"
            />
          </div>

          {/* Filtering buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterType("featured")}
              className={`px-5 py-2 text-xs sm:text-sm font-medium rounded-full border transition-all ${
                filterType === "featured"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 border-transparent text-white shadow-glow-blue"
                  : "bg-white/5 border-border hover:bg-white/10 text-text-secondary hover:text-white"
              }`}
            >
              Featured Only
            </button>
            <button
              onClick={() => setFilterType("all")}
              className={`px-5 py-2 text-xs sm:text-sm font-medium rounded-full border transition-all ${
                filterType === "all"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 border-transparent text-white shadow-glow-blue"
                  : "bg-white/5 border-border hover:bg-white/10 text-text-secondary hover:text-white"
              }`}
            >
              All Projects
            </button>
          </div>
        </motion.div>

        {/* Projects Grid Layout */}
        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <GlassCard className="h-full border border-border flex flex-col justify-between p-6 md:p-8 hover:shadow-glow-purple transition-all duration-300 relative group overflow-hidden">
                  {/* Decorative background hover glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="space-y-6">
                    {/* Project Header and Image Placeholder Graphics */}
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-gradient-to-tr from-blue-950/40 via-purple-950/40 to-cyan-950/40 border border-border flex items-center justify-center">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="font-heading font-extrabold text-2xl text-white/40 tracking-wider">
                          {project.title}
                        </span>
                      )}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech.name}
                          className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-full border bg-white/5 border-border text-slate-300"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>

                    {/* Meta info */}
                    <div className="space-y-2">
                      <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {project.longDescription}
                      </p>
                    </div>

                    {/* Challenges Solved */}
                    <div className="p-4 rounded-xl bg-white/5 border border-border/40">
                      <h4 className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest mb-1.5">
                        Key Challenge & Solution
                      </h4>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {project.challenges}
                      </p>
                    </div>
                  </div>

                  {/* Actions Links */}
                  <div className="flex items-center gap-4 mt-8 pt-4 border-t border-border/40">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 font-semibold text-xs text-white shadow-glow-blue flex items-center gap-2 hover:-translate-y-[2px] transition-all"
                      >
                        Live Demo <ExternalLink size={12} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full border border-border bg-white/5 hover:bg-white/10 font-semibold text-xs text-white flex items-center gap-2 hover:-translate-y-[2px] transition-all"
                      >
                        GitHub Code <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      </a>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-text-secondary">No projects match search keyword.</p>
          </div>
        )}
      </div>
    </section>
  );
}
