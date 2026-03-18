"use client";

import Image from "next/image";
import { useRef, useEffect, useCallback, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CorruptButton, CyberButton, GlitchLink, GLITCH_CHARS, useAmbientGlitch } from ".";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const yourRef = useRef<HTMLSpanElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentBlockRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);

  const descRef = useRef<HTMLParagraphElement>(null);
  const brandRef = useRef<HTMLSpanElement>(null);
  const corruptBtnRef = useRef<HTMLDivElement>(null);

  const [introComplete, setIntroComplete] = useState(false);

  useAmbientGlitch(brandRef, "SHINTO CRYO", {
    minInterval: 10,
    maxInterval: 20,
    duration: 0.25,
    enabled: introComplete,
  });

  useAmbientGlitch(descRef, "Pushing the boundaries of human evolution. Whether you need off-the-grid cryogenic stasis, advanced neural implants, or complete cellular regeneration, our subterranean facilities offer next-generation bio-tech in total anonymity.", {
    minInterval: 14,
    maxInterval: 28,
    duration: 0.4,
    enabled: introComplete,
  });

  const measure = useCallback(() => {
    const container = containerRef.current;
    const word = yourRef.current;
    const el = overlayRef.current;
    if (!container || !word || !el) return;

    const cRect = container.getBoundingClientRect();
    const wRect = word.getBoundingClientRect();

    const insetY = wRect.height * 0.18;
    const insetX = wRect.width * -0.01;

    gsap.set(el, {
      top: wRect.top - cRect.top + insetY,
      left: wRect.left - cRect.left + insetX,
      width: wRect.width - insetX * 2,
      height: wRect.height - insetY * 2,
    });
  }, []);

  useEffect(() => {
    if (!introComplete) return;
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, introComplete]);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = videoWrapRef.current;
    if (!video || !wrap) return;
    video.playbackRate = 0.9;

    const onEnded = () => {
      video.pause();

      const tl = gsap.timeline({
        onComplete() {
          video.currentTime = 0;
          video.play();
        },
      });

      tl.to(wrap, { opacity: 0.5, duration: 0.04, ease: "none" });
      tl.to(wrap, { opacity: 1, duration: 0.03, ease: "none" });
      tl.to(wrap, { opacity: 0.3, duration: 0.03, ease: "none" });
      tl.set(wrap, { clipPath: "inset(15% 0 65% 0)" });
      tl.to(wrap, { opacity: 0.8, duration: 0.04, ease: "none" });
      tl.set(wrap, { clipPath: "inset(70% 0 8% 0)" });
      tl.to(wrap, { opacity: 0, duration: 0.05, ease: "none" });
      tl.set(wrap, { clipPath: "none" });
      tl.to(wrap, { opacity: 1, duration: 0.08, ease: "power2.out" });
    };

    video.addEventListener("ended", onEnded);
    return () => video.removeEventListener("ended", onEnded);
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        measure();
        [navRef.current, contentBlockRef.current].forEach((el) => {
          if (!el) return;
          el.style.opacity = "";
          el.style.visibility = "";
          el.style.transform = "";
        });
        if (corruptBtnRef.current) {
          corruptBtnRef.current.style.transform = "";
        }
        setIntroComplete(true);
      },
    });

    const heading = headingRef.current;
    const overlayEl = overlayRef.current;
    if (!heading || !overlayEl) return;

    const fullText = "REWRITE YOUR BIOLOGY.";
    heading.textContent = "";

    gsap.set(overlayEl, {
      position: "fixed",
      inset: 0,
      width: "100vw",
      height: "100vh",
      top: 0,
      left: 0,
      borderRadius: 0,
      zIndex: 100,
    });
    gsap.set(contentBlockRef.current, { autoAlpha: 0, y: 20 });
    gsap.set(navRef.current, { autoAlpha: 0, y: 20 });
    gsap.set(corruptBtnRef.current, { autoAlpha: 0, y: 20 });
    gsap.set(scanlineRef.current, { autoAlpha: 1 });

    // Phase 1: Red overlay holds for a beat, scanlines visible
    tl.to({}, { duration: 0.6 });

    // Phase 2: Text types in with glitch scramble while overlay still covers screen
    const progress = { value: 0 };
    tl.to(
      progress,
      {
        value: 1,
        duration: 1.4,
        ease: "power2.out",
        onUpdate() {
          const len = fullText.length;
          const resolved = Math.floor(progress.value * len);
          let display = "";
          for (let i = 0; i < len; i++) {
            if (i < resolved) {
              display += fullText[i];
            } else if (i < resolved + 3) {
              display += GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
            }
          }
          heading.textContent = display;
        },
        onComplete() {
          heading.innerHTML = `REWRITE <span class="intro-your-word">YOUR</span> BIOLOGY.`;
          const yourSpan = heading.querySelector(".intro-your-word");
          if (yourSpan && yourRef.current) {
            yourSpan.replaceWith(yourRef.current);
            yourRef.current.textContent = "YOUR";
            yourRef.current.style.display = "";
          }
        },
      },
      "+=0.1"
    );

    // Phase 2b: Flicker the heading while typing
    tl.to(
      heading,
      {
        keyframes: [
          { opacity: 0.7, duration: 0.05 },
          { opacity: 1, duration: 0.05 },
          { opacity: 0.85, duration: 0.04 },
          { opacity: 1, duration: 0.06 },
        ],
        repeat: 3,
      },
      "<+=0.2"
    );

    // Phase 3: Overlay morphs from fullscreen to the "YOUR" word position
    tl.to(
      overlayEl,
      {
        duration: 0.9,
        ease: "power4.inOut",
        onStart() {
          measure();
        },
        onUpdate() {
          const container = containerRef.current;
          const word = yourRef.current;
          if (!container || !word) return;

          const wRect = word.getBoundingClientRect();

          const insetY = wRect.height * 0.18;
          const insetX = wRect.width * -0.01;

          const targetTop = wRect.top;
          const targetLeft = wRect.left;
          const targetW = wRect.width - insetX * 2;
          const targetH = wRect.height - insetY * 2;

          const p = gsap.getProperty(overlayEl, "--morph-progress") as number;

          gsap.set(overlayEl, {
            top: gsap.utils.interpolate(0, targetTop + insetY, p),
            left: gsap.utils.interpolate(0, targetLeft + insetX, p),
            width: gsap.utils.interpolate(window.innerWidth, targetW, p),
            height: gsap.utils.interpolate(window.innerHeight, targetH, p),
            borderRadius: gsap.utils.interpolate(0, 2, p),
          });
        },
      },
      "+=0.15"
    );

    tl.fromTo(
      overlayEl,
      { "--morph-progress": 0 },
      {
        "--morph-progress": 1,
        duration: 0.9,
        ease: "power4.inOut",
      },
      "<"
    );

    // Phase 3b: Once overlay lands, switch to relative positioning
    tl.call(() => {
      gsap.set(overlayEl, {
        position: "absolute",
        inset: "auto",
        zIndex: "auto",
        borderRadius: "2px",
      });
      measure();
    });

    // Phase 4: Video depixelation — starts with overlay morph so it's revealed as red peels away
    if (videoWrapRef.current) {
      videoWrapRef.current.style.filter = "url(#pixelateFilter)";
    }

    const pixelMorph = document.getElementById("pixelMorph") as SVGFEMorphologyElement | null;
    const pixelProgress = { radius: 40 };
    tl.to(
      pixelProgress,
      {
        radius: 0,
        duration: 1.4,
        ease: "power2.out",
        onUpdate() {
          if (pixelMorph) {
            pixelMorph.setAttribute("radius", String(Math.round(pixelProgress.radius)));
          }
        },
        onComplete() {
          if (videoWrapRef.current) {
            videoWrapRef.current.style.filter = "none";
          }
        },
      },
      "<-=0.6"
    );

    // Phase 5: Reveal supporting elements with a gentle stagger
    const revealLabel = "reveal";
    tl.addLabel(revealLabel, "-=0.8");

    tl.to(
      contentBlockRef.current,
      { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out" },
      revealLabel
    );

    tl.to(
      navRef.current,
      { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out" },
      `${revealLabel}+=0.25`
    );

    tl.to(
      corruptBtnRef.current,
      { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out" },
      `${revealLabel}+=0.25`
    );
  }, []);

  // Ambient heading glitch: randomly scrambles parts of the heading text
  useEffect(() => {
    if (!introComplete || !headingRef.current || !yourRef.current) return;

    const heading = headingRef.current;
    const yourSpan = yourRef.current;

    const fragments = ["REWRITE ", "YOUR", " BIOLOGY."];
    let timeout: ReturnType<typeof setTimeout>;

    const glitchBurst = () => {
      const fragIdx = Math.floor(Math.random() * fragments.length);
      const frag = fragments[fragIdx];

      if (fragIdx === 1) {
        const len = frag.length;
        const progress = { value: 0 };
        gsap.to(progress, {
          value: 1,
          duration: 0.25,
          ease: "power2.inOut",
          onUpdate() {
            const resolved = Math.floor(progress.value * len);
            let d = "";
            for (let i = 0; i < len; i++) {
              d += i < resolved ? frag[i] : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
            }
            yourSpan.textContent = d;
          },
          onComplete() {
            yourSpan.textContent = frag;
          },
        });
      } else {
        const textNodes: { node: Text; original: string }[] = [];
        heading.childNodes.forEach((n) => {
          if (n.nodeType === Node.TEXT_NODE && n.textContent?.trim()) {
            textNodes.push({ node: n as Text, original: n.textContent || "" });
          }
        });

        const target = textNodes[fragIdx === 0 ? 0 : textNodes.length - 1];
        if (!target) return;

        const orig = target.original;
        const len = orig.length;
        const progress = { value: 0 };
        gsap.to(progress, {
          value: 1,
          duration: 0.3,
          ease: "power2.inOut",
          onUpdate() {
            const resolved = Math.floor(progress.value * len);
            let d = "";
            for (let i = 0; i < len; i++) {
              d += i < resolved ? orig[i] : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
            }
            target.node.textContent = d;
          },
          onComplete() {
            target.node.textContent = orig;
          },
        });
      }

      timeout = setTimeout(glitchBurst, gsap.utils.random(8, 16) * 1000);
    };

    timeout = setTimeout(glitchBurst, gsap.utils.random(5, 10) * 1000);
    return () => clearTimeout(timeout);
  }, [introComplete]);

  // GSAP-driven ambient visual glitches (opacity flicker, clip-path slices)
  // Uses only opacity & clip-path — never touches transform to avoid conflicts
  useEffect(() => {
    if (!introComplete) return;

    const targets = [
      headingRef.current,
      contentBlockRef.current,
      videoWrapRef.current,
    ].filter(Boolean) as HTMLElement[];

    const tweens: gsap.core.Tween[] = [];
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const flickerBurst = (el: HTMLElement) => {
      const tl = gsap.timeline();
      tweens.push(tl as unknown as gsap.core.Tween);

      const flicks = Math.floor(gsap.utils.random(1, 3));
      for (let i = 0; i < flicks; i++) {
        const low = gsap.utils.random(0.82, 0.94);
        tl.to(el, { opacity: low, duration: 0.04, ease: "none" });
        tl.to(el, { opacity: 1, duration: 0.04, ease: "none" });
      }
    };

    const clipSlice = (el: HTMLElement) => {
      const top = gsap.utils.random(0, 85);
      const height = gsap.utils.random(2, 8);
      const bottom = 100 - top - height;
      gsap.set(el, { clipPath: `inset(${top}% 0 ${bottom}% 0)` });
      const tween = gsap.delayedCall(gsap.utils.random(0.04, 0.1), () => {
        gsap.set(el, { clipPath: "none" });
      });
      tweens.push(tween);
    };

    const scheduleRandom = () => {
      const delay = gsap.utils.random(6, 14) * 1000;
      const t = setTimeout(() => {
        const el = targets[Math.floor(Math.random() * targets.length)];
        const effect = Math.random();

        if (effect < 0.5) {
          flickerBurst(el);
        } else if (effect < 0.8) {
          clipSlice(el);
        } else {
          flickerBurst(el);
          clipSlice(el);
        }

        scheduleRandom();
      }, delay);
      timeouts.push(t);
    };

    scheduleRandom();

    return () => {
      timeouts.forEach(clearTimeout);
      tweens.forEach((tw) => tw.kill());
      targets.forEach((el) => {
        gsap.set(el, { opacity: 1, clipPath: "none" });
      });
    };
  }, [introComplete]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Scanline overlay during intro */}
      <div ref={scanlineRef} className="intro-scanline intro-flicker" />

      {/* Ambient glitch scanbar */}
      {introComplete && <div className="glitch-scanbar" />}

      {/* SVG filters */}
      <svg className="noise-filter" aria-hidden>
        <defs>
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" result="blended" />
            <feComposite in="blended" in2="SourceGraphic" operator="in" />
          </filter>
          <filter id="pixelateFilter">
            <feMorphology id="pixelMorph" operator="dilate" radius="40" in="SourceGraphic" result="dilated" />
          </filter>
        </defs>
      </svg>

      <div ref={videoWrapRef} className="absolute inset-0 w-screen left-1/2 -translate-x-1/2 select-none">
        <Image
          src="/hero_img.png"
          alt="Hero"
          width={3840}
          height={1624}
          sizes="100vw"
          quality={100}
          unoptimized
          priority
          className="w-full h-full object-cover object-right"
        />
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover object-right"
          autoPlay
          muted
          playsInline
          aria-hidden
        >
          <source src="/hero_video.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 15%, transparent 30%)",
          }}
        />
      </div>

      <div className="max-w-[1512px] h-screen mx-auto py-10 flex flex-col">
        <div className="relative" ref={containerRef}>
          <h1
            ref={headingRef}
            className="noise-text text-[201px] font-bold font-sans leading-[90%] mix-blend-difference bg-linear-to-br from-white to-red bg-clip-text text-transparent -translate-x-[12px]"
          >
            REWRITE <span ref={yourRef}>YOUR</span> BIOLOGY.
          </h1>

          {/* Red overlay — starts fullscreen, animates to cover "YOUR" */}
          <div
            ref={overlayRef}
            className="bg-red mix-blend-difference pointer-events-none"
          />

          <div className="mt-6" ref={contentBlockRef}>
            <div className="relative max-w-[940px]">
              <Image src="/cross.svg" alt="cross" width={52} height={59} className="absolute right-full top-1/2 -translate-y-1/2 translate-x-6 z-[0]" />
              <div className="noise-box bg-[#1C2224] flex items-center justify-center py-4 px-6 drop-shadow-[4px_6px_0px_rgb(0,0,0)] z-[2] rounded-[2px] rounded-bl-none">
                <p ref={descRef} className="text-sm font-mono leading-[137%] text-[#969696] font-medium">
                  Pushing the boundaries of human evolution. Whether you need off-the-grid cryogenic stasis, advanced neural implants, or complete cellular regeneration, our subterranean facilities offer next-generation bio-tech in total anonymity.
                </p>
              </div>
            </div>
            <div className="relative z-10">
              <CyberButton
                href="#procedures"
                className="relative z-10"
                innerClassName="bg-linear-to-br from-[#F5F51D] to-[#C7E614] z-10 w-[204px] h-[69px] drop-shadow-[4px_6px_0px_rgb(0,0,0)] flex items-center justify-center"
              >
                VIEW PROCEDURES
              </CyberButton>
            </div>
          </div>
        </div>

        <nav ref={navRef} className="relative flex justify-between items-center mt-auto text-white font-mono font-bold">
          <Link href="/" className="inline-block">
            <div className="flex items-center gap-2 w-fit">
              <Image src="/logo.svg" alt="Logo" width={28} height={29} />
              <span ref={brandRef} className="text-[20px]">SHINTO <span className="text-red">CRYO</span></span>
            </div>
          </Link>
          <div className="flex items-center gap-16 font-medium">
            <GlitchLink href="#services">SERVICES</GlitchLink>
            <GlitchLink href="#about">ABOUT</GlitchLink>
            <GlitchLink href="#contact">CONTACT</GlitchLink>
          </div>
          <div className="w-[204px]" />
        </nav>
      </div>

      {/* Pulled out of the nav so mix-blend-luminosity composites directly against the video */}
      <div ref={corruptBtnRef} className="absolute bottom-10 right-[calc((100vw-1512px)/2)] mix-blend-luminosity">
        <CorruptButton href="#booking">START ENHANCING</CorruptButton>
      </div>
    </section>
  );
}
