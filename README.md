# Shinto Cryo — Design Challenge #1

A for-fun design challenge where I used AI to generate a fictional brand concept, then brought it to life through UI design and animation.

## The Concept

I prompted an AI to come up with a webpage idea, and it landed on **Shinto Cryo** — a shadowy, underground biotech corporation offering off-the-grid cryogenic stasis, neural implants, and cellular regeneration. Think cyberpunk meets corporate dystopia.

## What I Built

A single-page hero section for the fictional brand, focused entirely on design craft and animation quality. The page features:

- A cinematic **intro sequence** with a full-screen overlay, typewriter-style glitch text, and a coordinated reveal of all UI elements
- **Ambient glitch effects** on the brand name and description copy that trigger on a randomized interval after the intro completes
- A **looping background video** with a custom glitch transition on loop — clip-path slices and opacity flickers instead of a plain fade
- A scanline overlay and a red accent color system to reinforce the cyberpunk aesthetic
- Custom interactive components: `CorruptButton`, `CyberButton`, and `GlitchLink`

## Tech

- [Next.js](https://nextjs.org) (App Router)
- [GSAP](https://gsap.com) + `@gsap/react` for all animations
- TypeScript / React

## Running It

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see it.
