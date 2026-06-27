"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignmentClass =
    align === "left"
      ? "text-left items-start"
      : align === "right"
      ? "text-right items-end"
      : "text-center items-center";

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`flex flex-col mb-12 md:mb-16 ${alignmentClass}`}
    >
      {subtitle && (
        <span className="text-xs font-mono tracking-widest text-blue-500 uppercase mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight text-white relative">
        {title}
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
      </h2>
    </motion.div>
  );
}
