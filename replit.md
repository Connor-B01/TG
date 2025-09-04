# TrueGroove - Vinyl Diagnostic Device UI

## Overview

TrueGroove is a mock user interface for a hardware + SaaS product that combines a clip-on vinyl diagnostic device with a gamified vinyl listening experience. The application scores record fidelity in real-time and creates an engaging social platform for vinyl enthusiasts to compare their collections, earn achievements, and optimize their listening setup.

The system provides comprehensive vinyl analysis through visual dashboards, detailed record breakdowns, community features, and achievement systems. It bridges the gap between audiophile precision and casual listening enjoyment through objective scoring and social gamification.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing without unnecessary complexity
- **State Management**: React Context API combined with useState for simple, predictable state management
- **UI Framework**: Tailwind CSS with shadcn/ui components for consistent, accessible design system

### Design System
- **Component Library**: shadcn/ui providing pre-built, customizable components with Radix UI primitives
- **Styling Approach**: Utility-first CSS with Tailwind, custom CSS variables for brand colors
- **Typography**: Poppins for headings (brand personality) and Inter for body text (readability)
- **Theme System**: Dark theme by default with light theme support via CSS variables
- **Responsive Design**: Mobile-first approach ensuring optimal experience across all devices

### Data Visualization
- **Charts**: Recharts library for responsive, animated data visualizations
- **Chart Types**: Line charts for frequency response, bar charts for distortion metrics, gauges for overall scores
- **Icons**: Lucide React for consistent, lightweight iconography throughout the interface

### Mock Data Strategy
- **Static Data**: All user interactions use predefined mock data sets for realistic user experience
- **No Backend**: Pure frontend implementation with simulated API responses and device states
- **Data Structure**: Comprehensive TypeScript interfaces for all data models ensuring type safety

### Page Architecture
- **Landing Page**: Hero section with product introduction and feature showcase
- **Dashboard**: Real-time scoring interface with detailed fidelity metrics
- **Record Detail**: Individual album analysis with charts and optimization recommendations
- **Community**: Social features including leaderboards and friend comparisons
- **Badges**: Achievement system with progress tracking and unlockable rewards
- **Settings**: User profile management and subscription plan information
- **Device Connection**: Wi-Fi setup flow and device pairing simulation

### Brand Implementation
- **Color System**: Deep Black backgrounds (#0D0D0D), Groove Blue primary (#3A8DFF), Warm Gold accents (#FFD166)
- **Visual Motifs**: Circular elements throughout UI reflecting vinyl record aesthetic
- **Card Design**: Rounded corners (rounded-2xl), soft shadows, clean layouts for premium feel

## External Dependencies

### Core Frontend Libraries
- **React 18**: Modern React with hooks and concurrent features
- **TypeScript**: Static typing for enhanced development experience and error prevention
- **Vite**: Fast build tool with hot module replacement and optimized bundling
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development

### UI and Visualization
- **@radix-ui/**: Complete set of accessible UI primitives for complex components
- **Recharts**: React-based charting library for audio analysis visualizations
- **Lucide React**: Icon library providing consistent visual elements
- **class-variance-authority**: Type-safe component variant system
- **clsx & tailwind-merge**: Utility functions for conditional CSS class handling

### Development and Build Tools
- **shadcn/ui**: Pre-built component system with customizable design tokens
- **Wouter**: Lightweight routing solution for single-page application navigation
- **@tanstack/react-query**: Data fetching and caching (prepared for future backend integration)

### Database Infrastructure (Prepared)
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL driver for cloud deployment
- **PostgreSQL**: Relational database system (configuration ready, not currently used)

### Development Utilities
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **ESLint & TypeScript**: Code quality and type checking tools
- **date-fns**: Date manipulation utilities for timestamp formatting

The application is architected as a progressive web application that can easily transition from mock data to live backend services, with database schemas and API structures already defined for future implementation.