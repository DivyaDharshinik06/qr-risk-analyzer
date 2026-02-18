# QR Guard - AI Phishing Defense Platform

## Overview

QR Guard is an AI-powered security dashboard for detecting phishing attacks, payment diversion fraud, and merchant impersonation through QR code and URL analysis. Users submit suspicious URLs, QR code data, UPI payment IDs, or merchant names, and the system uses OpenAI to perform deep threat analysis including domain entropy evaluation, brand legitimacy checks, and attack scenario simulation. Results are stored in a PostgreSQL database and displayed in a dark-themed security dashboard with risk scoring and scan history.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (React + Vite)
- **Framework**: React with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) with pages: Home (dashboard/scanner), History (scan logs), Settings (configuration), and a 404 page
- **State Management**: TanStack React Query for server state, with custom hooks in `client/src/hooks/` for scan operations
- **UI Components**: shadcn/ui (New York style) built on Radix UI primitives, stored in `client/src/components/ui/`
- **Styling**: Tailwind CSS with CSS variables for theming. Dark mode security theme with slate/zinc backgrounds and status colors (green=safe, amber=warning, red=critical)
- **Animations**: Framer Motion for risk indicators and transitions
- **Charts**: Recharts for data visualization
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend (Express 5)
- **Framework**: Express 5 running on Node.js with TypeScript (tsx)
- **Entry point**: `server/index.ts` creates HTTP server, registers routes, serves static files in production or uses Vite dev middleware in development
- **API routes**: Defined in `server/routes.ts`, with route contracts specified in `shared/routes.ts` using Zod schemas
- **Key endpoints**:
  - `POST /api/analyze` - Submit URL/QR data for AI-powered threat analysis
  - `GET /api/scans` - List all scan history
  - `GET /api/scans/:id` - Get individual scan details
  - Chat/conversation CRUD endpoints via Replit integrations

### Shared Layer (`shared/`)
- **Schema**: `shared/schema.ts` defines database tables using Drizzle ORM with Zod validation via `drizzle-zod`
- **Routes**: `shared/routes.ts` defines typed API contracts with Zod input/output schemas
- **Models**: `shared/models/chat.ts` defines conversation and message tables for the chat integration

### Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Connection**: `server/db.ts` uses `pg.Pool` with `DATABASE_URL` environment variable
- **Schema push**: Use `npm run db:push` (drizzle-kit push) to sync schema to database
- **Tables**:
  - `scans` - Stores analysis results with URL, QR data, UPI ID, merchant name, risk score (0-100), and full JSON result
  - `conversations` - Chat conversation metadata
  - `messages` - Chat messages linked to conversations

### AI Integration
- **Provider**: OpenAI SDK configured with Replit AI Integrations environment variables (`AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL`)
- **Primary use**: Fraud detection analysis via structured prompts that evaluate QR payloads, domain entropy, brand legitimacy, URL structure anomalies, and payment redirection risks
- **Response format**: AI returns structured JSON with classification, confidence, risk severity, attack scenarios, and defensive recommendations

### Replit Integrations (`server/replit_integrations/`)
- **Chat**: Text-based conversation system with OpenAI streaming
- **Audio**: Voice chat with speech-to-text, text-to-speech, and audio streaming via AudioWorklet
- **Image**: Image generation using `gpt-image-1` model
- **Batch**: Generic batch processing utility with rate limiting and retries

### Build System
- **Development**: `npm run dev` runs tsx with Vite dev server middleware for HMR
- **Production build**: `npm run build` runs `script/build.ts` which builds client with Vite and server with esbuild, outputting to `dist/`
- **Server bundles** specific dependencies (listed in allowlist) to reduce cold start times

## External Dependencies

- **PostgreSQL**: Primary database, connected via `DATABASE_URL` environment variable. Required for all data persistence.
- **OpenAI API** (via Replit AI Integrations): Powers the fraud detection analysis engine. Configured through `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL` environment variables.
- **Google Fonts**: Inter and JetBrains Mono fonts loaded via CSS import; Architects Daughter, DM Sans, Fira Code, and Geist Mono loaded via HTML link tags.
- **npm packages of note**: `express` v5, `drizzle-orm` with `drizzle-kit`, `@tanstack/react-query`, `framer-motion`, `recharts`, `wouter`, `zod`, full shadcn/ui component library with Radix UI primitives.