# x402,402,402x Solana Token Explorer

## Overview

This is a Solana token explorer application designed to provide real-time analytics and information for SPL tokens on the Solana blockchain. The application features a search-first interface where users can query tokens and view comprehensive market data, trading information, and social links. Built with a modern tech stack including React, Express, and shadcn/ui components, it emphasizes a clean, responsive design optimized for crypto analytics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, configured with custom aliases and hot module replacement
- **Wouter** for lightweight client-side routing (single-page application)
- Component-first architecture with reusable UI elements

**UI Design System**
- **shadcn/ui** component library (New York style variant) providing accessible, customizable components
- **Radix UI** primitives for accessible component foundations
- **Tailwind CSS** for utility-first styling with custom theme configuration
- Dark mode support with localStorage-based theme persistence
- Design follows modern Web3 aesthetics with gradient accents, glass-morphism effects, and hero-first layouts
- Custom spacing system and responsive breakpoints defined in Tailwind config

**State Management**
- **TanStack Query (React Query)** for server state management, data fetching, and caching
- Configured with custom query functions and error handling
- No global client state management (relies on server state and local component state)

**Styling Architecture**
- Custom CSS variables for theming (defined in `index.css`)
- Elevation states for interactive elements (`--elevate-1`, `--elevate-2`)
- Separate color schemes for light and dark modes
- Utility classes for hover and active states
- Typography using Inter (primary) and JetBrains Mono (monospace for addresses/hashes)

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript running in ESM mode
- Middleware stack includes JSON body parsing with raw body preservation for webhook verification
- Custom logging middleware for API request tracking

**API Design**
- RESTful API endpoints under `/api` prefix
- Token search endpoint: `GET /api/tokens/search?query={string}`
- Token details endpoint: `GET /api/tokens/:address`
- Error handling with appropriate HTTP status codes

**Data Storage Strategy**
- **Storage Interface Pattern**: Abstract `IStorage` interface allows for flexible backend implementations
- Current implementation: `MemStorage` (in-memory storage for development)
- Designed to support database integration via Drizzle ORM (PostgreSQL prepared)
- User authentication schema defined but not fully implemented

**Development vs Production**
- Development: Vite dev server with HMR integrated into Express
- Production: Pre-built static assets served from Express
- Environment-specific configuration via `NODE_ENV`

### Data Storage Solutions

**Database Configuration (Prepared)**
- **Drizzle ORM** configured for PostgreSQL with Neon Database serverless driver
- Schema defined in `shared/schema.ts` with user table (username/password authentication)
- Migration system configured via `drizzle-kit` but not actively used
- Connection string via `DATABASE_URL` environment variable

**Current Storage**
- In-memory storage implementation (`MemStorage` class)
- Token data structure includes: price, market cap, volume, liquidity, social links, creator info, supply metrics
- User management methods (getUser, getUserByUsername, createUser) defined but minimal usage

### Authentication & Authorization

**Authentication Setup (Minimal Implementation)**
- User schema supports username/password authentication
- Password hashing and session management not implemented in current codebase
- No active authentication middleware on API routes
- Prepared for future implementation with session-based auth

### External Dependencies

**Blockchain Data Sources**
The application is designed to integrate with Solana blockchain data providers:
- **DexScreener API**: Market data, trading pairs, liquidity
- **Jupiter Aggregator**: Price feeds and swap data
- **Pump.fun**: Token creation and social information

Note: API integration code not present in repository; storage layer provides interface for external data

**UI Libraries & Frameworks**
- **Radix UI Components**: Comprehensive set of accessible primitives (dialogs, dropdowns, tooltips, etc.)
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icon sets (SiX, SiDiscord for social platforms)
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel/slider functionality
- **date-fns**: Date formatting and manipulation

**Development Tools**
- **TypeScript**: Full type safety across client, server, and shared code
- **ESBuild**: Production bundling for server code
- **PostCSS + Autoprefixer**: CSS processing
- **Replit Development Plugins**: Runtime error overlay, cartographer, dev banner (development only)

**Form Handling**
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **@hookform/resolvers**: Validation integration
- **drizzle-zod**: Generate Zod schemas from Drizzle schemas