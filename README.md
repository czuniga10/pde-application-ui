# PDE Application UI

A modern React application built with Next.js 16, JavaScript, and Tailwind CSS 4.

## Tech Stack

- **Framework:** [Next.js 16.0.1](https://nextjs.org) with App Router
- **Language:** JavaScript (no TypeScript)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com) (without PostCSS)
- **Development:** Turbopack for blazing-fast HMR
- **React:** 19.2.0
- **Testing:** Vitest with React Testing Library
- **Code Quality:** ESLint, Prettier, Husky

## Getting Started

### Prerequisites

- Node.js 18+ (recommend 20.x)
- npm 9+

### Installation

1. Clone the repository:

```bash
git clone [repository-url]
cd pde-application-ui
```

2. Install dependencies:

```bash
npm ci
```

3. Set up environment variables:

```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Run development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
pde-application-ui/
├── src/
│   ├── app/              # Next.js App Router pages and layouts
│   │   ├── layout.js     # Root layout component
│   │   ├── page.js       # Home page component
│   │   └── globals.css   # Global styles with Tailwind CSS
│   ├── components/       # Reusable React components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions and helpers
│   └── api/             # API utilities and services
├── public/              # Static assets
├── test/               # Test configuration and utilities
├── .github/
│   └── workflows/      # GitHub Actions CI/CD pipelines
├── docs/
│   └── decisions/      # Architecture decision records
├── .env.example        # Environment variables template
├── .husky/            # Git hooks configuration
├── .prettierrc        # Prettier code formatting config
├── eslint.config.mjs  # ESLint configuration
├── jsconfig.json      # JavaScript path aliases
├── next.config.js     # Next.js configuration
├── vitest.config.js   # Vitest testing configuration
├── package.json       # Dependencies and scripts
├── CONTRIBUTING.md    # Contribution guidelines
└── README.md         # This file
```

## Available Scripts

### Development

- `npm run dev` - Start development server with Turbopack (port 3000)
- `npm run build` - Build for production (uses Webpack)
- `npm start` - Start production server

### Testing

- `npm test` - Run tests with Vitest
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report

### Code Quality

- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Auto-fix ESLint issues
- `npm run prettier:check` - Check code formatting
- `npm run prettier:write` - Auto-format code

### Analysis

- `npm run analyze` - Analyze bundle size with @next/bundle-analyzer

## Environment Variables

Configuration is managed through environment variables. See `.env.example` for available options:

| Variable                        | Description                                  | Default                   |
| ------------------------------- | -------------------------------------------- | ------------------------- |
| `NEXT_PUBLIC_APP_NAME`          | Application name                             | PDE Application UI        |
| `NEXT_PUBLIC_APP_ENV`           | Environment (development/staging/production) | development               |
| `NEXT_PUBLIC_API_URL`           | Public API endpoint                          | http://localhost:3000/api |
| `API_BASE_URL`                  | Backend API URL (server-side only)           | http://localhost:8080     |
| `NEXT_PUBLIC_FEATURE_AUTH`      | Enable authentication features               | false                     |
| `NEXT_PUBLIC_FEATURE_ANALYTICS` | Enable analytics                             | false                     |

Variables prefixed with `NEXT_PUBLIC_` are available in the browser.

## Development Workflow

### Path Aliases

The project uses path aliases for cleaner imports:

```javascript
import Button from '@components/Button'
import useAuth from '@hooks/useAuth'
import { formatDate } from '@lib/utils'
```

Configured in `jsconfig.json`:

- `@components` → `src/components`
- `@hooks` → `src/hooks`
- `@lib` → `src/lib`
- `@api` → `src/api`
- `@app` → `src/app`

### Code Standards

- **ESLint** enforces code quality with React and accessibility rules
- **Prettier** ensures consistent formatting (no semicolons, single quotes)
- **Complexity limit** of 7 for functions
- **Husky** pre-commit hooks run linting on staged files

### Testing Strategy

- Unit tests with Vitest and React Testing Library
- Test files use `.test.js` or `.spec.js` suffix
- Tests located next to source files
- Coverage reports available via `npm run test:coverage`

## Deployment

Deployment is automated via GitHub Actions:

### Environments

- **Feature branches** → Feature environment
- **Main branch** → Dev → Stage → Prod (sequential)

### CI/CD Pipeline

- Triggered on push to feature branches and main
- Runs lint, test, and build steps
- Uses CHG platform workflow library
- Artifacts retained for 30 days

## Performance

### Build Optimization

- **Turbopack** in development for fast HMR
- **Webpack** in production with optimizations
- Source maps enabled in development, disabled in production
- Bundle analyzer available for size optimization

### Bundle Size

- Target: <500KB initial load
- Monitor with `npm run analyze`
- Code splitting handled automatically by Next.js

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on:

- Branch naming conventions
- Commit message format
- Pull request process
- Code review guidelines

## Architecture Decisions

See `/docs/decisions` for architecture decision records (ADRs) documenting key technical choices.

## Support

For questions or issues:

- Open a GitHub issue
- Contact the PDE team

## License

[Specify your license here]
