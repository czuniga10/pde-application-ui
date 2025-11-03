# PDE Application UI

A modern React application built with Next.js 16, JavaScript, and Tailwind CSS 4.

## Tech Stack

- **Framework:** [Next.js 16.0.1](https://nextjs.org) with App Router
- **Language:** JavaScript (no TypeScript)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com) (without PostCSS)
- **Development:** Turbopack for blazing-fast HMR
- **React:** 19.2.0
- **Code Quality:** ESLint

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd pde-application-ui
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

The development server uses **Turbopack** for lightning-fast hot module replacement. Changes to your code will be reflected instantly in the browser.

## Project Structure

```
pde-application-ui/
├── app/
│   ├── layout.js      # Root layout component
│   ├── page.js        # Home page component
│   └── globals.css    # Global styles with Tailwind CSS
├── public/            # Static assets
├── .gitignore
├── next.config.js     # Next.js configuration
├── package.json       # Dependencies and scripts
└── README.md         # This file
```

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production (uses Webpack)
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Styling

This project uses **Tailwind CSS 4** with its new architecture:
- No PostCSS configuration needed
- Native CSS imports with `@import "tailwindcss"`
- Built-in dark mode support
- Dynamic utility generation at runtime

Edit `app/globals.css` to customize global styles and CSS variables.

## Key Features

- ⚡ **Turbopack** - Up to 10x faster development builds
- 🎨 **Tailwind CSS 4** - Modern CSS framework without PostCSS
- 📱 **Responsive** - Mobile-first design approach
- 🌙 **Dark Mode** - System preference detection
- 🚀 **App Router** - Next.js 14+ routing system
- 📦 **Optimized** - Automatic code splitting and optimization

## Development Notes

- Edit `app/page.js` to modify the home page
- The layout in `app/layout.js` wraps all pages
- Tailwind utilities are available throughout the application
- Production builds automatically fall back to Webpack

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs) - Styling reference
- [React Documentation](https://react.dev) - React concepts and APIs

## License

[Add your license here]