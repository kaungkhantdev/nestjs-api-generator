# NestJS API Starter - Template Generator

A flexible, feature-rich NestJS API template generator. Pick only the features you need!

## 🎯 Quick Start

```bash
npx nestjs-api-generator my-app
```

That's it! Follow the prompts to select your features.

> **Note:** You can also use `npx create-nestjs-api` for backward compatibility.

## ✨ Why This Generator?

- 🎨 **Composable** - Pick only what you need
- 🚀 **Production-Ready** - Battle-tested patterns
- 📦 **Dependency Resolution** - Automatic feature dependencies
- 🔧 **Zero Configuration** - Works out of the box
- 📚 **Well Documented** - Comprehensive guides

## 🏗️ Architecture

This is a **template generator**, not a boilerplate. The structure:

```
nestjs-api-generator/
├─ template/           # Base NestJS app + common utilities
├─ features/           # Opt-in feature overlays
│  ├─ auth/
│  ├─ users/
│  ├─ prisma/
│  ├─ s3/
│  └─ swagger/
└─ packages/
   └─ create-nestjs-api/  # The generator CLI (nestjs-api-generator)
```

### How It Works

1. **User runs:** `npx nestjs-api-generator my-app`
2. **CLI prompts:** Select features (auth, prisma, swagger, etc.)
3. **Generator:**
   - Copies `template/` as base
   - Overlays selected `features/`
   - Merges dependencies
   - Updates imports
   - Runs setup hooks
4. **Result:** Clean, minimal project with only what you need

## 🎨 Available Features

### Base Template (Always Included)

- NestJS framework
- TypeScript configuration
- Global exception filters
- Response transformation interceptor
- Validation pipes
- CORS & security (Helmet)
- Rate limiting
- API versioning
- Common utilities

### Optional Features

| Feature   | Description                | Dependencies      |
| --------- | -------------------------- | ----------------- |
| `prisma`  | PostgreSQL with Prisma ORM | None              |
| `users`   | User management module     | `prisma`          |
| `auth`    | JWT authentication         | `users`, `prisma` |
| `swagger` | OpenAPI documentation      | None              |
| `s3`      | AWS S3 file storage        | None              |

## 📦 Feature Structure

Each feature is self-contained:

```
features/auth/
├─ deps.json           # Dependencies, scripts, env vars
└─ src/                # Source files to overlay
   ├─ modules/
   │  └─ auth/
   └─ common/
      ├─ decorators/
      └─ guards/
```

### deps.json Format

```json
{
  "name": "auth",
  "description": "JWT authentication",
  "dependencies": {
    "@nestjs/jwt": "^11.0.2",
    "@nestjs/passport": "^11.0.5"
  },
  "devDependencies": {},
  "requires": ["users", "prisma"], // Auto-include
  "conflicts": [], // Mutually exclusive
  "scripts": {}, // Add to package.json
  "hooks": {
    "postInstall": "npm run setup" // Run after install
  },
  "envVars": {
    // Add to .env.example
    "JWT_SECRET": "change-me"
  },
  "imports": {
    // Auto-update app.module.ts
    "app.module.ts": {
      "add": "import { AuthModule } from './modules/auth/auth.module';",
      "module": "AuthModule"
    }
  }
}
```

## 🚀 Usage Examples

### Minimal API (No Database)

```bash
npx nestjs-api-generator my-api
# Select: swagger only
```

Result: NestJS + Swagger docs

### Full-Stack API

```bash
npx nestjs-api-generator my-api
# Select: prisma, users, auth, swagger, s3
```

Result: Complete API with auth, database, file uploads, docs

### Microservice

```bash
npx nestjs-api-generator my-microservice
# Select: prisma only
```

Result: Lightweight service with database access

## 🛠️ Development

### Adding a New Feature

1. **Create feature directory:**

   ```bash
   mkdir -p features/my-feature/src
   ```

2. **Add source files:**

   ```
   features/my-feature/
   └─ src/
      └─ modules/
         └─ my-feature/
            ├─ my-feature.module.ts
            ├─ my-feature.controller.ts
            └─ my-feature.service.ts
   ```

3. **Create deps.json:**

   ```json
   {
     "name": "my-feature",
     "description": "My awesome feature",
     "dependencies": {},
     "requires": [],
     "imports": {
       "app.module.ts": {
         "add": "import { MyFeatureModule } from './modules/my-feature/my-feature.module';",
         "module": "MyFeatureModule"
       }
     }
   }
   ```

4. **Test:**
   ```bash
   node packages/create-nestjs-api/bin/create-nestjs-api.js test-app
   ```

### Testing the Generator

```bash
# Test default features
node packages/create-nestjs-api/bin/create-nestjs-api.js test-app --yes

# Test custom selection
node packages/create-nestjs-api/bin/create-nestjs-api.js test-app

# Verify generated project
cd test-app
npm run build
npm run test
```

## 📚 Documentation

- [Generator CLI README](./packages/create-nestjs-api/README.md)
- [Template Structure](./template/README.md)
- [Feature Development Guide](./docs/FEATURES.md)
- [Contributing Guide](./CONTRIBUTING.md)

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Add your feature or fix
4. Test thoroughly
5. Submit a pull request

### Feature Requests

Have an idea for a new feature? Open an issue with:

- Feature name
- Description
- Dependencies
- Use case

## 📝 License

MIT © Kaung Khant Zaw

## 🙏 Credits

Built with:

- [NestJS](https://nestjs.com)
- [Prisma](https://prisma.io)
- [Passport](http://www.passportjs.org/)
- [Swagger](https://swagger.io)

## 🔗 Links

- [NPM Package](https://www.npmjs.com/package/nestjs-api-generator)
- [GitHub Repository](https://github.com/kaungkhantdev/nestjs-api-generator)
- [Issues](https://github.com/kaungkhantdev/nestjs-api-generator/issues)
- [Changelog](./CHANGELOG.md)

---

**⭐ If you find this useful, please star the repository!**
