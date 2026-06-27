"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Only show loading screen once per session to avoid annoying the user on refresh
    const hasLoaded = sessionStorage.getItem("portfolio-loaded");
    if (hasLoaded) {
      setLoading(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem("portfolio-loaded", "true");
          }, 600);
          return 100;
        }
        // Simulated loading speed
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: "-100%",
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0A0A0F]"
          >
            <div className="relative flex flex-col items-center max-w-xs w-full px-6">
              {/* Logo / Text Reveal */}
              <div className="overflow-hidden mb-6">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-white flex items-center gap-2"
                >
                  <span className="gradient-text font-extrabold">&lt;JU /&gt;</span>
                  <span>Portfolio</span>
                </motion.h1>
              </div>

              {/* Progress Bar Container */}
              <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden relative mb-4">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>

              {/* Percentage Indicator */}
              <div className="flex justify-between w-full text-xs text-slate-400 font-mono">
                <span>INITIALIZING ENGINE</span>
                <span>{Math.min(progress, 100)}%</span>
              </div>

              {/* Soft background glow */}
              <div className="absolute w-48 h-48 rounded-full bg-blue-500/10 blur-[80px] -z-10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!loading && children}
    </>
  );
}
