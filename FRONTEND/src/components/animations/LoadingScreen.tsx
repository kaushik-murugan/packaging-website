"use client";

import { useEffect, useState, type AnimationEvent, type ReactNode } from "react";
import styles from "./LoadingScreen.module.css";

interface LoadingScreenProps {
  children: ReactNode;
}

// Persists for the lifetime of the current document load so normal client-side
// route navigation never replays the intro animation, while a full refresh or
// direct entry plays it once cleanly.
let hasCompletedInitialLoad = false;

const NORMAL_FALLBACK_TIMEOUT_MS = 4100;
const REDUCED_MOTION_FALLBACK_TIMEOUT_MS = 950;

export function LoadingScreen({ children }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(() => !hasCompletedInitialLoad);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timeoutMs = prefersReducedMotion
      ? REDUCED_MOTION_FALLBACK_TIMEOUT_MS
      : NORMAL_FALLBACK_TIMEOUT_MS;

    const fallbackTimer = window.setTimeout(() => {
      hasCompletedInitialLoad = true;
      setIsVisible(false);
    }, timeoutMs);

    return () => {
      window.clearTimeout(fallbackTimer);
    };
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    hasCompletedInitialLoad = true;
    setIsVisible(false);
  }

  return (
    <div
      className={styles.overlay}
      role="status"
      aria-label="Loading Unique Printers"
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={styles.stage}>
        <div className={styles.groundShadow} aria-hidden="true" />
        <div className={styles.logoFrame}>
          {children}
          <div className={styles.sheen} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
