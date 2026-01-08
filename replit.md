# EtheraPay

## Overview

EtheraPay is a non-custodial service enabling instant conversion of cryptocurrency into virtual payment cards (Mastercard/partner rails). It focuses on sovereign spending by allowing users to retain custody of funds until issuance, offering high privacy through zero-knowledge (ZK) proofs, and providing instant fiat conversion via liquidity partners. The service aims for broad merchant acceptance and targets crypto holders, privacy-conscious users, freelancers, and travelers. Key capabilities include instant card issuance (under 60 seconds), high privacy without mandatory KYC for low-value cards, and a non-custodial design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions
The frontend is built with React 18 and TypeScript, utilizing Wouter for routing and TanStack React Query for state management. Styling is handled by Tailwind CSS with shadcn/ui for components, and Framer Motion for animations. Forms use React Hook Form with Zod validation. The typography uses Chakra Petch font for a tech-forward aesthetic. The theme uses a simplified 2-color palette: white (#FFFFFF) backgrounds and vibrant purple (#8F37FF) as the primary accent with opacity variations (90%, 80%, 70%, 60%, 50%, 10%, 5%) for visual depth. Auth pages (Login/Signup) feature purple gradient backgrounds (from-[#8F37FF] via-[#7C2FE0] to-[#6B21A8]) with centered cards. The dashboard features a sidebar navigation with gray-50 background and white cards, with dedicated pages for Overview, Cards (with virtual card gradients), Transactions (filterable table), Top Up (multi-crypto support), and Settings. Virtual cards use purple gradients: Visa from #8F37FF to #6B21A8, Mastercard from #6B21A8 to #4C1D95.

### Technical Implementations
- **Frontend**: React 18, TypeScript, Wouter, TanStack React Query, Tailwind CSS, shadcn/ui, Framer Motion, React Hook Form, Zod.
- **Backend**: Node.js with Express, TypeScript (ESM), esbuild for production, Vite for development.
- **API Style**: REST endpoints under `/api/*`.
- **Data Storage**: Drizzle ORM with PostgreSQL dialect. Currently uses in-memory storage (`MemStorage`) with an interface ready for PostgreSQL migration. Drizzle Kit manages database migrations.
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