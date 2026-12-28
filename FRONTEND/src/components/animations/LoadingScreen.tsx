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

const NORMAL_HANDOFF_MS = 2650;
const NORMAL_FALLBACK_TIMEOUT_MS = 4100;
const REDUCED_MOTION_HANDOFF_MS = 220;
const REDUCED_MOTION_FALLBACK_TIMEOUT_MS = 950;

export const INTRO_HANDOFF_EVENT = "uniq:intro-handoff";

function emitIntroHandoff() {
  if (typeof window === "undefined") return;
  document.documentElement.dataset.introReady = "true";
  window.dispatchEvent(new CustomEvent(INTRO_HANDOFF_EVENT));
}

export function LoadingScreen({ children }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(() => !hasCompletedInitialLoad);

  useEffect(() => {
    if (!isVisible) {
      emitIntroHandoff();
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handoffMs = prefersReducedMotion
      ? REDUCED_MOTION_HANDOFF_MS
      : NORMAL_HANDOFF_MS;
    const timeoutMs = prefersReducedMotion
      ? REDUCED_MOTION_FALLBACK_TIMEOUT_MS
      : NORMAL_FALLBACK_TIMEOUT_MS;

    const handoffTimer = window.setTimeout(() => {
      emitIntroHandoff();
    }, handoffMs);

    const fallbackTimer = window.setTimeout(() => {
      hasCompletedInitialLoad = true;
      emitIntroHandoff();
      setIsVisible(false);
    }, timeoutMs);

    return () => {
      window.clearTimeout(handoffTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    hasCompletedInitialLoad = true;
    emitIntroHandoff();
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
