"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { GLITCH_CHARS } from ".";

interface AmbientGlitchOptions {
  /** Minimum seconds between glitch bursts */
  minInterval?: number;
  /** Maximum seconds between glitch bursts */
  maxInterval?: number;
  /** How long the scramble lasts (seconds) */
  duration?: number;
  /** Only activate after intro is done */
  enabled?: boolean;
}

/**
 * Randomly scrambles text content of an element at irregular intervals,
 * producing an ambient cyberpunk glitch feel.
 */
export function useAmbientGlitch(
  ref: React.RefObject<HTMLElement | null>,
  originalText: string,
  options: AmbientGlitchOptions = {}
) {
  const {
    minInterval = 8,
    maxInterval = 15,
    duration = 0.3,
    enabled = true,
  } = options;

  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const scramble = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    const len = originalText.length;
    const progress = { value: 0 };

    tweenRef.current?.kill();
    tweenRef.current = gsap.to(progress, {
      value: 1,
      duration,
      ease: "power2.inOut",
      onUpdate() {
        const resolved = Math.floor(progress.value * len);
        let display = "";
        for (let i = 0; i < len; i++) {
          if (i < resolved) {
            display += originalText[i];
          } else {
            display +=
              GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          }
        }
        el.textContent = display;
      },
      onComplete() {
        el.textContent = originalText;
      },
    });
  }, [ref, originalText, duration]);

  useEffect(() => {
    if (!enabled) return;

    const scheduleNext = () => {
      const delay = gsap.utils.random(minInterval, maxInterval) * 1000;
      timeoutRef.current = setTimeout(() => {
        scramble();
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    return () => {
      clearTimeout(timeoutRef.current);
      tweenRef.current?.kill();
      if (ref.current) ref.current.textContent = originalText;
    };
  }, [enabled, minInterval, maxInterval, scramble, ref, originalText]);
}
