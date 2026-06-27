"use client";

import { motion } from "framer-motion";

/**
 * Animated grid background. Fades at the edges via a radial mask.
 */
export default function GridBackground() {
  return (
    <div
      className="fixed inset-0 -z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-grid opacity-30" />
      {/* Radial gradient mask to fade grid at the edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 20%, var(--color-bg-primary) 80%)",
        }}
      />
    </div>
  );
}
