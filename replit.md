# BookCraft - Digital Book Creator & Reader

## Overview

BookCraft is a full-stack web application for creating and reading digital books. Users can create unlimited books with custom covers, write and edit multi-page content, and read their books in a distraction-free reader mode. The application features a dual-mode design philosophy: a tool-rich creation mode for editing and a clean, content-focused reading mode.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (alternatives: React Router was considered but Wouter chosen for smaller bundle size)

**UI Component System**
- Shadcn UI with Radix UI primitives providing accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom design system using CSS variables for theming (light/dark mode support)
- Typography system: Sans-serif for UI elements, serif fonts available for book content

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local React state (useState/useRef) for component-level UI state
- No global state management library (Redux/Zustand) - chose server-first approach to minimize client complexity

**Key Design Patterns**
- Component composition with reusable UI primitives
- Custom hooks for shared logic (e.g., `use-mobile`, `use-toast`)
- Optimistic updates with TanStack Query mutations for responsive UI
- Debounced auto-save in the editor to reduce server requests

### Backend Architecture

**Runtime & Framework**
- Node.js with Express.js for the HTTP server
- TypeScript for type safety across the stack
- ESM modules for modern JavaScript standards

**API Design**
- RESTful API with resource-based endpoints (`/api/books`, `/api/books/:id/pages`)
- JSON request/response format
- Validation using Zod schemas derived from Drizzle ORM schema

**Storage Layer**
- Abstract storage interface (`IStorage`) for flexibility
- In-memory storage implementation (`MemStorage`) for development
- Drizzle ORM configured for PostgreSQL with Neon serverless driver
- Schema-first approach: database schema defined in TypeScript, migrations generated automatically

**Database Schema**
- Books table: Stores book metadata (title, cover settings)
- Pages table: Stores page content with foreign key to books, includes page ordering
- Cascade deletes: When a book is deleted, all associated pages are automatically removed
- User table present but not actively used (legacy/future authentication support)

### External Dependencies

**Database**
- Neon Serverless PostgreSQL for production data storage
- WebSocket connection pooling for efficient database queries
- Environment variable `DATABASE_URL` required for database connection

**UI Component Libraries**
- Radix UI: Comprehensive set of 20+ accessible component primitives (dialogs, dropdowns, etc.)
- Embla Carousel: Carousel/slider functionality
- Lucide React: Icon library for consistent iconography

**Development Tools**
- Drizzle Kit: Database migration management and schema push
- Replit-specific plugins for development experience (error overlay, cartographer, dev banner)

**Form & Validation**
- React Hook Form with Hookform Resolvers for form state management
- Zod for runtime schema validation
- Drizzle-Zod for generating Zod schemas from database schema

**Styling & Design**
- PostCSS with Autoprefixer for CSS processing
- Class Variance Authority (CVA) for component variant management
- Tailwind Merge for resolving conflicting Tailwind classes
- Custom font loading: DM Sans, Geist Mono, Fira Code, Architects Daughter

**Date Handling**
- date-fns for date formatting and manipulation

**Key Architectural Decisions**

1. **Monorepo Structure**: Shared TypeScript types between client and server via `@shared` path alias to ensure type consistency
2. **Development vs Production**: Separate entry points (`index-dev.ts` vs `index-prod.ts`) with Vite middleware in dev mode and static serving in production
3. **Auto-save Strategy**: Debounced content updates in the editor to balance data safety with server load
4. **Page Management**: Pages are separate entities from books, allowing for efficient updates of individual pages without reloading entire book
5. **Cover Customization**: Book covers are configurable with preset colors, separate from page content for flexible design