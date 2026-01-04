# NomadPay

## Executive Summary

NomadPay is a non-custodial service that lets users convert crypto into instantly-issued virtual payment cards (Mastercard/partner rails) without mandatory KYC for low/medium value cards. Using on-chain locking, instant fiat conversion via liquidity partners, and zero-knowledge (ZK) proofs for privacy guarantees, NomadPay aims to provide sovereign spending: users keep custody of keys until the moment of issuance, then obtain a tokenized virtual card for global spending in minutes.

### Primary Value Props
- **Instant issuance** (<60s in ideal flow)
- **High privacy** (no personal data collection for standard limits) using ZK proofs and encrypted sessions
- **Non-custodial**: funds remain locked in user's control until issuance event
- **Broad merchant acceptance** (card rails + mobile wallet tokenization)

## Target Users & Use Cases

### Who
- Crypto holders who want to spend without selling on exchanges
- Privacy-conscious users who prefer minimal data exposure
- Freelancers and remote workers paid in crypto who need spendable fiat instantly
- Travelers and e-commerce shoppers

### Use Cases
- One-off or short-term virtual cards for online purchases
- Travel spending with immediate card creation for specific trips
- Merchant payments, subscription testing (non-reloadable cards)
- On-demand payroll payouts for gig workers (with compliance guardrails)

## Product & UX (User Flow)

Simple 5-step flow (web & eventual mobile):

1. **Choose amount & currency** (range: $5–$10,000; default KYC-free cap e.g. $500)
2. **Select payment method** (SOL, ETH, USDC, or multi-chain options). No wallet connect required for low value flow — but wallet signature flow is supported for advanced UX
3. **Send payment** to ephemeral address / smart contract. Smart contract locks funds and emits proof-ready event
4. **ZK proof + fiat conversion**: smart contract triggers liquidity partner to settle fiat equivalent; ZK circuit proves funds provenance/amount without revealing identity
5. **Card delivered instantly** in encrypted session (card number, expiry, CVV). Option to add to Apple/Google Pay

### UX Details
- "Create Card" modal with preset amounts and privacy label (e.g., "No KYC up to $500")
- Encrypted card reveal with single-view ephemeral display and option to copy or token-add to mobile wallet
- Transaction history showing on-chain tx hash and card usage (no PII stored)

## System Architecture (High Level)

### Modules
- **Client**: Web + mobile (future). Handles wallet interactions, form UX, encrypted session
- **Gateway Smart Contracts**: Accept funds, lock as escrow, generate issuance events, integrate with ZK proof verifier. Deployed cross-chain or per-chain bridges
- **ZK Service**: Prover to create succinct proofs attesting to required properties (e.g., balance locked, source chain confirmation) without revealing identity. Verifier can run on-chain or in a trusted verification layer
- **Fiat Settlement Layer (Off-chain)**: Partners (liquidity providers, acquirers) that convert incoming crypto to fiat and provision card funding with BIN sponsor
- **Card Issuance Engine**: Tokenizes and provisions virtual card via the issuer/processor API; produces card details and mobile wallet tokens
- **Encryption & Key Management**: End-to-end encrypted sessions for card reveal; ephemeral card storage (if any) is encrypted client-side
- **Monitoring & Risk Engine**: On-chain heuristics, velocity checks, AML scoring, device/fingerprint analysis — for soft-blocks and triggers for KYC escalation

### Data Flow (Simplified)
```
User → Smart Contract (lock) → ZK proof → Settlement Partner → Card Issuer → User (encrypted card)
```

## Security & Privacy Model

- **Non-custodial design**: funds remain controlled by user wallet and only become spendable by the issuance contract at issuance time. The platform never holds long-term custody
- **ZK proofs**: used to attest to the fact that required funds were locked on chain and sourced appropriately without disclosing wallet addresses or identity. ZK circuits are auditable and open source
- **Ephemeral card reveal**: card details shown only in a single encrypted session; not stored in plaintext on servers. Option to rotate/delete card server-side after issuance
- **Encryption**: TLS + end-to-end encryption for card reveal; AES-256 for any temporary server storage
- **Key principles**: minimal metadata retention, strict access logging, open audits for ZK protocols and smart contracts

## Product Variants & Limits

| Tier | KYC Level | Limit | Features |
|------|-----------|-------|----------|
| **Free Privacy Card** | No KYC | $0–$500 | Single issuance, non-reloadable |
| **Pro Card** | Light KYC | $500–$5,000 | Repeatable, optional account |
| **Business / High Volume** | Full KYC | High limits | Full issuer onboarding, reloadable virtual cards |
| **One-time Disposable** | No KYC | Varies | Single use, short TTL (e.g., 24h) |

## Monetization & Fees

- **Spread / conversion fee**: small margin on crypto→fiat conversion
- **Issuance fee**: flat fee per card (e.g., $1–$3) depending on value and speed
- **Subscription tiers**: optional monthly for power users with reduced fees and higher limits
- **Revenue share**: with issuing partner for ongoing card processing fees
- **Value-adds**: merchant integrations, payroll disbursement tooling, bulk issuance APIs

## User Preferences

Preferred communication style: Simple, everyday language.

## Technical Architecture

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

### Crypto & Blockchain
- ethers.js for Ethereum/EVM wallet interactions
- @solana/web3.js for Solana wallet interactions
- bs58 for base58 encoding

### Form & Validation
- React Hook Form for form state management
- Zod for schema validation
- drizzle-zod for database schema to Zod conversion

### Development Tools
- Replit-specific Vite plugins (error overlay, cartographer, dev banner)
- TypeScript with strict mode
- PostCSS with Tailwind and Autoprefixer

## MVP Roadmap

### Phase 0 — Research & Compliance (0–2 months)
- Legal review, BIN sponsor outreach, pilot jurisdiction selection, prototype ZK circuit design

### Phase 1 — Core MVP (2–5 months)
- Smart contract escrow + on-chain events for one chain (SOL or ETH)
- Simple web UI for "Create Card", encrypted card reveal, partner fiat settlement integration (sandbox)
- Low KYC cap (e.g., $100–$500) and basic risk checks

### Phase 2 — Pilot & Scale (5–9 months)
- Real issuer integration, mobile wallet tokenization, multi-chain support, ZK proof verifier audit, device risk signals, limited beta launch

### Phase 3 — Production (9–15 months)
- Full issuer partnerships, higher limits with KYC flows, advanced monitoring, API for partners, global rollout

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
  - X/Twitter link in footer now points to https://x.com/NomadPayFinance
  - Hero "Create Your Card" button links to /signup

### January 4, 2026
- **Project Restructure**:
  - Moved all files from Shadcn-Motion/ subfolder to root directory for proper deployment
- **Rebranding to NomadPay**:
  - Changed all brand references from ShadowSpend to NomadPay
  - Updated domain from shadowspend.com to nomadpay.finance
  - Updated social links to @NomadPayFinance
- **Updated Project Concept**:
  - Comprehensive product vision with non-custodial crypto-to-card service
  - ZK proofs for privacy-preserving transactions
  - Multi-tier product variants (Free Privacy Card, Pro Card, Business)
  - MVP roadmap with 4 phases
