"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  max?: number; // Maximum rotation angle in degrees
  perspective?: number; // Perspective distance in pixels
}

export default function TiltCard({
  children,
  className,
  max = 15,
  perspective = 1000,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();

    const mouseX = clientX - left;
    const mouseY = clientY - top;

    // Calculate rotation based on cursor percentage from center
    const xPct = mouseX / width - 0.5; // -0.5 to 0.5
    const yPct = mouseY / height - 0.5; // -0.5 to 0.5

    setRotateY(xPct * max); // horizontal movement tilts around Y axis
    setRotateX(-yPct * max); // vertical movement tilts around X axis
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: perspective,
      }}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.1,
      }}
      className={className}
    >
      <div style={{ transform: "translateZ(30px)" }}>{children}</div>
    </motion.div>
  );
}
