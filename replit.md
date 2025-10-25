# TheVentureTrip - AI-Powered Travel Planning Platform

## Overview

TheVentureTrip is a comprehensive travel planning platform that combines flight booking, eSIM purchases, and AI-powered itinerary generation into a single, seamless experience. Built with a modern TypeScript stack, the application serves the Indian travel market with features including flight search and booking, instant eSIM activation for global connectivity, and personalized day-by-day trip planning powered by OpenAI's GPT-5.

The platform draws design inspiration from industry leaders like Airbnb (trust and visual storytelling), Booking.com (conversion-optimized flows), and Skyscanner (clean comparison interfaces) to create a professional yet inspiring travel planning experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data fetching
- React Hook Form with Zod for form validation and schema management

**UI Framework:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS with custom design system following the "new-york" style preset
- Inter font family (400-800 weights) for consistent typography
- Custom CSS variable system for theming (light/dark mode support)

**Component Architecture:**
- Page-level components: Landing, Flights, Esim, Planner, Dashboard, NotFound
- Shared layout components: Header with authentication state management
- 40+ reusable UI components from shadcn/ui (buttons, cards, forms, dialogs, etc.)
- Responsive design with mobile-first breakpoints

**State Management:**
- React Query for API data caching and synchronization
- React Hook Form for form state
- Session-based authentication state via API queries
- Toast notifications for user feedback

### Backend Architecture

**Technology Stack:**
- Node.js with Express.js server framework
- TypeScript for end-to-end type safety
- ESM module system throughout

**API Design:**
- RESTful endpoints under `/api/*` namespace
- Health check endpoint for monitoring
- Authentication routes integrated with Replit Auth
- Resource endpoints: flights, eSIM, itineraries, bookings

**Authentication & Authorization:**
- Replit OpenID Connect (OIDC) authentication integration
- Passport.js strategy for OIDC flow
- Express sessions with PostgreSQL session store (connect-pg-simple)
- Session-based authorization with `isAuthenticated` middleware
- 7-day session TTL with secure, httpOnly cookies

**AI Integration:**
- OpenAI GPT-5 integration for itinerary generation
- Structured JSON responses for itinerary content
- Custom prompt engineering for travel-specific recommendations
- Budget-aware and interest-based personalization

### Data Storage

**Database:**
- PostgreSQL via Neon serverless (with WebSocket support)
- Drizzle ORM for type-safe database queries
- Schema-first approach with TypeScript types generated from Drizzle schemas

**Data Models:**
- `users` - User profiles synchronized with Replit Auth
- `sessions` - Express session storage (required for authentication)
- `bookings` - Flight booking records
- `esimPurchases` - eSIM purchase transactions
- `itineraries` - AI-generated trip itineraries with JSONB content

**Database Design Patterns:**
- UUID primary keys using PostgreSQL's `gen_random_uuid()`
- Timestamp tracking (createdAt, updatedAt)
- Foreign key relationships with cascade behavior
- JSONB columns for flexible content storage (itinerary details, session data)
- Indexes on session expiration for performance

**Storage Layer:**
- Abstract `IStorage` interface for data operations
- `DatabaseStorage` implementation using Drizzle
- CRUD operations for all entity types
- Upsert patterns for user synchronization

### External Dependencies

**Third-Party Services:**
- **Replit Auth**: OpenID Connect authentication provider
- **OpenAI API**: GPT-5 model for itinerary generation (configurable via `OPENAI_API_KEY`)
- **Neon Database**: Serverless PostgreSQL hosting

**Required Environment Variables:**
- `DATABASE_URL` - PostgreSQL connection string
- `OPENAI_API_KEY` - OpenAI API authentication
- `SESSION_SECRET` - Express session encryption key
- `REPL_ID` - Replit deployment identifier
- `ISSUER_URL` - OIDC issuer URL (defaults to https://replit.com/oidc)
- `REPLIT_DOMAINS` - Allowed domains for OIDC

**NPM Dependencies (Key Packages):**
- `@neondatabase/serverless` - PostgreSQL client with WebSocket support
- `drizzle-orm` - Type-safe ORM
- `express` & `express-session` - Web server and session management
- `passport` & `openid-client` - OIDC authentication
- `@tanstack/react-query` - Data fetching and caching
- `react-hook-form` & `zod` - Form management and validation
- `@radix-ui/*` - Headless UI component primitives (20+ packages)
- `tailwindcss` - Utility-first CSS framework

**Development Tools:**
- `tsx` - TypeScript execution for development
- `esbuild` - Production bundling for server code
- `drizzle-kit` - Database migration management
- Vite plugins: runtime error overlay, Replit cartographer, dev banner

**Asset Management:**
- Generated images stored in `attached_assets/generated_images/`
- Static assets served via Vite in development, Express in production
- Font loading from Google Fonts (Inter family)

### Build & Deployment

**Development:**
- `npm run dev` - Starts Vite dev server with HMR and Express backend
- Concurrent client and server development with middleware mode
- WebSocket-based HMR for instant feedback

**Production:**
- `npm run build` - Vite builds client, esbuild bundles server
- Client output: `dist/public`
- Server output: `dist/index.js`
- `npm start` - Runs production server with static file serving

**Database Management:**
- `npm run db:push` - Pushes schema changes to database (development)
- Migrations stored in `./migrations` directory
- Schema defined in `shared/schema.ts` for full-stack type sharing