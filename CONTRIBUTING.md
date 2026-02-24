# Contributing to NestJS API Starter

Thank you for your interest in contributing! This guide will help you get started.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Adding New Features](#adding-new-features)
- [Testing](#testing)

## Code of Conduct

Be respectful, inclusive, and constructive in all interactions.

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- Basic knowledge of NestJS and TypeScript

### Setup

```bash
# 1. Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/nestjs-api-generator.git
cd nestjs-api-generator

# 2. Install dependencies
npm install

# 3. Validate setup
npm run validate
```

## Development Workflow

### 1. Create a Branch

```bash
git checkout -b feat/my-new-feature
# or
git checkout -b fix/bug-description
```

### Branch Naming Convention

- `feat/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring
- `chore/description` - Maintenance tasks

### 2. Make Your Changes

```bash
# If adding a new feature
npm run create:feature

# If modifying existing code
# Edit files as needed

# Validate as you go
npm run validate
```

### 3. Test Your Changes

```bash
# Validate feature structure
npm run validate

# Test specific feature
npm run test:feature my-feature

# Test with combinations
npm run test:feature base-setup,my-feature,prisma

# Format code
npm run format
```

### 4. Commit Your Changes

We use [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git add .
git commit -m "feat(features): Add redis caching feature"
```

#### Commit Message Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Test updates
- `chore`: Maintenance tasks
- `ci`: CI/CD changes
- `build`: Build system changes

**Scopes:**

- `generator`: Generator CLI
- `features`: Feature system
- `auth`: Auth feature
- `prisma`: Prisma feature
- `users`: Users feature
- `s3`: S3 storage feature
- `swagger`: Swagger feature
- `base-setup`: Base setup feature
- `docs`: Documentation
- `ci`: CI/CD
- `deps`: Dependencies
- `scripts`: Scripts

**Examples:**

```bash
# Good commits
git commit -m "feat(auth): Add JWT refresh token support"
git commit -m "fix(generator): Handle missing deps.json gracefully"
git commit -m "docs(features): Update feature development guide"
git commit -m "chore(deps): Update dependencies"

# Bad commits (will be rejected)
git commit -m "Update stuff"
git commit -m "fix bug"
git commit -m "WIP"
```

**Note:** The pre-commit hook will:

- Validate all features
- Check code formatting
- Reject commits if validation fails

The commit-msg hook will:

- Validate commit message format
- Reject non-conventional commits

## Pull Request Process

### 1. Update Documentation

Ensure:

- [ ] README.md is updated if needed
- [ ] Feature guide is updated if adding/changing features
- [ ] Comments and JSDoc are added for new code

### 2. Run Final Tests

```bash
# Validate everything
npm run validate

# Test all features
npm run test:all

# Check formatting
npm run lint
```

### 3. Push and Create PR

```bash
git push origin feat/my-new-feature
```

Then create a Pull Request on GitHub with:

**Title:** Follow conventional commit format

```
feat(auth): Add JWT refresh token support
```

**Description Template:**

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update
- [ ] Refactoring
- [ ] Other (describe)

## Changes Made

- Added X feature
- Fixed Y bug
- Updated Z documentation

## Testing

- [ ] Validated with `npm run validate`
- [ ] Tested feature with `npm run test:feature`
- [ ] Tested combinations
- [ ] All CI checks pass

## Screenshots (if applicable)

Add screenshots here

## Related Issues

Closes #123
```

### 4. Code Review

- Address review comments
- Keep PR focused and small
- Update PR description if scope changes
- Be responsive to feedback

## Adding New Features

### Quick Start

```bash
# Interactive creation
npm run create:feature

# Follow prompts to create your feature
```

### Manual Creation

```bash
# 1. Create feature structure
mkdir -p features/my-feature/src/{config,modules/my-feature}

# 2. Create deps.json
cat > features/my-feature/deps.json << 'EOF'
{
  "name": "my-feature",
  "description": "Description",
  "dependencies": {},
  "requires": ["base-setup"],
  "envVars": {},
  "imports": {}
}
EOF

# 3. Add your code
# ... implement your feature ...

# 4. Test
npm run validate
npm run test:feature my-feature
```

### Feature Guidelines

1. **Keep it focused** - One feature = one responsibility
2. **Document thoroughly** - Add comments and update docs
3. **Provide defaults** - All env vars should have sensible defaults
4. **Test thoroughly** - Test alone and with combinations
5. **Follow patterns** - Look at existing features for examples

See [docs/adding-new-feature.md](docs/adding-new-feature.md) for detailed guide.

## Testing

### Test Commands

```bash
# Validate features
npm run validate

# Test single feature
npm run test:feature redis

# Test combination
npm run test:feature base-setup,redis,prisma

# Test all features
npm run test:all

# Test generator
npm run test:generator my-test-project --yes
```

### What Gets Tested

- ✅ deps.json structure and validity
- ✅ Required fields present
- ✅ Dependencies correctly formatted
- ✅ Feature generation works
- ✅ TypeScript compilation succeeds
- ✅ All files are created correctly

### CI/CD

GitHub Actions automatically:

- Validates all features
- Tests each feature individually
- Tests common combinations
- Runs on PRs and pushes

## Common Issues

### Husky hooks not running

```bash
npm run prepare
chmod +x .husky/pre-commit .husky/commit-msg
```

### Validation fails

```bash
# Check what's wrong
npm run validate

# Common issues:
# - Missing required fields in deps.json
# - Invalid JSON syntax
# - Non-existent required features
```

### Commit rejected

```bash
# Check commit message format
# Must be: type(scope): Subject

# Good:
git commit -m "feat(auth): Add feature"

# Bad:
git commit -m "Add feature"
```

## Getting Help

- 📖 Read [FEATURE_DEVELOPMENT.md](FEATURE_DEVELOPMENT.md)
- 📖 Read [docs/adding-new-feature.md](docs/adding-new-feature.md)
- 🐛 Check existing issues on GitHub
- 💬 Ask questions in GitHub Discussions
- 📧 Contact maintainers

## Recognition

Contributors will be:

- Listed in README.md
- Credited in release notes
- Acknowledged in the project

Thank you for contributing! 🎉
