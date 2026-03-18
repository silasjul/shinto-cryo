"use client";

import { useRef } from "react";
import { GLITCH_CHARS } from ".";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";


export default function CyberButton({
  href,
  children,
  className,
  innerClassName,
}: {
  href: string;
  children: string;
  className?: string;
  innerClassName?: string;
}) {
  const shakeRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const glitchTl = useRef<gsap.core.Timeline | null>(null);
  const original = children;

  const onEnter = () => {
    if (!shakeRef.current || !scanRef.current || !textRef.current) return;

    glitchTl.current?.kill();
    gsap.set(shakeRef.current, { x: 0 });

    const tl = gsap.timeline();
    glitchTl.current = tl;
    const el = textRef.current;
    const len = original.length;

    tl.fromTo(
      scanRef.current,
      { yPercent: -100, opacity: 1 },
      { yPercent: 200, duration: 0.5, ease: "power2.inOut" }
    );

    const progress = { value: 0 };
    tl.to(
      progress,
      {
        value: 1,
        duration: 0.45,
        ease: "power2.inOut",
        onUpdate() {
          const resolved = Math.floor(progress.value * len);
          let display = "";
          for (let i = 0; i < len; i++) {
            if (i < resolved) display += original[i];
            else display += GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          }
          el.textContent = display;
        },
        onComplete() {
          el.textContent = original;
        },
      },
      0
    );

    for (let i = 0; i < 8; i++) {
      tl.to(
        shakeRef.current,
        {
          x: gsap.utils.random(-3, 3),
          duration: 0.04,
          ease: "none",
        },
        i * 0.04
      );
    }

    tl.to(shakeRef.current, { x: 0, duration: 0.08 }, 0.32);
  };

  const onLeave = () => {
    glitchTl.current?.kill();
    if (shakeRef.current) gsap.to(shakeRef.current, { x: 0, duration: 0.1, overwrite: true });
    if (scanRef.current) gsap.set(scanRef.current, { opacity: 0 });
    if (textRef.current) textRef.current.textContent = original;
  };

  return (
    <Link href={href} className={`inline-block ${className ?? ""}`}>
      <motion.div
        className="cursor-pointer"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
      >
        <div
          ref={shakeRef}
          className={`relative overflow-hidden ${innerClassName ?? ""}`}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          <div
            ref={scanRef}
            className="pointer-events-none absolute inset-x-0 top-0 h-[40%] opacity-0 z-20"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.15) 40%, rgba(245,245,29,0.25) 50%, rgba(255,255,255,0.15) 60%, transparent 100%)",
            }}
          />
          <p className="text-black font-mono font-bold text-center relative z-10">
            <span ref={textRef}>{children}</span>
          </p>
        </div>
      </motion.div>
    </Link>
  );
}