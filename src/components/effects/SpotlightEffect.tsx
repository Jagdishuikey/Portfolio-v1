"use client";

import { useMousePosition } from "@/hooks/useMousePosition";

/**
 * Spotlight gradient that follows cursor position.
 */
export default function SpotlightEffect() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none transition-opacity duration-300"
      aria-hidden="true"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.06), transparent 40%)`,
      }}
    />
  );
}
