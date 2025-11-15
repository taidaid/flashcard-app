# Pre-Commit Checklist

Use this checklist before committing code to ensure everything is ready.

## Code Quality Checks ✅

- [x] **Type Checking**: `npm run type-check` passes
- [x] **Linting**: `npm run lint` passes (or warnings documented)
- [x] **Formatting**: `npm run format:check` passes
- [x] **Tests**: `npm run test` passes (when tests exist)
- [x] **Coverage**: Meets minimum threshold (80% when tests exist)

## Documentation ✅

- [x] **README Updates**: All related READMEs updated
  - [x] Directory READMEs updated if files changed
  - [x] Root README updated if needed
  - [x] Usage examples updated if APIs changed

## Code Review ✅

- [x] **No Console Logs**: Debug console.logs removed (error logging is OK)
- [x] **No TODOs**: All TODOs addressed or documented
- [x] **Type Safety**: No `any` types (except in tests)
- [x] **Error Handling**: Proper error handling in place

## Git Status ✅

- [x] **Staged Files**: All relevant files staged
- [x] **Commit Message**: Clear, descriptive commit message
- [x] **No Sensitive Data**: No API keys, passwords, etc.

## Quick Commands

```bash
# Run all checks
npm run check

# Format code
npm run format

# Type check only
npm run type-check

# Lint only
npm run lint

# Check formatting only
npm run format:check
```

## Current Session Summary

### Completed Work

- ✅ Set up SQLite local storage for decks and cards
- ✅ Implemented database initialization and seeding
- ✅ Updated all screens to use async storage
- ✅ Created comprehensive workflow improvements:
  - README update requirements
  - Unit test requirements
  - Code quality checks
  - SonarQube linting integration
- ✅ Set up Jest testing framework
- ✅ Configured pre-commit hooks
- ✅ Updated all documentation

### Files Changed

- Database and storage utilities
- All screen components (async data loading)
- Workflow configuration files
- Documentation files

### Next Session Goals

- Work on data models
- Implement deck importing functionality
