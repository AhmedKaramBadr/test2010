# ◈ CryptoVault — Premium Crypto SaaS Landing Page

A high-end, fully animated crypto SaaS landing page built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **TypeScript**.

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js | 14.2.5 | App Router, SSR |
| Tailwind CSS | 3.4 | Utility-first styling |
| Framer Motion | 11.x | All animations |
| TypeScript | 5.x | Type safety |

---

## Quick Start

```bash
# 1. Create Next.js app
npx create-next-app@latest cryptovault --typescript --tailwind --app --src-dir=false --import-alias="@/*"

# 2. Install Framer Motion
npm install framer-motion

# 3. Copy all source files from this project into the created folder

# 4. Add Google Fonts to globals.css (already included)

# 5. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

---

## Project Structure

```
cryptovault/
├── app/
│   ├── layout.tsx              ← Root layout + metadata
│   ├── page.tsx                ← Main page (assembles all sections)
│   └── globals.css             ← Design tokens, Tailwind, custom utilities
│
├── components/
│   ├── sections/               ← Full page sections
│   │   ├── Navbar.tsx          ← Sticky blur navbar + mobile menu
│   │   ├── Hero.tsx            ← Hero + floating coins + parallax glow
│   │   ├── Trusted.tsx         ← Infinite logo marquee
│   │   ├── Features.tsx        ← 6-card hover grid
│   │   ├── Ticker.tsx          ← Live crypto price scroller
│   │   ├── HowItWorks.tsx      ← 3-step process
│   │   ├── Testimonials.tsx    ← Auto-cycling testimonial carousel
│   │   ├── Pricing.tsx         ← Monthly/Yearly toggle + 3 plans
│   │   ├── FAQ.tsx             ← Animated accordion
│   │   ├── FinalCTA.tsx        ← Final CTA section
│   │   └── Footer.tsx          ← Full footer with columns
│   │
│   └── ui/                     ← Reusable components
│       ├── GradientButton.tsx  ← Primary & secondary button variants
│       ├── GlassCard.tsx       ← Glassmorphism card with hover glow
│       ├── SectionHeader.tsx   ← Reusable tag + heading + sub
│       ├── AnimatedBadge.tsx   ← Pill badge with optional pulse dot
│       └── DashboardPreview.tsx← Animated mock dashboard (hero)
│
├── hooks/
│   ├── useScrollReveal.ts      ← InView + animation controls hook
│   ├── useParallax.ts          ← Scroll-driven parallax hook
│   └── useTickerData.ts        ← Simulated live crypto prices hook
│
├── lib/
│   └── variants.ts             ← Framer Motion variant library
│
├── tailwind.config.ts          ← Custom tokens: colors, fonts, keyframes
├── tsconfig.json
├── next.config.ts
└── postcss.config.js
```

---

## Design System

### Colors
```
--bg:       #080808   (deep black background)
--surface:  #111114   (card surfaces)
--surface2: #18181c   (elevated surfaces)
--green:    #00ff87   (primary accent)
--blue:     #0ea5e9   (secondary accent)
--purple:   #818cf8   (tertiary accent)
--muted:    #8888a0   (body text / descriptions)
```

### Typography
- **Headings**: Syne (800 weight) — futuristic, geometric
- **Body**: DM Sans (300–500 weight) — clean, readable

### Animation Philosophy
- All scroll reveals: `fadeUp` variant with `whileInView` + `once: true`
- Staggered children: `staggerContainer` wrapping `staggerChildren: 0.1`
- Hover states: `whileHover` on every interactive card
- Infinite marquees: CSS `animation: marquee` keyframe (GPU-accelerated)
- Price changes: `AnimatePresence` with `mode="wait"`

---

## Key Features Implemented

- [x] Sticky navbar with `backdrop-blur` scroll effect
- [x] Hero with parallax glow + animated floating coins
- [x] Animated mock dashboard preview
- [x] Infinite logo marquee (trust section)
- [x] 6-card features grid with hover glow
- [x] Live crypto price ticker with simulated updates
- [x] How it Works 3-step scroll reveal
- [x] Auto-cycling testimonial carousel with dots
- [x] Pricing table with monthly/yearly toggle + animated price swap
- [x] FAQ accordion with spring height animation
- [x] Final CTA with gradient button glow
- [x] Full footer with columns + social links
- [x] Mobile-responsive throughout
- [x] Reusable component library (`ui/` folder)
- [x] Custom hooks for scroll reveal, parallax, live data

---

## Customization

### Swap real prices in
Replace `useTickerData.ts` with a real API call (CoinGecko, Binance WebSocket, etc.):

```ts
// hooks/useTickerData.ts
const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true");
```

### Add more sections
Every section follows the same pattern:
1. Create `components/sections/MySection.tsx`
2. Use `SectionHeader`, `GlassCard`, `GradientButton` from `ui/`
3. Wrap content in `motion.div` with `variants={staggerContainer}` + `whileInView`
4. Import and add to `app/page.tsx`

---

Built with ❤️ and Framer Motion.
