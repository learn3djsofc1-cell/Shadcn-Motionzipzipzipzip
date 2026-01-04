# ShadowSpend Design Guidelines

## Design Approach
**Reference-Based:** Inspired by Plasma's clean minimal aesthetic - light backgrounds, bold typography, colorful accent blocks, and generous whitespace. Modern, professional fintech feel.

**Core Principles:**
- Clean and minimal: White space is a design element
- Bold simplicity: Large typography, simple layouts
- Color as accent: Use color blocks strategically for visual interest
- Trust through clarity: Professional, institutional aesthetic

---

## Color Palette

**Primary Colors:**
- Background: Pure white (#FFFFFF)
- Foreground: Near-black (#111111)
- Primary accent: Deep teal/forest (#2D5A4A)
- Primary foreground: White (#FFFFFF)

**Accent Colors (for color blocks):**
- Teal: #2D5A4A (primary accent)
- Mint: #7BC9A6 (light green)
- Olive: #8B8B4B (gold/olive)
- Orange: #FF6B35
- Blue: #0066FF
- Cream: #F5F5DC

**Neutrals:**
- Light gray: #F5F5F5 (card backgrounds, sections)
- Border: #E5E5E5
- Muted text: #666666

---

## Typography

**Font Stack:**
- Primary: Inter (clean sans-serif)
- Fallback: system-ui, -apple-system, sans-serif

**Hierarchy:**
- Hero Headline: text-4xl md:text-6xl, font-bold, leading-tight
- Section Headers: text-3xl md:text-4xl, font-bold
- Subheadings: text-xl md:text-2xl, font-medium
- Body: text-base md:text-lg, font-normal, leading-relaxed
- Captions/Labels: text-sm, text-muted-foreground
- Stats/Numbers: text-4xl md:text-5xl, font-bold

**Treatment:**
- Letter spacing: tracking-tight for headlines
- Line height: leading-tight for headlines, leading-relaxed for body

---

## Layout System

**Spacing Scale:** Generous whitespace
- Section vertical spacing: py-20 md:py-32
- Content gaps: gap-6 to gap-12
- Container: max-w-7xl with px-6 md:px-8

**Grid Strategy:**
- Features: Color block grid, various sizes
- Stats: Simple horizontal row with large numbers
- Partners: Logo row with minimal styling
- Newsletter: Split layout with colored background

---

## Component Library

**Navigation:**
- Clean white/transparent header
- Simple text links (no underlines, hover: text-foreground)
- Right-aligned dark CTA button
- Logo left with simple icon

**Hero Section:**
- Full-viewport background image with dark gradient wash
- Centered white text over image
- Navigation overlays hero (transparent)
- Simple CTA buttons

**Feature Cards:**
- Color block tiles in grid layout
- Icons on colored backgrounds
- Mix of sizes for visual interest
- No borders, solid color fills

**Stats Section:**
- Large bold numbers
- Small labels below
- Clean horizontal layout
- Optional icons above numbers

**Newsletter/CTA:**
- Teal (#2D5A4A) background section
- White text
- Simple email input + button
- Full-width section

**Footer:**
- Light gray or white background
- Multi-column link layout
- Clean, minimal styling
- System status indicator optional

---

## Animations

**Minimal, Purposeful:**
- Framer Motion fade-in on scroll
- Subtle transitions (0.3s ease)
- No excessive effects
- Hover: slight elevation/shadow on cards

---

## Accessibility

- High contrast (dark text on light backgrounds)
- Focus states: ring-2 ring-primary
- Keyboard navigation for all interactive elements
- ARIA labels for icon-only buttons

---

## Production Notes

- Responsive breakpoints: mobile-first, md: (768px), lg: (1024px)
- Light mode only (no dark theme toggle needed)
- SEO: Semantic HTML, proper heading hierarchy
- shadcn/ui components adapted for light theme
