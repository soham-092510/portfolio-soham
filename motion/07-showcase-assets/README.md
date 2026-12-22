# 07 — Showcase Assets (SVG Marks, Rapid Intro Reel & Portrait)

Visual assets consumed directly by the portfolio's intro sequence, browser metadata, social cards, and hero frame, packaged alongside the code so every animation can be previewed or swapped cleanly.

---

## Asset Inventory & Usage Mapping

| Asset File | Used By | Purpose |
| :--- | :--- | :--- |
| `favicon.svg` | `index.html`, Browser Tab | Razor-cut neon pink `S` + cyan/violet `G` emblem matching the `SGLogoMark` component. |
| `og-preview.svg` | `index.html` (`og:image`, `twitter:image`) | Social share graphic pairing the dark neural grid aesthetic with the `SG` monogram node graph. |
| `me.jpeg` | `HeroSection.tsx`, `CinematicIntro.tsx` (`RAPID_IMAGES` final shutter frame) | Clean un-overlaid developer portrait displayed in the Hero command card and rapid-intro climax. |
| `Hack_Devengers_Rank.jpeg` | `CinematicIntro.tsx`, `AchievementsSection.tsx` | Frame 1 of Rapid Image Reveal & competition spotlight proof (`#13 / 1,500+`). |
| `Coursera_Certificate.png` | `CinematicIntro.tsx`, `AchievementsSection.tsx` | Frame 2 of Rapid Image Reveal (NVIDIA LLM Deployment credential). |
| `Fortinet_Certificate.png` | `CinematicIntro.tsx`, `AchievementsSection.tsx` | Frame 3 of Rapid Image Reveal (Zero-Trust Cloud Security credential). |
| `elevanceskills-Data-Science-Internship-Certificate.png` | `CinematicIntro.tsx`, `AchievementsSection.tsx` | Frame 4 of Rapid Image Reveal (Gen AI Internship proof). |

---

## Swapping Assets for Your Next Project

When copying `01-intro-and-curtains/CinematicIntro.tsx` into a new project:
1. Place your replacement images inside your new project's `public/` directory.
2. Update the `RAPID_IMAGES` array inside `CinematicIntro.tsx` with your new `/filename.ext` paths and short labels.
3. Update `public/favicon.svg` and `components/SGLogoMark.tsx` if your initials or brand colors change.
