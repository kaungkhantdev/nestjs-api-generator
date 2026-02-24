# nestjs-api-generator

Interactive CLI to generate a production-ready NestJS API with configurable features.

## 🚀 Quick Start

```bash
npx nestjs-api-generator my-app
```

Or using the create-\* convention:

```bash
npx create-nestjs-api my-app
npm create nestjs-api my-app
yarn create nestjs-api my-app
```

## 📦 What's Included

### Base Template

- **NestJS** - Latest version with best practices
- **TypeScript** - Type safety and modern JavaScript features
- **Validation** - Global pipes with class-validator
- **Exception Filters** - Custom error handling
- **Response Interceptor** - Standardized API responses
- **CORS** - Configured and ready to use
- **Helmet** - Security headers
- **Rate Limiting** - Throttler protection
- **API Versioning** - URI-based versioning

### Optional Features

#### 🔐 Authentication (`auth`)

- JWT-based authentication
- Local and JWT Passport strategies
- Access and refresh tokens
- Bcrypt password hashing
- Protected routes with guards
- **Requires:** `users`, `prisma`

#### 👤 Users Module (`users`)

- Full CRUD operations
- Soft delete support
- Base repository pattern
- Pagination DTOs
- **Requires:** `prisma`

#### 🗄️ Prisma ORM (`prisma`)

- PostgreSQL support
- Type-safe database access
- Migration management
- Prisma Studio integration
- Connection pooling with pg adapter

#### 📚 Swagger Documentation (`swagger`)

- Interactive API documentation
- Auto-generated from decorators
- JWT authentication UI
- Available at `/api` endpoint

#### ☁️ S3 Storage (`s3`)

- AWS S3 integration
- Local storage fallback
- File upload/download
- Pre-signed URLs
- Configurable file size limits

## 🎯 Usage

### Interactive Mode (Recommended)

```bash
npx nestjs-api-generator my-app
```

You'll be prompted to:

1. Enter project name
2. Select features to include

### Skip Prompts

```bash
npx nestjs-api-generator my-app --yes
```

This creates a project with default features: `prisma`, `users`, `auth`, `swagger`

## 📋 Example

```bash
$ npx nestjs-api-generator my-api

🚀 NestJS API Generator

✔ Project name: › my-api
✔ Select features to include: ›
  ◉ Prisma ORM - PostgreSQL database with Prisma ORM
  ◉ Users Module - User management with CRUD operations
  ◉ Authentication - JWT authentication with Passport
  ◉ Swagger Documentation - OpenAPI/Swagger docs
  ◯ S3 Storage - AWS S3 file storage

📦 Selected features: prisma, users, auth, swagger

✓ Project created!
✓ Dependencies installed!
✓ prisma setup complete

✅ Project created successfully!

📁 Next steps:

  cd my-api
  cp .env.example .env
  # Update .env with your configuration
  npm run prisma:migrate:dev
  npm run start:dev
```

## 🏗️ Project Structure

```
my-api/
├─ src/
│  ├─ main.ts
│  ├─ app.module.ts
│  ├─ common/              # Shared utilities
│  │  ├─ constants/
│  │  ├─ filters/
│  │  ├─ interceptors/
│  │  └─ utils/
│  ├─ database/            # Prisma (if selected)
│  ├─ modules/
│  │  ├─ auth/             # Auth (if selected)
│  │  └─ users/            # Users (if selected)
│  └─ shared/
│     └─ storage/          # S3 (if selected)
├─ prisma/                 # Prisma schema
├─ test/
├─ .env.example
└─ package.json
```

## ⚙️ Configuration

After generating your project:

1. **Copy environment file:**

   ```bash
   cp .env.example .env
   ```

2. **Update environment variables:**
   - `PORT` - Server port (default: 3000)
   - `NODE_ENV` - Environment (development/production)
   - `DATABASE_URL` - PostgreSQL connection string (if using Prisma)
   - `JWT_SECRET` - JWT secret key (if using auth)
   - `AWS_*` - AWS credentials (if using S3)

3. **Run database migrations** (if using Prisma):

   ```bash
   npm run prisma:migrate:dev
   ```

4. **Start development server:**
   ```bash
   npm run start:dev
   ```

## 🔧 Available Scripts

```bash
npm run start:dev       # Start in watch mode
npm run build           # Build for production
npm run start:prod      # Start production server
npm run test            # Run tests
npm run lint            # Lint code
```

If you selected Prisma:

```bash
npm run prisma:generate      # Generate Prisma Client
npm run prisma:migrate:dev   # Run migrations (dev)
npm run prisma:studio        # Open Prisma Studio
```

## 🌟 Features

### Automatic Dependency Resolution

The CLI automatically includes required dependencies. For example:

- Selecting `auth` automatically includes `users` and `prisma`
- No need to manually track dependencies

### Smart File Merging

- Merges `package.json` dependencies and scripts
- Auto-imports modules in `app.module.ts`
- Combines `.env.example` variables

### Post-Install Hooks

- Runs `prisma generate` automatically after installation
- Sets up everything needed to start coding immediately

## 🤝 Contributing

Contributions are welcome! Please see the main repository for guidelines.

## 📝 License

MIT

## 🔗 Links

- [Repository](https://github.com/kaungkhantdev/nestjs-api-generator)
- [Issues](https://github.com/kaungkhantdev/nestjs-api-generator/issues)
- [NestJS Documentation](https://docs.nestjs.com)
