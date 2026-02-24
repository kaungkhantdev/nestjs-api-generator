# {{PROJECT_NAME}}

A production-ready NestJS API starter with best practices and modern architecture.

## Features

- NestJS framework with TypeScript
- Global exception filters and response transformation
- API versioning
- CORS & security (Helmet)
- Rate limiting with Throttler
- Environment-based configuration
- Input validation with class-validator

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the example environment file and update with your values:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Application
PORT=3000
NODE_ENV=development
APP_NAME="NestJS API"
APP_URL=http://localhost:3000
API_PREFIX=api
API_VERSION=1

# CORS (comma-separated origins)
CORS_ORIGINS=

# Database (if using Prisma)
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"

# JWT Authentication (if using auth)
JWT_SECRET="your-secret-key-change-this"
JWT_EXPIRATION="7d"
JWT_REFRESH_SECRET="your-refresh-secret-key-change-this"
JWT_REFRESH_EXPIRATION="30d"
```

### 3. Database Setup (if using Prisma)

Run migrations:

```bash
npm run prisma:migrate:dev
```

Generate Prisma client:

```bash
npm run prisma:generate
```

### 4. Start Development Server

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000/api/v1`

### 5. Access API Documentation (if using Swagger)

Open your browser and navigate to:

```
http://localhost:3000/api/docs
```

## Available Scripts

### Development

- `npm run start:dev` - Start in watch mode
- `npm run start:debug` - Start in debug mode

### Production

- `npm run build` - Build the application
- `npm run start:prod` - Start production server

### Database (Prisma)

- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate:dev` - Run migrations in development
- `npm run prisma:migrate:deploy` - Deploy migrations to production
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:format` - Format schema file
- `npm run prisma:validate` - Validate schema file

### Testing

- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage
- `npm run test:e2e` - Run end-to-end tests

### Code Quality

- `npm run lint` - Lint and fix code
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── common/              # Shared utilities, decorators, guards, filters
│   ├── constants/       # Application constants
│   ├── decorators/      # Custom decorators
│   ├── dto/            # Common DTOs
│   ├── filters/        # Exception filters
│   ├── guards/         # Auth and role guards
│   ├── interceptors/   # Response transformation interceptors
│   ├── interfaces/     # Shared interfaces
│   └── utils/          # Utility functions
├── config/             # Configuration files
│   ├── app.config.ts   # App configuration
│   ├── database.config.ts  # Database configuration
│   ├── jwt.config.ts   # JWT configuration
│   └── index.ts        # Export all configs
├── database/           # Database service (Prisma)
├── modules/            # Feature modules
│   ├── auth/          # Authentication module
│   └── users/         # Users module
├── shared/            # Shared modules (storage, etc.)
└── main.ts            # Application entry point
```

## Environment Variables

See `.env.example` for all available environment variables and their descriptions.

## API Endpoints

### Health Check

- `GET /` - Application health check

### Authentication (if enabled)

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user
- `POST /api/v1/auth/refresh` - Refresh access token

### Users (if enabled)

- `GET /api/v1/users` - Get all users (paginated)
- `GET /api/v1/users/:id` - Get user by ID
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

## Security

- **Helmet** - Sets various HTTP headers for security
- **CORS** - Configurable cross-origin resource sharing
- **Rate Limiting** - Protects against brute-force attacks
- **Validation** - Input validation with class-validator
- **JWT Authentication** - Secure token-based authentication (if enabled)
- **Password Hashing** - Bcrypt for secure password storage (if auth enabled)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
