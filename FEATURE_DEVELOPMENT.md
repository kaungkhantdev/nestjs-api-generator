# Feature Development Guide

This guide explains how to create, test, and maintain features for the NestJS API starter.

## Table of Contents

- [Feature Structure](#feature-structure)
- [Creating a New Feature](#creating-a-new-feature)
- [Testing Features](#testing-features)
- [Feature Dependencies](#feature-dependencies)
- [Best Practices](#best-practices)

## Feature Structure

Each feature follows this structure:

```
features/
└── my-feature/
    ├── deps.json           # Feature metadata and dependencies
    ├── src/                # Source code to be copied
    │   ├── modules/        # NestJS modules
    │   ├── config/         # Configuration files (*.config.ts)
    │   └── ...
    └── [other-dirs]/       # Additional directories (prisma/, etc.)
```

## deps.json Schema

```json
{
  "name": "feature-name",
  "description": "Brief description of the feature",
  "dependencies": {
    "package-name": "^1.0.0"
  },
  "devDependencies": {
    "dev-package": "^1.0.0"
  },
  "requires": ["other-feature"],
  "conflicts": [],
  "scripts": {
    "script-name": "command"
  },
  "envVars": {
    "ENV_VAR": "default_value"
  },
  "imports": {
    "app.module.ts": {
      "add": "import { MyModule } from './modules/my/my.module';",
      "module": "MyModule"
    }
  },
  "hooks": {
    "postInstall": "npm run some-command"
  }
}
```

### Required Fields

- **name** (string): Feature name
- **description** (string): Brief description
- **requires** (array): List of required feature dependencies

### Optional Fields

- **dependencies** (object): npm dependencies to add
- **devDependencies** (object): npm dev dependencies
- **conflicts** (array): Features that conflict with this one
- **scripts** (object): npm scripts to add
- **envVars** (object): Environment variables to add to .env.example
- **imports** (object): Module imports to inject into files
- **hooks** (object): Post-install commands

## Creating a New Feature

### Step 1: Create Feature Directory

```bash
mkdir -p features/my-feature/src
```

### Step 2: Create deps.json

```bash
cat > features/my-feature/deps.json << 'EOF'
{
  "name": "my-feature",
  "description": "My awesome feature",
  "dependencies": {},
  "devDependencies": {},
  "requires": [],
  "conflicts": [],
  "envVars": {},
  "imports": {}
}
EOF
```

### Step 3: Add Feature Code

Create your NestJS modules, controllers, services, etc. in `src/`:

```bash
# Example: Create a module
mkdir -p features/my-feature/src/modules/my
touch features/my-feature/src/modules/my/my.module.ts
touch features/my-feature/src/modules/my/my.service.ts
touch features/my-feature/src/modules/my/my.controller.ts
```

### Step 4: Add Config (Optional)

If your feature needs configuration:

```bash
mkdir -p features/my-feature/src/config
touch features/my-feature/src/config/my.config.ts
```

**Note:** Do NOT create `src/config/index.ts` - it's generated automatically!

### Step 5: Update deps.json

Add dependencies, env vars, and module imports:

```json
{
  "name": "my-feature",
  "description": "My awesome feature",
  "dependencies": {
    "some-package": "^1.0.0"
  },
  "requires": ["base-setup"],
  "envVars": {
    "MY_FEATURE_API_KEY": "your-api-key-here"
  },
  "imports": {
    "app.module.ts": {
      "add": "import { MyModule } from './modules/my/my.module';",
      "module": "MyModule"
    }
  }
}
```

## Testing Features

### Validate Feature Structure

```bash
node scripts/validate-features.js
```

This checks:

- ✓ deps.json is valid JSON
- ✓ Required fields exist
- ✓ Dependencies are correctly formatted
- ✓ Required features exist

### Test Individual Feature

```bash
node scripts/test-feature.js my-feature
```

This will:

1. Generate a test project with your feature
2. Verify all files are created
3. Run TypeScript compilation
4. Report success/failure

### Test Feature Combinations

```bash
node scripts/test-feature.js base-setup,my-feature,prisma
```

### Test All Features

```bash
node scripts/test-feature.js --all
```

## Feature Dependencies

### Specifying Requirements

Use the `requires` array to specify dependencies:

```json
{
  "name": "users",
  "requires": ["base-setup", "prisma"]
}
```

The generator will automatically include required features.

### Dependency Resolution

Dependencies are resolved recursively. If feature A requires B, and B requires C, all three will be installed.

## Best Practices

### 1. Keep Features Focused

Each feature should do one thing well:

- ✓ Good: `prisma` feature only handles database ORM
- ✗ Bad: `prisma-and-auth` feature combines unrelated concerns

### 2. Use Semantic Naming

- Use lowercase with hyphens: `my-feature`
- Be descriptive: `stripe-payments` not `payments`

### 3. Document Environment Variables

Always provide default values in `envVars`:

```json
{
  "envVars": {
    "FEATURE_API_KEY": "your-key-here",
    "FEATURE_ENABLED": "true"
  }
}
```

### 4. Config Files

- Each feature should have its own config: `feature.config.ts`
- Export a default function that returns config object
- Don't create `config/index.ts` (auto-generated)

Example config:

```typescript
export default () => ({
  myFeature: {
    apiKey: process.env.MY_FEATURE_API_KEY,
    enabled: process.env.MY_FEATURE_ENABLED === "true",
  },
});
```

### 5. Module Imports

Always provide proper imports for app.module.ts:

```json
{
  "imports": {
    "app.module.ts": {
      "add": "import { MyModule } from './modules/my/my.module';",
      "module": "MyModule"
    }
  }
}
```

### 6. Test Thoroughly

Before committing:

```bash
# Validate structure
node scripts/validate-features.js

# Test your feature alone
node scripts/test-feature.js my-feature

# Test with common combinations
node scripts/test-feature.js base-setup,my-feature
node scripts/test-feature.js base-setup,prisma,my-feature
```

### 7. Version Dependencies Carefully

- Use `^` for minor version flexibility
- Pin major versions to avoid breaking changes
- Test with latest versions regularly

## Example: Creating a Redis Feature

```bash
# 1. Create structure
mkdir -p features/redis/src/config
mkdir -p features/redis/src/modules/redis

# 2. Create deps.json
cat > features/redis/deps.json << 'EOF'
{
  "name": "redis",
  "description": "Redis caching with ioredis",
  "dependencies": {
    "ioredis": "^5.3.2",
    "@nestjs/cache-manager": "^2.2.0",
    "cache-manager": "^5.4.0",
    "cache-manager-ioredis-yet": "^2.1.1"
  },
  "requires": ["base-setup"],
  "envVars": {
    "REDIS_HOST": "localhost",
    "REDIS_PORT": "6379",
    "REDIS_PASSWORD": "",
    "REDIS_DB": "0"
  },
  "imports": {
    "app.module.ts": {
      "add": "import { RedisModule } from './modules/redis/redis.module';",
      "module": "RedisModule"
    }
  }
}
EOF

# 3. Create config
cat > features/redis/src/config/redis.config.ts << 'EOF'
export default () => ({
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD || undefined,
    db: parseInt(process.env.REDIS_DB || '0', 10),
  },
});
EOF

# 4. Create module (implementation here)
# ... create redis.module.ts, redis.service.ts, etc.

# 5. Test
node scripts/validate-features.js
node scripts/test-feature.js redis
```

## Troubleshooting

### "deps.json not found"

Make sure your feature directory has a `deps.json` file.

### "Required feature does not exist"

Check the `requires` array - all dependencies must exist in `features/`.

### "TypeScript compilation failed"

Check for:

- Import paths (use `@/` for src root)
- Missing dependencies in deps.json
- TypeScript errors in your code

### Test output directory

Tests create projects in `.test-output/`. You can inspect them for debugging:

```bash
ls -la .test-output/
cd .test-output/my-feature
npm run build  # Run build manually
```

## CI/CD Integration

Add to `.github/workflows/test.yaml`:

```yaml
- name: Validate features
  run: node scripts/validate-features.js

- name: Test features
  run: node scripts/test-feature.js --all
```

## Questions?

- Check existing features in `features/` for examples
- Read the main [README.md](./README.md)
- Open an issue on GitHub
