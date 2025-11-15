# Development Workflow

This document outlines the development workflow and quality standards for the Anki-Compatible Flashcard App.

## Quality Standards

### 1. README Updates

**Rule**: Always update related README files when changing code.

- When adding new files/functions → Update directory README
- When changing APIs → Update usage examples
- When modifying features → Update feature documentation
- See [`.cursor/rules/readme-updates.mdc`](.cursor/rules/readme-updates.mdc) for details

### 2. Unit Tests

**Rule**: Always add unit tests when adding or modifying code.

- New functions/components → Add tests
- Bug fixes → Add regression tests
- Minimum coverage: 80%
- Critical paths: 100% coverage
- See [`.cursor/rules/unit-tests.mdc`](.cursor/rules/unit-tests.mdc) for details

### 3. Code Quality Checks

**Rule**: Always run all quality checks before committing.

Required checks:

- Type checking (`npm run type-check`)
- Linting (`npm run lint`)
- Tests (`npm run test`)
- Coverage (`npm run test:coverage`)
- Static analysis (`npm run analyze`)
- Formatting (`npm run format:check`)

See [`.cursor/rules/code-quality-checks.mdc`](.cursor/rules/code-quality-checks.mdc) for details

### 4. SonarQube Linting

**Rule**: Code must pass SonarQube static analysis.

- Integrated via `eslint-plugin-sonarjs`
- Checks for code smells, bugs, and security issues
- Cognitive complexity limits enforced
- Duplicate code detection

## Available Scripts

### Development

```bash
npm start          # Start Expo development server
npm run ios        # Run on iOS Simulator
npm run android    # Run on Android Emulator
npm run web        # Run in web browser
```

### Quality Checks

```bash
npm run type-check      # TypeScript type checking
npm run lint            # ESLint linting
npm run lint:fix        # Auto-fix linting issues
npm run test            # Run tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage report
npm run test:ci         # Run tests for CI/CD
npm run format          # Auto-format code with Prettier
npm run format:check    # Check code formatting
npm run analyze         # Run linting and type-checking
npm run check           # Run all quality checks
```

## Pre-commit Hook

The pre-commit hook automatically runs:

1. Type checking
2. Linting
3. Formatting check
4. Tests with coverage

If any check fails, the commit is blocked.

## Workflow Checklist

Before committing code:

- [ ] Code changes complete
- [ ] README files updated
- [ ] Unit tests added/updated
- [ ] `npm run check` passes
- [ ] All tests passing
- [ ] Coverage meets threshold (80%)

## CI/CD Integration

These checks are also run in CI/CD:

- Pull requests must pass all checks
- Main branch is protected
- Automated quality gates prevent merging failing code

## Testing

### Running Tests

```bash
npm test                 # Run all tests
npm run test:watch       # Watch mode for development
npm run test:coverage    # Generate coverage report
```

### Writing Tests

Test files should be co-located with source files:

- `src/utils/storage.ts` → `src/utils/storage.test.ts`
- `src/components/DeckCard.tsx` → `src/components/DeckCard.test.tsx`

See [`.cursor/rules/unit-tests.mdc`](.cursor/rules/unit-tests.mdc) for test examples and best practices.

## Code Coverage

- **Minimum**: 80% overall coverage
- **Critical Paths**: 100% coverage (database operations, API calls, business logic)
- Coverage reports generated in `coverage/` directory

## Static Analysis

SonarQube rules are enforced via ESLint:

- Cognitive complexity limits
- Duplicate code detection
- Code smell detection
- Security vulnerability scanning

## Getting Help

- See individual Cursor rules in `.cursor/rules/` for detailed guidelines
- Check `README.md` files in each directory for documentation standards
- Review `jest.config.js` for test configuration
- Review `.eslintrc.js` for linting rules
