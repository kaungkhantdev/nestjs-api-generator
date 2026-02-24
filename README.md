# NestJS API Starter

[![CI](https://github.com/kaungkhantdev/nestjs-api-generator/actions/workflows/ci.yml/badge.svg)](https://github.com/kaungkhantdev/nestjs-api-generator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![npm version](https://badge.fury.io/js/nestjs-api-generator.svg)](https://www.npmjs.com/package/nestjs-api-generator)

> **Flexible NestJS API template generator** - Pick only the features you need, powered by the latest NestJS.

## ✨ Features 

🎯 **Modular Architecture** - Choose exactly what you need
⚡ **Always Latest** - Uses `nest new` to generate the freshest NestJS project
🧩 **Feature-Based** - Add/remove features like building blocks
🔒 **Production-Ready** - Security, validation, and best practices built-in
📝 **Well-Documented** - Comprehensive guides and examples
🧪 **Fully Tested** - Automated testing for every feature

## 🚀 Quick Start

```bash
# Create a new project
npx nestjs-api-generator my-project

# Follow the prompts to select features
# ✓ Prisma ORM
# ✓ Users Module
# ✓ JWT Authentication
# ✓ Swagger Documentation
# ✓ S3 Storage

# Start developing
cd my-project
cp .env.example .env
npm run prisma:migrate:dev
npm run start:dev
```

## 📦 Available Features

| Feature        | Description                                                       | Dependencies    |
| -------------- | ----------------------------------------------------------------- | --------------- |
| **Base Setup** | ConfigModule, Throttler, Validation, CORS, Helmet, API Versioning | Always included |
| **Prisma**     | PostgreSQL database with Prisma ORM                               | -               |
| **Users**      | User CRUD with repository pattern                                 | Prisma          |
| **Auth**       | JWT authentication with Passport                                  | Users, Prisma   |
| **Swagger**    | OpenAPI/Swagger documentation                                     | -               |
| **S3**         | AWS S3 file storage with local fallback                           | -               |

## 📖 Documentation

- [Getting Started](#getting-started)
- [Adding New Features](docs/adding-new-feature.md)
- [Feature Development Guide](FEATURE_DEVELOPMENT.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## 💻 Usage

### Create a Project

```bash
# Interactive mode
npx create-nestjs-api my-project

# Skip prompts (default features)
npx create-nestjs-api my-project --yes

# Specify features via config (coming soon)
npx create-nestjs-api my-project --features=prisma,auth,swagger
```

### Generated Project Structure

```
my-project/
├── src/
│   ├── common/              # Shared utilities (from base-setup)
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── utils/
│   ├── config/              # Configuration files
│   │   ├── app.config.ts
│   │   ├── database.config.ts  # If prisma selected
│   │   ├── jwt.config.ts       # If auth selected
│   │   └── index.ts            # Auto-generated
│   ├── database/            # Database module (if prisma)
│   ├── modules/
│   │   ├── users/          # If users selected
│   │   └── auth/           # If auth selected
│   ├── shared/
│   │   └── storage/        # If s3 selected
│   ├── swagger/            # Swagger setup
│   ├── app.module.ts
│   └── main.ts
├── prisma/                 # If prisma selected
│   └── schema.prisma
├── .env.example
├── package.json
└── tsconfig.json
```

## 🛠️ Development

### For Contributors

```bash
# Clone the repository
git clone https://github.com/kaungkhantdev/nestjs-api-generator.git
cd nestjs-api-generator

# Install dependencies
npm install

# Create a new feature
npm run create:feature

# Validate features
npm run validate

# Test a specific feature
npm run test:feature my-feature

# Test all features
npm run test:all

# Format code
npm run format
```

### Project Scripts

```bash
npm run create:feature    # Interactive feature creation
npm run validate          # Validate all features
npm run test:feature      # Test specific feature
npm run test:all          # Test all features
npm run format            # Format code with Prettier
npm run lint              # Check code formatting
npm run lint:features     # Validate + lint
```

## 🎯 Creating Custom Features

### Quick Start

```bash
npm run create:feature
```

Follow the interactive prompts to create your feature skeleton.

### Manual Creation

```bash
# 1. Create feature structure
mkdir -p features/my-feature/src/{config,modules/my-feature}

# 2. Create deps.json
cat > features/my-feature/deps.json << 'EOF'
{
  "name": "my-feature",
  "description": "My awesome feature",
  "dependencies": {
    "some-package": "^1.0.0"
  },
  "requires": ["base-setup"],
  "envVars": {
    "MY_FEATURE_ENABLED": "true"
  },
  "imports": {
    "app.module.ts": {
      "add": "import { MyFeatureModule } from './modules/my-feature/my-feature.module';",
      "module": "MyFeatureModule"
    }
  }
}
EOF

# 3. Add your code...

# 4. Test
npm run validate
npm run test:feature my-feature
```

See [docs/adding-new-feature.md](docs/adding-new-feature.md) for detailed guide.

## 🤝 Contributing

We love contributions! Please read our [Contributing Guide](CONTRIBUTING.md) to learn about:

- Code of Conduct
- Development workflow
- Commit guidelines
- Pull request process
- Testing requirements

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Make your changes
4. Validate: `npm run validate`
5. Test: `npm run test:feature my-feature`
6. Commit: `git commit -m "feat(features): Add my feature"`
7. Push and create a Pull Request

## 📝 Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```bash
feat(auth): Add JWT refresh token support
fix(generator): Handle missing deps.json
docs(features): Update development guide
chore(deps): Update dependencies
```

Git hooks will automatically:

- ✓ Validate features before commit
- ✓ Check commit message format
- ✓ Run linting

## 🧪 Testing

Features are automatically tested in CI:

- ✅ Feature structure validation
- ✅ Individual feature generation
- ✅ Feature combination testing
- ✅ TypeScript compilation
- ✅ Code formatting

## 📋 Requirements

- Node.js 18+
- npm or yarn
- Git

## 📄 License

MIT © [Kaung Khant Zaw](https://github.com/kaungkhantdev)

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

## 📞 Contact

- Author: Kaung Khant Zaw
- Email: kaungkhantzaw.dev@gmail.com
- GitHub: [@kaungkhantdev](https://github.com/kaungkhantdev)

## 🙏 Acknowledgments

- Built with [NestJS](https://nestjs.com/)
- Inspired by modern development practices
- Thanks to all [contributors](https://github.com/kaungkhantdev/nestjs-api-generator/graphs/contributors)

---

**Happy coding! 🚀**
