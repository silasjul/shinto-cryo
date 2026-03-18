"use client";

import { useRef } from "react";
import { GLITCH_CHARS } from ".";
import Link from "next/link";
import gsap from "gsap";

export default function GlitchLink({ href, children }: { href: string; children: string }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const original = children;
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const scramble = () => {
    if (!textRef.current) return;
    const el = textRef.current;
    const len = original.length;
    const progress = { value: 0 };

    tweenRef.current?.kill();
    tweenRef.current = gsap.to(progress, {
      value: 1,
      duration: 0.4,
      ease: "power2.inOut",
      onUpdate() {
        const resolved = Math.floor(progress.value * len);
        let display = "";
        for (let i = 0; i < len; i++) {
          if (i < resolved) {
            display += original[i];
          } else {
            display += GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          }
        }
        el.textContent = display;
      },
      onComplete() {
        el.textContent = original;
      },
    });
  };

  const reset = () => {
    tweenRef.current?.kill();
    if (textRef.current) textRef.current.textContent = original;
  };

  return (
    <Link href={href} className="group relative inline-block overflow-hidden py-1">
      <span ref={textRef} onMouseEnter={scramble} onMouseLeave={reset}>
        {children}
      </span>
      <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#F5F51D] shadow-[0_0_8px_#F5F51D,0_0_20px_rgba(245,245,29,0.4)] transition-transform duration-300 ease-out group-hover:scale-x-100" />
    </Link>
  );
}