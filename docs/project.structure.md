# Project Structure

> **Note:** This guide applies to **generated projects**. If you're looking for the generator repository structure, see [STRUCTURE_OVERVIEW.md](../STRUCTURE_OVERVIEW.md).

## Generator Repository Structure

The **nestjs-api-generator** repository is now a template generator with the following structure:

```
nestjs-api-generator/
├─ template/          # Base NestJS + common utilities
├─ features/          # Opt-in feature overlays
└─ packages/          # create-nestjs-api CLI
```

See [STRUCTURE_OVERVIEW.md](../STRUCTURE_OVERVIEW.md) for details.

---

## Generated Project Structure

When you run `npx create-nestjs-api my-app`, the generated project will have this structure:

### Directory Philosophy

| Directory   | Purpose                                                       | Example                                         |
| ----------- | ------------------------------------------------------------- | ----------------------------------------------- |
| `config/`   | Environment & app configuration                               | App, Database, JWT, Storage configs             |
| `database/` | Database setup (Prisma) — _if selected_                       | `PrismaService`, `DatabaseModule`               |
| `common/`   | Reusable utilities, base classes & cross-cutting concerns     | Decorators, Guards, Filters, Repository pattern |
| `modules/`  | Feature modules (domain logic) — _if selected_                | Auth, Users                                     |
| `shared/`   | Infrastructure modules shared across features — _if selected_ | StorageModule                                   |

### Full Structure (All Features Selected)

```
my-app/
├── src/
│   ├── config/                             # Config (if auth/storage selected)
│   │   ├── app.config.ts
│   │   ├── database.config.ts
│   │   ├── jwt.config.ts
│   │   ├── storage.config.ts
│   │   └── index.ts
│   │
│   ├── database/                           # Prisma (if prisma selected)
│   │   ├── database.module.ts
│   │   └── prisma.service.ts
│   │
│   ├── common/                             # Always included
│   │   ├── constants/
│   │   │   └── routes.constant.ts
│   │   ├── decorators/                     # @Public, @Roles (if auth selected)
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── guards/                         # JwtAuthGuard, RoleGuard (if auth)
│   │   ├── interceptors/
│   │   │   └── transform.interceptor.ts
│   │   ├── utils/
│   │   │   └── parse-cors-origins.util.ts
│   │   ├── dto/                            # Pagination (if users selected)
│   │   └── repository/                     # Generic repository (if users selected)
│   │
│   ├── modules/                            # Feature modules
│   │   ├── auth/                           # If auth selected
│   │   │   ├── dto/
│   │   │   ├── interfaces/
│   │   │   ├── strategies/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   └── auth.service.ts
│   │   └── users/                          # If users selected
│   │       ├── dto/
│   │       ├── repositories/
│   │       ├── users.module.ts
│   │       ├── users.controller.ts
│   │       └── users.service.ts
│   │
│   ├── shared/                             # Infrastructure modules
│   │   └── storage/                        # If s3 selected
│   │       ├── interfaces/
│   │       ├── providers/
│   │       ├── storage.service.ts
│   │       ├── storage.controller.ts
│   │       └── storage.module.ts
│   │
│   ├── swagger/                            # Always included
│   │   └── setup.swagger.ts                # Real implementation if swagger selected
│   │
│   ├── app.module.ts
│   ├── app.controller.ts
│   ├── app.service.ts
│   └── main.ts
│
├── prisma/                                 # If prisma selected
│   └── schema.prisma
│
├── test/                                   # Generated for testing
├── .env.example
├── package.json
└── ... (config files)
```

## What's Always Included

Every generated project includes:

- ✅ NestJS 11 + TypeScript 5
- ✅ Global exception filters
- ✅ Response transformation interceptor
- ✅ Input validation (class-validator)
- ✅ CORS & Helmet security
- ✅ Rate limiting (Throttler)
- ✅ API versioning
- ✅ Common utilities

## Optional Features

Select during generation:

| Feature     | Adds                                                  |
| ----------- | ----------------------------------------------------- |
| **Prisma**  | `database/`, `prisma/`, ORM setup                     |
| **Users**   | `modules/users/`, `common/repository/`, `common/dto/` |
| **Auth**    | `modules/auth/`, `config/`, guards, decorators        |
| **Swagger** | Real `swagger/setup.swagger.ts`, API docs at `/api`   |
| **S3**      | `shared/storage/`, AWS S3 file uploads                |

## Repository Pattern (If Users Selected)

### Inheritance Chain

```
BaseRepository              → Prisma model access
  └── ReadRepository        → findById, findOne, findAll, count, exists
       └── WriteRepository  → create, update, delete, upsert, findOrCreate
            └── GenericRepository          → bulk ops + transactions
                 └── SoftDeletableRepository → softDelete, restore
```

### Usage Example

```ts
@Injectable()
export class UsersRepository extends GenericRepository<User> {
  constructor(prisma: PrismaService) {
    super(prisma, Prisma.ModelName.User);
  }

  // Add domain-specific methods
  async findByEmail(email: string): Promise<User | null> {
    return this.model.findUnique({ where: { email } });
  }
}
```

## Path Alias

`@/*` maps to `src/*` (configured in `tsconfig.json`):

```ts
import { GenericRepository } from "@/common/repository";
import { PrismaService } from "@/database/prisma.service";
import configuration from "@/config";
```

## Adding a New Feature Module

1. Create folder: `src/modules/<name>/`
2. Follow the pattern: `module.ts`, `controller.ts`, `service.ts`, `dto/`
3. Import the module in `app.module.ts`

Example:

```ts
// src/modules/products/products.module.ts
@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}

// Import in app.module.ts
imports: [
  // ... other imports
  ProductsModule,
];
```

## Adding a New Shared Module

Infrastructure modules (email, notifications, caching) go in `src/shared/`:

```ts
@Global()
@Module({
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {}
```

Mark as `@Global()` so consumers don't need to import it explicitly.

## Database (If Prisma Selected)

- **ORM:** Prisma
- **Schema:** `prisma/schema.prisma`
- **Service:** `@/database/prisma.service`
- **Commands:**
  ```bash
  npm run prisma:generate       # Generate client
  npm run prisma:migrate:dev    # Run migrations
  npm run prisma:studio         # Open Prisma Studio
  ```

## Auth (If Auth Selected)

- **Strategy:** JWT + Local (Passport)
- **Guards:** `JwtAuthGuard`, `RoleGuard`
- **Decorators:**
  - `@Public()` — Skip authentication
  - `@Roles(UserRole.ADMIN)` — Restrict by role
  - `@CurrentUser()` — Inject current user

Example:

```ts
@UseGuards(JwtAuthGuard, RoleGuard)
@Roles(UserRole.ADMIN)
@Get('admin-only')
getAdminData(@CurrentUser() user: User) {
  return { user };
}
```

## Storage (If S3 Selected)

- **Global module** — inject `StorageService` directly
- **Provider:** Selected via `STORAGE_PROVIDER` env var (`s3` or `local`)
- **Usage:** See [storage.guide.md](storage.guide.md)

Example:

```ts
constructor(private storageService: StorageService) {}

async uploadFile(file: Express.Multer.File) {
  return this.storageService.upload(file, 'uploads');
}
```

## Swagger (If Swagger Selected)

- **URL:** `http://localhost:3000/api`
- **Config:** `src/swagger/setup.swagger.ts`
- **Usage:** Decorate controllers with `@ApiTags()`, `@ApiOperation()`, etc.

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Always needed
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:3000

# If Prisma selected
DATABASE_URL=postgresql://user:password@localhost:5432/db

# If Auth selected
JWT_SECRET=your-secret
JWT_ACCESS_TOKEN_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_TOKEN_EXPIRES_IN=7d

# If S3 selected
STORAGE_PROVIDER=s3
AWS_REGION=us-east-1
AWS_S3_KEY_ID=your-key
AWS_SECRET_S3_KEY=your-secret
AWS_S3_BUCKET=your-bucket
```

## Barrel Exports

`config/` and `common/repository/` have `index.ts` barrel files. Always import from the barrel:

```ts
// Good ✅
import { GenericRepository, IRepository } from "@/common/repository";

// Avoid ❌
import { GenericRepository } from "@/common/repository/generic.repository";
```

## Related Guides

- [Decorators Guide](./decorators.guide.md) — Using `@Public()`, `@Roles()`, `@CurrentUser()`
- [Pagination Guide](./pagination.guide.md) — Implementing pagination
- [Storage Guide](./storage.guide.md) — File uploads with S3
- [Versioning Guide](./versioning.guide.md) — API versioning

---

**Need to regenerate?** Run `npx create-nestjs-api` again with different features!
