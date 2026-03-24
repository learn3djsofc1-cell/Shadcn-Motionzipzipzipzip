# Nexa.Fin

## Overview

Nexa.Fin is a privacy-first crypto-to-virtual-card platform enabling instant conversion of cryptocurrency (SOL & ETH) into virtual Visa/Mastercard payment cards. It features zero-knowledge (ZK) identity verification, non-custodial wallet design, and AES-256 encryption for maximum financial privacy without traditional KYC.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions
The frontend is built with React 18 and TypeScript, utilizing Wouter for routing and TanStack React Query for state management. Styling is handled by Tailwind CSS with shadcn/ui for components, and Framer Motion for animations. Forms use React Hook Form with Zod validation. Typography uses Inter font.

**Dark Mode Theme**: The application uses a dark theme with:
- **Primary Background**: Black (#000000)
- **Primary Accent**: Lime-green (#D9FF9A) — HSL: 77 100% 80%
- **Card Backgrounds**: Dark gray (#111111) with white/10 borders
- **Text**: White with opacity variations (100%, 80%, 70%, 60%, 50%, 40%)

Auth pages (Login/Signup) feature solid black backgrounds with dark card containers, animated SVG backgrounds (hex grids, particle fields, network nodes, pulsing rings), and GlowLine accents on form cards. The dashboard uses dark sidebar navigation with lime-green accents. Virtual cards use dark gradients with lime-green highlights. Dashboard pages feature contextual animated SVG motifs (data flow lines, network nodes, pulse ring borders) for visual polish.

**Shared SVG Animation Library** (`client/src/components/ui/svg-animations.tsx`):
- `AnimatedHexGrid` — Animated hexagonal grid pattern background
- `FloatingOrb` — Floating gradient orb with drift animation
- `AnimatedShieldIcon` — Draw-on SVG shield with checkmark
- `AnimatedCircuitLines` — Circuit board line pattern
- `ParticleField` — Scattered animated particle dots
- `PulsingRing` — Concentric pulsing rings
- `DataFlowLines` — Horizontal data flow lines with node dots
- `NetworkNodes` — Connected node graph visualization
- `GlowLine` — Sweeping gradient glow line
- `PulseRingBorder` — Pulsing border ring for icons
- `AnimatedChipNFC` — Card chip with animated NFC waves
- `StepProgressConnector` — Animated step dots with progress connectors
- `AnimatedVerificationBadge` — Shield badge with draw-on check animation
- `MobileNavIndicator` — Animated active indicator for mobile nav
- `PageTransitionWrapper` — Smooth page entry animation (wraps all dashboard pages)
- `useMotionSafe` — Hook for prefers-reduced-motion support (all animations respect this)

**Brand Assets**:
- Logo: `attached_assets/Frame_1_1774329303899.png` (imported as `nexafinLogo`)
- Favicon: `client/public/favicon.png`
- X/Twitter: https://x.com/NexaFinBank

### Technical Implementations
- **Frontend**: React 18, TypeScript, Wouter, TanStack React Query, Tailwind CSS, shadcn/ui, Framer Motion, React Hook Form, Zod.
- **Backend**: Node.js with Express, TypeScript (ESM), esbuild for production, Vite for development.
- **API Style**: REST endpoints under `/api/*`.
- **Data Storage**: Drizzle ORM with PostgreSQL dialect. Uses `DatabaseStorage` backed by PostgreSQL. Drizzle Kit manages database schema (`npx drizzle-kit push`). Tables: `users`, `wallets`, `virtual_cards`, `newsletter_subscribers`.
- **ZK ID Authentication**: Users sign up with a password, and a unique ZK ID is generated. Login requires ZK ID and password. Session storage uses PostgreSQL with `express-session` and `connect-pg-simple`. Passwords are hashed with `bcryptjs`.
- **Virtual Cards**: Supports Visa (linked to SOL wallet) and Mastercard (linked to ETH wallet) with real-time balance display.
- **Security**: Log sanitization for sensitive fields (privateKey, fullNumber, CVV), fail-fast WALLET_ENCRYPTION_KEY validation at startup, AES-256 wallet encryption.

### Feature Specifications
- **Core User Flow**: Choose amount & currency, select payment method (SOL, ETH), send payment, ZK proof + fiat conversion, instant card delivery.
- **Privacy Model**: Non-custodial, ZK proofs for fund provenance without revealing identity, ephemeral card reveal in encrypted sessions, minimal metadata retention.
- **Product Tiers**:
    - **Starter** (Free): 1 virtual card, 1 wallet, $500/month limit.
    - **Pro** ($9.99/mo): Unlimited cards, multi-chain wallets, $10,000/month limit.
    - **Enterprise** (Custom): No limits, API access, dedicated account manager.
- **Dashboard Features**: Balance display, quick actions, stats, virtual card gallery (create, freeze/unfreeze, CVV reveal), transaction table, multi-crypto top-up, profile management, verification levels.

### System Design Choices
- **Project Structure**: `client/` for frontend, `server/` for backend, `shared/` for common types/schemas, `attached_assets/` for static content.
- **Security**: Non-custodial design, auditable ZK protocols, end-to-end encryption for card details, AES-256 for wallet keys.

## External Dependencies

- **Database**: PostgreSQL (via `DATABASE_URL` env var), Drizzle ORM, `connect-pg-simple` (for session storage).
- **UI Components**: Radix UI primitives, Embla Carousel, Recharts, Vaul.
- **Crypto & Blockchain**: `ethers.js` (EVM), `@solana/web3.js` (Solana), `bs58` (base58 encoding).
- **Form & Validation**: React Hook Form, Zod, `drizzle-zod`.
- **Development Tools**: Replit-specific Vite plugins, TypeScript (strict mode), PostCSS with Tailwind and Autoprefixer.
