"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Download, ArrowRight } from "lucide-react";
import { PERSONAL_INFO, ROTATING_TECHNOLOGIES } from "@/constants/data";
import ParticleField from "@/components/three/ParticleField";
import { fadeInUp, fadeIn, staggerContainer, staggerItem } from "@/lib/animations";

export default function Hero() {
  const [techIndex, setTechIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTechIndex((prev) => (prev + 1) % ROTATING_TECHNOLOGIES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const getSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "github":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        );
      case "linkedin":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        );
      case "twitter":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
          </svg>
        );
      default:
        return <Mail size={20} />;
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 px-6"
    >
      {/* Particle Field layer */}
      <ParticleField />

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-blue-500/10 blur-[100px] -z-10 animate-pulse-glow" />
      <div className="absolute bottom-[20%] right-[10%] w-72 h-72 rounded-full bg-purple-500/10 blur-[100px] -z-10 animate-pulse-glow" />

      {/* Content wrapper */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full"
      >
        {/* Left Side: Text and Actions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
          <motion.div variants={staggerItem} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-white/5 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono tracking-wider text-text-secondary uppercase">
              Available for Freelance & Internships
            </span>
          </motion.div>

          <motion.div variants={staggerItem} className="space-y-4">
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm <br />
              <span className="gradient-text font-black">{PERSONAL_INFO.name}</span>
            </h1>
            
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-secondary flex items-center gap-2 h-12">
              <span>{PERSONAL_INFO.title} specializing in</span>
              <span className="relative inline-block overflow-hidden min-w-[150px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={techIndex}
                    initial={{ y: 25, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -25, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 text-blue-400 font-extrabold"
                  >
                    {ROTATING_TECHNOLOGIES[techIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="text-lg text-text-secondary max-w-xl leading-relaxed"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Social Row */}
          <motion.div variants={staggerItem} className="flex items-center gap-4 py-2">
            {PERSONAL_INFO.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-border bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-text-secondary hover:text-white hover:shadow-glow-blue"
                aria-label={social.name}
              >
                {getSocialIcon(social.icon)}
              </a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap items-center gap-4 mt-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, "projects")}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 font-semibold text-white transition-all shadow-glow-blue hover:-translate-y-[2px] flex items-center gap-2"
            >
              View Projects <ArrowRight size={16} />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="px-6 py-3 rounded-full border border-border bg-white/5 hover:bg-white/10 font-semibold text-white transition-all hover:-translate-y-[2px]"
            >
              Contact Me
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="px-6 py-3 rounded-full border border-border bg-white/5 hover:bg-white/10 font-semibold text-white transition-all hover:-translate-y-[2px] flex items-center gap-2"
            >
              Resume <Download size={16} />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Large circular image with glowing animated border */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            variants={fadeInUp}
            className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96 rounded-full flex items-center justify-center"
          >
            {/* Glowing rotating border */}
            <div className="absolute inset-0 rounded-full glow-border-animated" />

            {/* Inner Content Area */}
            <div className="w-[calc(100%-10px)] h-[calc(100%-10px)] rounded-full overflow-hidden bg-bg-secondary relative z-10 border border-border">
              {PERSONAL_INFO.profileImage ? (
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                /* Profile Image fallback block */
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-purple-900/40 to-cyan-900/40 flex flex-col items-center justify-center text-center p-8">
                  <span className="font-heading font-black text-4xl sm:text-5xl text-white tracking-widest uppercase mb-2">
                    JU
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-cyan-400 font-semibold tracking-wider">
                    FULL STACK ENGINEER
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator chevron */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-60">
        <span className="text-[10px] font-mono tracking-widest text-text-secondary uppercase">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-border flex justify-center p-[2px]">
          <div className="w-1 h-2 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full animate-scroll-indicator" />
        </div>
      </div>
    </section>
  );
}
