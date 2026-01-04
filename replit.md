# ShadowSpend

## Overview

ShadowSpend is a crypto-to-virtual-card platform that enables users to create instant virtual cards funded by cryptocurrency. The application emphasizes privacy, non-custodial flows, and compliance options. Users can generate disposable virtual cards without KYC for low-value transactions, with optional verified identity for higher limits. Cards work with Apple/Google Pay and are accepted at merchants in 180+ countries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **Component Library**: shadcn/ui (Radix UI primitives with custom styling)
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Typography**: Inter (clean sans-serif) for modern professional aesthetic
- **Theme**: Light mode with Plasma-inspired design - white background, teal (#2D5A4A) accent, colorful feature blocks

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **Build Tool**: esbuild for production bundling, Vite for development
- **API Style**: REST endpoints under `/api/*`

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client/server)
- **Current Storage**: In-memory storage implementation (`MemStorage`) with interface ready for PostgreSQL migration
- **Migrations**: Drizzle Kit manages database migrations in `./migrations`

### Project Structure
```
├── client/          # React frontend
│   └── src/
│       ├── components/ui/  # shadcn/ui components
│       ├── pages/          # Route pages
│       ├── hooks/          # Custom React hooks
│       └── lib/            # Utilities and query client
├── server/          # Express backend
├── shared/          # Shared types and schemas
└── attached_assets/ # Static content/copy
```

### Build & Development
- Development: Vite dev server with HMR, proxied through Express
- Production: Vite builds to `dist/public`, esbuild bundles server to `dist/index.cjs`
- Path aliases: `@/*` maps to `client/src/*`, `@shared/*` maps to `shared/*`

## External Dependencies

### Database
- PostgreSQL (configured via `DATABASE_URL` environment variable)
- Drizzle ORM for type-safe queries
- connect-pg-simple for session storage

### UI Components
- Radix UI primitives (accordion, dialog, dropdown, tabs, etc.)
- Embla Carousel for carousel functionality
- Recharts for data visualization
- Vaul for drawer components

### Form & Validation
- React Hook Form for form state management
- Zod for schema validation
- drizzle-zod for database schema to Zod conversion

### Development Tools
- Replit-specific Vite plugins (error overlay, cartographer, dev banner)
- TypeScript with strict mode
- PostCSS with Tailwind and Autoprefixer

## Recent Changes

### December 31, 2025
- **ZK ID Authentication System**:
  - Users signup with password only - unique ZK ID generated automatically (format: `zk_` + 32 hex chars)
  - Login requires ZK ID + password - no email needed
  - PostgreSQL session storage with express-session
  - Password hashing with bcryptjs
  - Protected routes redirect to /login if not authenticated
  - Dashboard displays user's ZK ID in sidebar footer
  - Signup success page shows ZK ID with copy-to-clipboard functionality
  - Landing page updated with Login/Get Started buttons linking to /login and /signup

- **Full Dashboard Web Application**:
  - Production-grade dashboard UI with shadcn/ui Sidebar navigation
  - **Overview Page**: Balance display (with hide/show toggle), quick actions, stats cards, recent activity panels
  - **Cards Page**: Virtual card gallery with 3D card visualization, create card modal, freeze/unfreeze, CVV reveal, copy to clipboard
  - **Transactions Page**: Filterable transaction table with search, type/status filters, transaction details modal
  - **Top Up Page**: Multi-crypto support (USDT TRC20/ERC20, USDC, BTC, ETH), QR code display, quick amounts, deposit history
  - **Settings Page**: Profile management, 2FA toggle, password change, verification levels (Basic/Standard/Premium with Selective Disclosure), notification preferences
  - Responsive design for all dashboard pages
  - Consistent design system matching landing page (teal accent, Inter font, light theme)
  - Empty states with helpful CTAs for cards/transactions
  - Route structure: /dashboard, /dashboard/cards, /dashboard/transactions, /dashboard/topup, /dashboard/settings

- **Complete Visual Redesign to Plasma-Inspired Light Theme**:
  - Changed from dark theme to clean, minimal light theme
  - Font changed from JetBrains Mono to Inter sans-serif
  - Primary accent color: Deep teal (#2D5A4A)
  - Color block accents: Mint (#7BC9A6), Olive (#8B8B4B), Orange (#FF6B35), Blue (#0066FF)
  - Navigation: Scroll-responsive header (transparent over hero, white background when scrolled)
  - Hero: Full-bleed cityscape background image with dark gradient wash
  - Features: Colorful block grid layout with icons on colored backgrounds
  - Stats: Large bold numbers with $0 fees visual block
  - Pricing: Clean cards with highlighted Standard tier in teal
  - Newsletter: Teal background section with decorative color blocks
  - Footer: Multi-column layout with system status indicator
  - All content preserved from previous version
  - Responsive design for all breakpoints
- **Privacy-First KYC Bridge messaging**:
  - Selective Disclosure, Zero-Knowledge Attestations, Verifiable Identity Tokens
  - Pricing tiers: Basic (no verification), Standard (selective disclosure), Enterprise (multi-attestor)
  - Tagline: "Privacy when you want it. Compliance when you need it."

- **Virtual Cards with Wallet-Linked Balances**:
  - Two card types: Visa (linked to SOL wallet) and Mastercard (linked to ETH wallet)
  - Maximum 2 cards per user (one of each type)
  - Real-time balance display from corresponding crypto wallet
  - Card number prefixes: Visa starts with 4532, Mastercard starts with 5412

### January 1, 2026
- **Production-Ready Session Configuration**:
  - Added `trust proxy` for proper cookie handling behind Replit proxy
  - Added `sameSite: lax` for secure cross-origin cookie behavior
  - Fixed signup/login redirects to use `window.location.href` for full page reload
  - Ensures session is properly recognized after authentication
- **Fixed Card Deletion Error Toast**:
  - Toast now shows clean error message instead of raw JSON
  - Uses direct fetch() for proper error parsing
- **Updated Social Links**:
  - X/Twitter link in footer now points to https://x.com/ShadowSpendX
  - Hero "Create Your Card" button links to /signup