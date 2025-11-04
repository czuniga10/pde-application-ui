# Contributing to PDE Application UI

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` for local development
4. Start development server: `npm run dev`

## Development Workflow

### Branch Naming Convention

Follow this pattern for branch names:

- `feature/JIRA-XXX-description` - New features
- `bug/JIRA-XXX-description` - Bug fixes
- `hotfix/JIRA-XXX-description` - Critical production fixes

Examples:

- `feature/PDE-1234-add-user-auth`
- `bug/PDE-5678-fix-navigation`
- `hotfix/PDE-9012-security-patch`

### Commit Conventions

Use conventional commit format:

- `feat: add new feature`
- `fix: resolve bug`
- `chore: update dependencies`
- `docs: update README`
- `test: add unit tests`
- `refactor: improve code structure`
- `style: format code`

Include JIRA ticket number when applicable:

```
feat(PDE-1234): add user authentication

- Implement login form
- Add JWT token handling
- Create auth context
```

### Pull Request Process

1. **Create feature branch** from `main`
2. **Make changes** following code standards
3. **Run quality checks**:
   ```bash
   npm run lint
   npm test
   npm run build
   ```
4. **Commit changes** with descriptive messages
5. **Push to GitHub** and create PR

### PR Checklist

Before submitting a PR, ensure:

- [ ] Code follows project style (Prettier & ESLint)
- [ ] All tests pass
- [ ] Build succeeds
- [ ] Documentation updated if needed
- [ ] JIRA ticket linked in PR title
- [ ] PR description explains changes

### Code Review Guidelines

Reviewers should check for:

- Functionality meets requirements
- Code follows established patterns
- Tests cover new functionality
- No security vulnerabilities
- Performance implications considered
- Documentation is clear

## Code Standards

### JavaScript Style

- No semicolons (enforced by Prettier)
- Single quotes for strings
- 2-space indentation
- Trailing commas in multi-line arrays/objects
- Maximum complexity of 7 (enforced by ESLint)

### Testing

- Write tests for all new features
- Maintain test coverage above 80%
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)

### Component Guidelines

- Keep components small and focused
- Use functional components with hooks
- Extract reusable logic to custom hooks
- Place components in `/src/components`

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Pre-commit Hooks

Husky runs automatically on commit to:

- Lint staged files
- Format with Prettier
- Ensure tests pass

If hooks fail, fix issues and try again.

## Deployment

Deployment happens automatically via GitHub Actions:

- **Feature branches** deploy to feature environment
- **Main branch** deploys to dev → stage → prod

## Questions?

Contact the PDE team or open an issue in the repository.
