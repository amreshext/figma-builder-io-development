# Financial Services Management Dashboard

A comprehensive financial services management platform built with React and Express.js, designed for bank employees and financial institution staff to efficiently manage customers, monitor transfers, detect fraud, and handle operational tasks.

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **React Router 6** - SPA routing with modern patterns
- **TypeScript/JSX** - Type-safe development with JSX syntax
- **TailwindCSS 3** - Utility-first CSS framework
- **Radix UI** - Accessible, unstyled UI components
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful, customizable icons
- **React Query** - Server state management and caching

### Backend
- **Express.js 5** - Fast, minimalist web framework
- **Node.js** - JavaScript runtime environment

### Development & Build Tools
- **Vite** - Fast build tool and development server
- **NPM** - Package manager for dependency management
- **Vitest** - Lightning fast unit testing framework
- **PostCSS** - CSS processing and transformation
- **Autoprefixer** - Automatic vendor prefixing

### UI & Design
- **TailwindCSS** - Responsive design system
- **Custom Components** - Pre-built UI component library
- **Responsive Design** - Mobile-first approach
- **Dark/Light Mode** - Theme switching capability (via next-themes)

### Deployment
- **Static Site Generation** - Optimized build output
- **Multiple Hosting Options** - Deploy to any static hosting provider
- **Environment Configuration** - Multiple deployment environments

## 📁 Project Structure

```
client/                   # React SPA frontend
├── pages/                # Route components
│   ├── Index.jsx        # Dashboard home page
│   ├── Customers.jsx    # Customer management
│   ├── CustomerDetails.jsx # Individual customer view
│   ├── Transfers.jsx    # Transfer operations
│   ├── TransferCreate.jsx # New transfer creation
│   ├── TransferDetails.jsx # Transfer details view
│   ├── Frauds.jsx       # Fraud detection module
│   └── NotFound.jsx     # 404 error page
├── components/
│   ├── dashboard/       # Dashboard-specific components
│   │   ├── TaskOverview.jsx     # Task management widget
│   │   ├── CaseOverview.jsx     # Case summary widget
│   │   ├── CaseAssignment.jsx   # Case distribution
│   │   └── QuickLinks.jsx       # Quick action links
│   ├── layout/          # Layout components
│   │   ├── Header.jsx   # Application header
│   │   └── Sidebar.jsx  # Navigation sidebar
│   ├── common/          # Shared components
│   │   └── Card.jsx     # Generic card component
│   └── ui/              # UI component library (Radix UI + TailwindCSS)
├── data/                # Mock data and constants
│   ├── customers.js     # Customer sample data
│   └── transfers.js     # Transfer sample data
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── global.css           # Global styles and Tailwind config

server/                   # Express API backend
├── index.js             # Server configuration and routes
└── routes/              # API route handlers
    └── demo.js          # Example API endpoints

shared/                   # Shared types and interfaces
└── api.ts               # API type definitions
```

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ 
- NPM (included with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd figma-builder-io
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

### Development Commands

```bash
npm run dev        # Start development server (client + server)
npm run build      # Production build
npm start          # Start production server
npm run typecheck  # TypeScript validation
npm test           # Run Vitest tests
npm run format.fix # Format code with Prettier
```

## 🔧 Customization

### Adding New Features

#### New Page Route
1. Create component in `client/pages/NewPage.jsx`
2. Add route in `client/App.jsx`:
```javascript
<Route path="/new-page" element={<NewPage />} />
```

#### New API Endpoint
1. Create route handler in `server/routes/new-endpoint.js`
2. Register in `server/index.js`

### Styling
- **TailwindCSS**: Utility-first styling approach
- **Custom Components**: Pre-built UI library in `client/components/ui/`
- **Theme Configuration**: Customize colors and design tokens in `client/global.css`

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deployment Options
- **Static Hosting**: Deploy the built React app to any static host (Netlify, Vercel, GitHub Pages, etc.)
- **Vercel**: Compatible with Vercel's deployment platform
- **Self-hosted**: Generate standalone executable with pkg

## 📊 Data Management

The application currently uses mock data for demonstration:
- Customer data in `client/data/customers.js`
- Transfer data in `client/data/transfers.js`

For production use, integrate with your preferred database solution and update the Express.js routes accordingly.
