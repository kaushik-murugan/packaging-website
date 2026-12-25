"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface GsapScopeProps {
  children: React.ReactNode;
  className?: string;
}

// Reusable GSAP client wrapper with safe React 19 Strict Mode cleanup.
// Add animation timelines/ScrollTriggers here when design work begins.
export function GsapScope({ children, className }: GsapScopeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Example hook point for gsap.from(...) / ScrollTrigger animations
      void gsap;
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
