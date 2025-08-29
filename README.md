# React + Vite + Material-UI Template

A comprehensive, production-ready React template built with Vite, TypeScript, Material-UI, and modern development tools. This template provides a solid foundation for building scalable web applications with advanced features including PWA support, environment-specific builds, and comprehensive developer tooling.

## 🚀 Features

- **⚡ Vite** - Fast build tool with Hot Module Replacement (HMR)
- **⚛️ React 18** - Latest React with concurrent features
- **🎨 Material-UI v6** - Comprehensive component library with custom wrapper system
- **📱 PWA Support** - Progressive Web App with offline capabilities
- **🔧 TypeScript** - Full type safety and developer experience
- **🌍 Environment Management** - Multiple environment configurations (dev, uat, prod)
- **🎯 Redux Toolkit** - State management with modern Redux patterns
- **🧭 React Router v6** - Client-side routing with enhanced router system
- **🎨 Theme System** - Advanced theming with dark/light mode support
- **📊 Bundle Analysis** - Built-in bundle size analysis tools
- **🔒 Security** - Content Security Policy and security headers
- **♿ Accessibility** - Built-in accessibility features and testing
- **🧪 Testing Ready** - Pre-configured testing environment
- **📋 ESLint + Prettier** - Code quality and formatting

## 📋 Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd react-vite-materialui-template

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build:prod
```

## 🏗️ Project Structure

```text
src/
├── assets/           # Static assets (images, fonts, icons)
├── common/           # Shared utilities and configurations
├── components/       # Reusable components and UI library
├── configs/          # Application and component configurations
├── context/          # React Context providers and definitions
├── helper/           # Utility functions and common helpers
├── hooks/            # Custom React hooks
├── layouts/          # Page layouts and layout components
├── lib/              # Third-party library configurations
├── model/            # Domain models and business types
├── pages/            # Application pages and views
├── routers/          # Routing configuration and guards
├── styles/           # Global styles and CSS
└── types/            # API types and response/request interfaces
```

### 📁 Folder Descriptions

#### `assets/`

Contains static assets that are used throughout the application.

- **Images** - Photos, illustrations, logos
- **Fonts** - Custom font files
- **Icons** - SVG icons and icon assets

#### `common/`

Shared configurations and utilities used across the entire application.

- **Axios instance** - Pre-configured HTTP client
- **Constants** - Application-wide constants and enums
- **Shared configurations** - Common settings and configurations

#### `components/`

Comprehensive component library organized by functionality.

- **Common components** - Reusable UI components
- **Material-UI wrappers** - Enhanced MUI components with custom functionality
- **Page-specific components** - Components dedicated to specific pages
- **Layout components** - Headers, footers, navigation components

Key component categories:

- `mui/` - Custom Material-UI wrapper components
- `app-layout/` - Application layout components
- `data-table/` - Advanced data table components
- `loading-skeleton/` - Loading state components
- `error-boundary/` - Error handling components

#### `context/`

React Context providers for global state management.

- **Theme context** - Theme switching and configuration
- **User context** - User authentication and profile data
- **Notification context** - Global notification system
- **PWA context** - Progressive Web App state management

#### `helper/`

Utility functions and common helpers for the application.

- **utils.ts** - General utility functions used app-wide
- **constants.ts** - Helper-specific constants
- **types.ts** - Type definitions for utilities
- **lazy-loading.tsx** - Code splitting and lazy loading utilities

#### `configs/`

Configuration files for the application and specific components.

- **Application configs** - App-wide configuration settings
- **Component configs** - Page or component-specific configurations
- **Environment configs** - Environment-specific settings

#### `hooks/`

Custom React hooks for reusable logic.

- **State management hooks** - Custom state management logic
- **API hooks** - Data fetching and API interaction
- **UI hooks** - User interface interaction hooks
- **Utility hooks** - General purpose custom hooks

#### `layouts/`

Layout definitions and components for different page structures.

- **Main layout** - Primary application layout
- **Auth layout** - Authentication pages layout
- **Admin layout** - Administrative interface layout
- **Shared components** - Headers, footers, navigation

#### `lib/`

Third-party library configurations and integrations.

- **Redux** - State management with Redux Toolkit
- **API clients** - HTTP client configurations
- **External services** - Third-party service integrations

#### `model/`

Domain-specific type definitions and business models.

- **Page-specific enums** - Enums for specific pages or features
- **Component types** - Types for modals, forms, and UI components
- **Business models** - Core business logic types
- **UI state types** - Interface state definitions

#### `pages/`

Application pages and view components.

- **Public pages** - Landing pages, marketing pages
- **Protected pages** - Authenticated user pages
- **Admin pages** - Administrative interface
- **Error pages** - 404, 500, and other error pages

#### `routers/`

Routing configuration and navigation logic.

- **Route definitions** - Application route structure
- **Route guards** - Authentication and authorization
- **Enhanced routing** - Advanced routing features
- **Navigation utilities** - Routing helper functions

#### `styles/`

Global styles and CSS definitions.

- **Global styles** - Application-wide CSS
- **Component styles** - Specific component styling
- **Theme definitions** - Material-UI theme customization
- **Responsive styles** - Mobile and tablet optimizations

#### `types/`

API and external service type definitions.

- **API request types** - Request payload interfaces
- **API response types** - Response data interfaces
- **Endpoint types** - API endpoint definitions
- **External service types** - Third-party service interfaces

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start development server (dev mode)
npm run dev:uat          # Start development server (UAT mode)

# Building
npm run build            # Build for production
npm run build:dev        # Build for development
npm run build:uat        # Build for UAT environment
npm run build:prod       # Build for production
npm run build:analyze    # Build with bundle analysis

# Preview
npm run preview          # Preview production build
npm run preview:uat      # Preview UAT build
npm run preview:prod     # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run prettier         # Check Prettier formatting
npm run prettier:fix     # Fix Prettier formatting
npm run format           # Format code and fix linting
npm run type-check       # Run TypeScript type checking

# Utilities
npm run to-dfunc         # Convert arrow functions to declarations
npm run check-conflicts  # Check ESLint/Prettier conflicts
```

## 🌍 Environment Management

The template supports multiple environments with specific configurations:

- **Development** (`.env.dev`) - Local development
- **UAT** (`.env.uat`) - User Acceptance Testing
- **Production** (`.env.prod`) - Production deployment

Each environment has its own build command and configuration.

## 🎨 Material-UI Integration

This template features a custom Material-UI wrapper system that provides:

- **Enhanced components** with additional functionality
- **Consistent design system** across the application
- **Custom theming** with dark/light mode support
- **Type safety** for all component props
- **Easy customization** of Material-UI defaults

## 📱 PWA Features

Built-in Progressive Web App support includes:

- **Service Worker** for offline functionality
- **App manifest** for installation prompts
- **Push notifications** support
- **Background sync** capabilities
- **Update notifications** for new versions

## 🔒 Security Features

- **Content Security Policy** (CSP) headers
- **Environment variable validation**
- **Secure build configurations**
- **HTTPS enforcement** in production

## 🚀 Getting Started with Development

1. **Set up environment variables**

   ```bash
   cp .env.example .env.dev
   # Edit .env.dev with your local settings
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser** Navigate to `http://localhost:5173`

## 📚 Documentation

For detailed documentation on specific features:

- [PWA Configuration](./docs/PWA.md)
- [Offline Testing](./docs/OFFLINE_TESTING.md)
- Component documentation available in `/src/components/README.md`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
