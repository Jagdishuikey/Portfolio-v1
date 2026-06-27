"use client";

/**
 * Animated aurora gradient background effect.
 * GPU-accelerated, subtle ambient animation.
 */
export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Primary gradient blob */}
      <div
        className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full opacity-20 animate-blob"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Secondary gradient blob */}
      <div
        className="absolute -bottom-[30%] -right-[20%] w-[60%] h-[60%] rounded-full opacity-15 animate-blob"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.3), transparent 70%)",
          filter: "blur(80px)",
          animationDelay: "-5s",
        }}
      />
      {/* Tertiary accent */}
      <div
        className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full opacity-10 animate-blob"
        style={{
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0.2), transparent 70%)",
          filter: "blur(60px)",
          animationDelay: "-3s",
        }}
      />
    </div>
  );
}
