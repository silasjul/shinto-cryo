"use client"

import { useRef } from "react";
import { GLITCH_CHARS } from ".";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";


export default function CorruptButton({ href, children }: { href: string; children: string }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const original = children;
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const onEnter = () => {
    if (!btnRef.current || !textRef.current || !barRef.current) return;

    tlRef.current?.kill();
    const tl = gsap.timeline();
    tlRef.current = tl;
    const len = original.length;

    tl.fromTo(
      barRef.current,
      { scaleX: 0, opacity: 1 },
      { scaleX: 1, duration: 0.3, ease: "power3.in" }
    );
    tl.to(barRef.current, { opacity: 0, duration: 0.15 });

    const el = textRef.current;
    const progress = { value: 0 };
    tl.to(
      progress,
      {
        value: 1,
        duration: 0.5,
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
  };

  const onLeave = () => {
    tlRef.current?.kill();
    if (textRef.current) textRef.current.textContent = original;
    if (barRef.current) gsap.set(barRef.current, { scaleX: 0, opacity: 0 });
  };

  return (
    <Link href={href}>
      <motion.button
        ref={btnRef}
        className="relative text-black font-mono font-bold text-[16px] px-4 py-2 cursor-pointer bg-linear-to-br from-[#F5F51D] to-[#C7E614] drop-shadow-[2px_2px_0px_rgb(0,0,0)] w-[204px] h-[47px] flex items-center justify-center overflow-hidden"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
      >
        <div
          ref={barRef}
          className="pointer-events-none absolute inset-y-0 left-0 w-full origin-left opacity-0 z-10"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,0,4,0.4) 50%, transparent 100%)",
          }}
        />
        <span ref={textRef} className="relative z-20">
          {children}
        </span>
      </motion.button>
    </Link>
  );
}