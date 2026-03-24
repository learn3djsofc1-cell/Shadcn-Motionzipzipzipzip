# NeonTap

## Overview

NeonTap is a non-custodial service enabling instant conversion of cryptocurrency into virtual payment cards (Mastercard/partner rails). It focuses on sovereign spending by allowing users to retain custody of funds until issuance, offering high privacy through zero-knowledge (ZK) proofs, and providing instant fiat conversion via liquidity partners. The service aims for broad merchant acceptance and targets crypto holders, privacy-conscious users, freelancers, and travelers. Key capabilities include instant card issuance (under 60 seconds), high privacy without mandatory KYC for low-value cards, and a non-custodial design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions
The frontend is built with React 18 and TypeScript, utilizing Wouter for routing and TanStack React Query for state management. Styling is handled by Tailwind CSS with shadcn/ui for components, and Framer Motion for animations. Forms use React Hook Form with Zod validation. The typography uses Chakra Petch font for a tech-forward aesthetic. 

**Dark Mode Theme**: The application uses a dark theme with:
- **Primary Background**: Black (#000000)
- **Primary Accent**: Red (#F81819)
- **Secondary Accent Shades**: #E01617, #C91415
- **Card Backgrounds**: Dark gray (#111111) with white/10 borders
- **Text**: White with opacity variations (100%, 80%, 70%, 60%)

Auth pages (Login/Signup) feature solid black backgrounds with dark card containers. The dashboard uses dark sidebar navigation with red accents. Virtual cards use dark gradients with red highlights.

### Technical Implementations
- **Frontend**: React 18, TypeScript, Wouter, TanStack React Query, Tailwind CSS, shadcn/ui, Framer Motion, React Hook Form, Zod.
- **Backend**: Node.js with Express, TypeScript (ESM), esbuild for production, Vite for development.
- **API Style**: REST endpoints under `/api/*`.
- **Data Storage**: Drizzle ORM with PostgreSQL dialect. Uses `DatabaseStorage` backed by PostgreSQL. Drizzle Kit manages database schema (`npx drizzle-kit push`). Tables: `users`, `wallets`, `virtual_cards`, `newsletter_subscribers`.
- **ZK ID Authentication**: Users sign up with a password, and a unique ZK ID is generated. Login requires ZK ID and password. Session storage uses PostgreSQL with `express-session` and `connect-pg-simple`. Passwords are hashed with `bcryptjs`.
- **Virtual Cards**: Supports Visa (linked to SOL wallet) and Mastercard (linked to ETH wallet) with real-time balance display.

### Feature Specifications
- **Core User Flow**: Choose amount & currency, select payment method (SOL, ETH, USDC), send payment to smart contract, ZK proof + fiat conversion, instant card delivery.
- **Privacy Model**: Non-custodial, ZK proofs for fund provenance without revealing identity, ephemeral card reveal in encrypted sessions, minimal metadata retention.
- **Product Variants**:
    - **Free Privacy Card**: No KYC, up to $500, single issuance, non-reloadable.
    - **Pro Card**: Light KYC, $500–$5,000, repeatable, optional account.
    - **Business / High Volume**: Full KYC, high limits, reloadable virtual cards.
    - **One-time Disposable**: No KYC, varying limits, short TTL.
- **Monetization**: Spread/conversion fee, issuance fee, subscription tiers, revenue share with issuing partners, value-added services.
- **Dashboard Features**: Balance display, quick actions, stats, recent activity, virtual card gallery (create, freeze/unfreeze, CVV reveal), filterable transaction table, multi-crypto top-up, profile management, 2FA, password change, verification levels.

### System Design Choices
- **Modules**: Client (web/mobile), Gateway Smart Contracts (cross-chain fund locking), ZK Service (prover/verifier), Fiat Settlement Layer (off-chain partners), Card Issuance Engine, Encryption & Key Management, Monitoring & Risk Engine.
- **Data Flow**: User → Smart Contract (lock) → ZK proof → Settlement Partner → Card Issuer → User (encrypted card).
- **Security**: Non-custodial design, auditable ZK protocols, end-to-end encryption for card details, AES-256 for temporary server storage.
- **Project Structure**: `client/` for frontend, `server/` for backend, `shared/` for common types/schemas, `attached_assets/` for static content.

## External Dependencies

- **Database**: PostgreSQL (via `DATABASE_URL` env var), Drizzle ORM, `connect-pg-simple` (for session storage).
- **UI Components**: Radix UI primitives, Embla Carousel, Recharts, Vaul.
- **Crypto & Blockchain**: `ethers.js` (EVM), `@solana/web3.js` (Solana), `bs58` (base58 encoding).
- **Form & Validation**: React Hook Form, Zod, `drizzle-zod`.
- **Development Tools**: Replit-specific Vite plugins, TypeScript (strict mode), PostCSS with Tailwind and Autoprefixer.