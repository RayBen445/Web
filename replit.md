# PAIR - Productivity Application with Integrated Resources

## Overview

PAIR is a comprehensive web-based productivity platform that combines browsing capabilities, form building tools, productivity utilities, and user management in a single integrated application. Built with React on the frontend and Express.js on the backend, it provides users with a seamless experience for managing their digital workflow including search history, bookmarks, password management, form creation, note-taking, and file organization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom design tokens and Material Design-inspired shadows
- **State Management**: TanStack Query (React Query) for server state with custom query client configuration
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation schemas
- **Authentication**: Context-based auth provider with protected routes

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Authentication**: Passport.js with local strategy using scrypt for password hashing
- **Session Management**: Express sessions with PostgreSQL session store
- **Database ORM**: Drizzle ORM with type-safe schema definitions
- **API Design**: RESTful endpoints with comprehensive error handling and request logging

### Database Schema
The application uses PostgreSQL with the following main entities:
- **Users**: Core user authentication and profile data
- **Search History**: Tracking user search queries and results
- **Bookmarks**: URL bookmarking with folders and metadata
- **Passwords**: Encrypted password storage for password management
- **Forms**: Dynamic form builder with JSON field definitions
- **Form Responses**: User submissions to created forms
- **Notes**: Text-based note-taking functionality
- **Files**: File management and organization system

All tables use UUID primary keys with proper foreign key relationships and cascade deletions.

### Core Features
- **Browser Interface**: Custom web browser with search capabilities, bookmarking, and history tracking
- **Form Builder**: Drag-and-drop form creation with multiple field types (text, textarea, select, checkbox, radio, date)
- **Productivity Tools**: Integrated text editor, calculator, and file manager
- **User Authentication**: Secure registration and login with session persistence
- **Responsive Design**: Mobile-first approach with adaptive layouts

### Development Environment
- **Build System**: Vite with React plugin and TypeScript support
- **Development Tools**: Hot module replacement, error overlay, and Replit-specific development enhancements
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Path Aliases**: Organized imports using @ prefix for client components and @shared for common schemas

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection using Neon's serverless driver
- **drizzle-orm**: Type-safe database ORM with PostgreSQL dialect
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation
- **passport**: Authentication middleware with local strategy implementation
- **express-session**: Session management with PostgreSQL session store via connect-pg-simple

### UI and Component Libraries
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form handling with @hookform/resolvers for validation
- **tailwindcss**: Utility-first CSS framework with PostCSS processing
- **class-variance-authority**: Type-safe CSS class management
- **embla-carousel-react**: Touch-friendly carousel component

### Development and Build Tools
- **vite**: Fast build tool with React plugin and TypeScript support
- **@vitejs/plugin-react**: React integration for Vite
- **@replit/vite-plugin-runtime-error-modal**: Development error handling for Replit environment
- **tsx**: TypeScript execution engine for development server
- **esbuild**: Fast JavaScript bundler for production builds

### Utility Libraries
- **date-fns**: Modern date manipulation library
- **clsx**: Conditional className utility
- **cmdk**: Command palette implementation
- **wouter**: Minimalist routing library for React
- **ws**: WebSocket implementation for database connections

The application is configured for deployment on Replit with specific environment variable requirements for database connection and session management.