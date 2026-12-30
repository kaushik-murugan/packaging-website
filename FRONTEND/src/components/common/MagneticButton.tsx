"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  strength?: number;
  ariaLabel?: string;
}

/**
 * Subtle magnetic cursor-pull wrapper for high-priority CTAs.
 * Automatically disables on touch devices and when prefers-reduced-motion is set.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  className,
  strength = 0.22,
  ariaLabel,
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    if (disabled) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer || !wrapperRef.current) return;

    const rect = wrapperRef.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength;

    gsap.to(wrapperRef.current, {
      x,
      y,
      duration: 0.35,
      ease: "power3.out",
    });
  }

  function handleLeave() {
    if (!wrapperRef.current) return;
    gsap.to(wrapperRef.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.45)",
    });
  }

  const sharedClasses = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2",
    className
  );

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block will-change-transform"
    >
      {href ? (
        <Link href={href} className={sharedClasses} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={sharedClasses}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </div>
  );
}
