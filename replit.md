# Overview

This is a modern web application for Fakepixel Giveaways (FxG), a gaming community website dedicated to hosting giveaways for Fakepixel Skyblock coins, in-game items, and ranks. The application is built as a full-stack monorepo with a React frontend and Express.js backend, featuring a Hypixel-inspired design with dark blue-gray backgrounds and green/gold accent colors. The website now uses a page-by-page structure instead of a single-page layout, with dedicated routes for different sections and comprehensive navigation between pages.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool and development server
- **Routing**: Wouter for client-side routing with dedicated pages (Home, Staff, Updates, Contact)
- **Styling**: Tailwind CSS with Hypixel-inspired color scheme (dark blue-gray backgrounds with green/gold accents)
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **State Management**: TanStack Query (React Query) for server state management and API interactions
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Layout**: Multi-page application with navigation bar and dedicated routes for each section

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with centralized route registration
- **Data Storage**: In-memory storage with interface-based design for easy database migration
- **Schema Validation**: Zod schemas shared between frontend and backend for consistent validation
- **Development Tools**: Hot reload with tsx, custom logging middleware for API monitoring

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe queries
- **Schema**: Two main tables - users (authentication) and contacts (form submissions)
- **Migration Strategy**: Drizzle Kit for schema migrations and database management
- **Connection**: Neon Database serverless PostgreSQL integration

## Build and Deployment
- **Development**: Concurrent frontend (Vite) and backend (tsx) processes
- **Production Build**: Vite for frontend assets, esbuild for backend bundling
- **File Structure**: Monorepo with shared types and schemas between client and server
- **Asset Management**: Tailwind compilation, PostCSS processing, and optimized bundling

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management

## UI and Design
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom gaming theme
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Lucide React**: Modern icon library for consistent iconography
- **React Icons**: Additional icon sets including social media icons

## Development Tools
- **Vite**: Fast build tool with HMR and development server
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment optimization for Replit platform

## Frontend Libraries
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Performant form library with minimal re-renders
- **Wouter**: Lightweight client-side routing solution
- **Date-fns**: Modern date utility library for date manipulation

## Backend Infrastructure
- **Express.js**: Web application framework for Node.js
- **Connect-pg-simple**: PostgreSQL session store for Express sessions
- **Zod**: Runtime type validation and schema validation library