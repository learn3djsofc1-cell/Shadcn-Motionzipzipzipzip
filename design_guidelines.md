# EtheraPay Design Guidelines

## Design Approach
**Reference-Based:** Inspired by Plasma's clean minimal aesthetic - light backgrounds, bold typography, colorful accent blocks, and generous whitespace. Modern, professional fintech feel.

**Core Principles:**
- Clean and minimal: White space is a design element
- Bold simplicity: Large typography, simple layouts
- Color as accent: Use color blocks strategically for visual interest
- Trust through clarity: Professional, institutional aesthetic

---

## Color Palette

**Simplified 2-Color Palette:**
- Background: Pure white (#FFFFFF)
- Primary accent: Vibrant purple (#8F37FF)
- Primary foreground: White (#FFFFFF)
- Foreground: Near-black (#111111)

**Purple Opacity Variations:**
- Purple 100%: #8F37FF (buttons, CTAs, hero background)
- Purple 90%: rgba(143, 55, 255, 0.9)
- Purple 80%: rgba(143, 55, 255, 0.8)
- Purple 70%: rgba(143, 55, 255, 0.7)
- Purple 10%: rgba(143, 55, 255, 0.1) (light accent backgrounds)
- Purple 5%: rgba(143, 55, 255, 0.05) (very light backgrounds)

**Neutrals:**
- White: #FFFFFF (all section backgrounds)
- Border: #E5E5E5
- Muted text: #666666

---

## Typography

**Font Stack:**
- Primary: Chakra Petch (tech-forward sans-serif)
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
- Purple (#8F37FF) background section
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
