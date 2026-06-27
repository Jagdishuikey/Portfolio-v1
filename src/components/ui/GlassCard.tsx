"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
}

export default function GlassCard({
  children,
  className,
  strong = false,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        strong ? "glass-strong" : "glass-card",
        "relative overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
