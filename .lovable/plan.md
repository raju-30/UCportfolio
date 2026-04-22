

# Uma Chandra — Single-Page Portfolio

A premium, neon-glow + glassmorphism single-page portfolio built on the existing React + Vite + Tailwind stack, with all content baked in per spec.

## Design System
- **Background**: `linear-gradient(135deg, #0F0F14, #1A0B14)` applied to body
- **Primary**: `#FF2E88` (neon pink) · **Secondary**: `#FF6EC7` · **Card surface**: `#15151D`
- **Font**: "Bookman Old Style", serif (with Georgia fallback)
- Tokens added to `index.css` (HSL) and mapped in `tailwind.config.ts` (neon-primary, neon-secondary, surface, glow shadows)
- Custom keyframes: `fade-up`, `typing`, `caret-blink`, `shine`, `glow-pulse`

## Layout & Navigation
- Fixed top nav with Uma's monogram on the left and section links (Home · Projects · Journey · Connect) on the right
- Smooth in-page anchor scrolling, active-section highlight via IntersectionObserver
- Mobile: hamburger button → slide-in glass panel from the right with the same links + close button
- Single route `/` renders all sections in `Index.tsx`

## Sections

**1. Hero (100vh)**
- "Hi," → "I am Uma Chandra" (large, neon gradient text)
- Typing animation cycling: *Web Developer · Full Stack Learner · Building Projects*
- Two buttons: **Let's Get Started** (anchor to #projects) and **View Resume** (opens Drive link in new tab)
- Subtle radial glow backdrop

**2. Projects**
- Responsive grid (1 / 2 / 3 cols)
- Card per project (Food Landing Page, MediTrack, Weather App, GitQuest) with title, tech-stack chips, description, and **Website** + **Code** buttons (Website hidden when not provided, e.g. MediTrack, GitQuest)
- Hover: scale + pink glow

**3. About / Journey**
- Intro paragraph
- **Education timeline** (vertical, glowing dots): SSC – Sunshine High School (2020–2021, 100%), Intermediate – Narayana Junior College (2021–2023, 96.1%), B.Tech – VVIT (2023–Present, CGPA 7.9)
- **Skills**: chip cloud — HTML, CSS, JavaScript, React, Node.js, SQL, Git, Vercel
- **Certificates**: 3 image cards (NPTEL Cybersecurity, AWS, Learn4Good) — click opens Drive link

**4. Connect**
- Social cards: GitHub, LinkedIn, Instagram, Email (with lucide icons)
- Coding profiles: HackerRank, CodeChef
- Glass cards with hover glow

**5. Footer**
- Name "Uma Chandra" + tagline "Passionate about Web Development"
- Centered social icons
- Section nav links
- Copyright line

## Animations
- Scroll-reveal (fade + slide up) via IntersectionObserver hook applied to section blocks
- Hero typing effect with blinking caret
- Button hover: fill + diagonal shine sweep
- Card hover: scale(1.03) + neon box-shadow
- Smooth scroll behavior globally

## Responsiveness
- Mobile-first: stacked sections, single-column cards, hamburger nav
- Breakpoints: sm (cards 2-col), lg (cards 3-col, desktop nav)

## Files to create / update
- `src/index.css` — gradient background, font import/stack, neon HSL tokens, keyframes (fade-up, typing, shine, glow)
- `tailwind.config.ts` — extend colors, fontFamily, boxShadow, keyframes/animations
- `src/pages/Index.tsx` — assemble all sections
- `src/components/portfolio/Navbar.tsx` (with mobile sheet)
- `src/components/portfolio/Hero.tsx`
- `src/components/portfolio/Projects.tsx` + `ProjectCard.tsx`
- `src/components/portfolio/Journey.tsx` (intro + timeline + skills + certificates)
- `src/components/portfolio/Connect.tsx`
- `src/components/portfolio/Footer.tsx`
- `src/hooks/use-reveal.ts` — IntersectionObserver reveal hook
- `src/hooks/use-typing.ts` — typing animation hook
- Update `index.html` title/meta to "Uma Chandra — Portfolio"

