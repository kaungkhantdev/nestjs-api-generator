# How to Add a New Feature

This is a quick guide to adding new features to the NestJS API starter. For detailed information, see [FEATURE_DEVELOPMENT.md](../FEATURE_DEVELOPMENT.md).

## Quick Start

### 1. Create Feature Directory

```bash
# Replace 'my-feature' with your feature name (use kebab-case)
mkdir -p features/my-feature/src
```

### 2. Create deps.json

```bash
cat > features/my-feature/deps.json << 'EOF'
{
  "name": "my-feature",
  "description": "Brief description of what this feature does",
  "dependencies": {},
  "devDependencies": {},
  "requires": ["base-setup"],
  "conflicts": [],
  "envVars": {},
  "imports": {}
}
EOF
```

### 3. Add Your Code

```bash
# Create your modules, services, controllers, etc.
mkdir -p features/my-feature/src/modules/my-feature
touch features/my-feature/src/modules/my-feature/my-feature.module.ts
touch features/my-feature/src/modules/my-feature/my-feature.service.ts
touch features/my-feature/src/modules/my-feature/my-feature.controller.ts
```

### 4. Add Config (if needed)

```bash
mkdir -p features/my-feature/src/config
cat > features/my-feature/src/config/my-feature.config.ts << 'EOF'
export default () => ({
  myFeature: {
    enabled: process.env.MY_FEATURE_ENABLED === 'true',
    apiKey: process.env.MY_FEATURE_API_KEY,
  },
});
EOF
```

### 5. Update deps.json with Details

Edit `features/my-feature/deps.json`:

```json
{
  "name": "my-feature",
  "description": "My awesome feature that does X, Y, Z",
  "dependencies": {
    "some-npm-package": "^1.0.0"
  },
  "requires": ["base-setup"],
  "envVars": {
    "MY_FEATURE_ENABLED": "true",
    "MY_FEATURE_API_KEY": "your-api-key-here"
  },
  "imports": {
    "app.module.ts": {
      "add": "import { MyFeatureModule } from './modules/my-feature/my-feature.module';",
      "module": "MyFeatureModule"
    }
  }
}
```

### 6. Test Your Feature

```bash
# Validate structure
npm run validate

# Test it alone
npm run test:feature my-feature

# Test with other features
npm run test:feature base-setup,my-feature,prisma
```

### 7. Document and Commit

```bash
# Add to git
git add features/my-feature

# Commit
git commit -m "feat: add my-feature for X functionality"
```

## Real-World Examples

### Example 1: Redis Caching Feature

```bash
# 1. Create structure
mkdir -p features/redis/src/{config,modules/redis}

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

# 4. Create module
cat > features/redis/src/modules/redis/redis.module.ts << 'EOF'
import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-ioredis-yet';

@Global()
@Module({
  imports: [
    CacheModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        store: await redisStore({
          host: configService.get('redis.host'),
          port: configService.get('redis.port'),
          password: configService.get('redis.password'),
          db: configService.get('redis.db'),
        }),
      }),
    }),
  ],
  exports: [CacheModule],
})
export class RedisModule {}
EOF

# 5. Test
npm run validate
npm run test:feature redis
```

### Example 2: Email Feature with SendGrid

```bash
# 1. Create structure
mkdir -p features/email/src/{config,modules/email}

# 2. Create deps.json
cat > features/email/deps.json << 'EOF'
{
  "name": "email",
  "description": "Email service with SendGrid",
  "dependencies": {
    "@sendgrid/mail": "^8.1.0"
  },
  "requires": ["base-setup"],
  "envVars": {
    "SENDGRID_API_KEY": "your-sendgrid-api-key",
    "EMAIL_FROM": "noreply@example.com",
    "EMAIL_FROM_NAME": "My App"
  },
  "imports": {
    "app.module.ts": {
      "add": "import { EmailModule } from './modules/email/email.module';",
      "module": "EmailModule"
    }
  }
}
EOF

# 3. Create config
cat > features/email/src/config/email.config.ts << 'EOF'
import { validateEnvSecret } from '@/common/utils/validate-env.util';

export default () => {
  const apiKey = validateEnvSecret('SENDGRID_API_KEY', process.env.SENDGRID_API_KEY);

  return {
    email: {
      apiKey,
      from: process.env.EMAIL_FROM || 'noreply@example.com',
      fromName: process.env.EMAIL_FROM_NAME || 'My App',
    },
  };
};
EOF

# 4. Create service
cat > features/email/src/modules/email/email.service.ts << 'EOF'
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as sgMail from '@sendgrid/mail';

@Injectable()
export class EmailService {
  constructor(private configService: ConfigService) {
    sgMail.setApiKey(this.configService.get('email.apiKey'));
  }

  async sendEmail(to: string, subject: string, html: string) {
    const msg = {
      to,
      from: {
        email: this.configService.get('email.from'),
        name: this.configService.get('email.fromName'),
      },
      subject,
      html,
    };

    await sgMail.send(msg);
  }
}
EOF

# 5. Create module
cat > features/email/src/modules/email/email.module.ts << 'EOF'
import { Module, Global } from '@nestjs/common';
import { EmailService } from './email.service';

@Global()
@Module({
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {}
EOF

# 6. Test
npm run validate
npm run test:feature email
```

### Example 3: Rate Limiting with Redis

```bash
# 1. Create structure
mkdir -p features/rate-limit-redis/src/config

# 2. This feature depends on redis
cat > features/rate-limit-redis/deps.json << 'EOF'
{
  "name": "rate-limit-redis",
  "description": "Rate limiting with Redis storage",
  "dependencies": {
    "@nestjs/throttler": "^7.0.1",
    "@nestjs/throttler-storage-redis": "^0.7.0"
  },
  "requires": ["base-setup", "redis"],
  "envVars": {
    "RATE_LIMIT_TTL": "60000",
    "RATE_LIMIT_MAX": "10"
  }
}
EOF

# Note: This feature only adds configuration, no src/ files needed
# The app.module.ts will be updated by base-setup already
```

### Example 4: GraphQL Feature

```bash
# 1. Create structure
mkdir -p features/graphql/src/config

# 2. Create deps.json
cat > features/graphql/deps.json << 'EOF'
{
  "name": "graphql",
  "description": "GraphQL API with Apollo Server",
  "dependencies": {
    "@nestjs/graphql": "^12.1.1",
    "@nestjs/apollo": "^12.1.0",
    "@apollo/server": "^4.10.0",
    "graphql": "^16.8.1"
  },
  "requires": ["base-setup"],
  "envVars": {
    "GRAPHQL_PLAYGROUND": "true",
    "GRAPHQL_INTROSPECTION": "true"
  },
  "imports": {
    "app.module.ts": {
      "add": "import { GraphQLModule } from '@nestjs/graphql';\nimport { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';",
      "module": "GraphQLModule.forRoot<ApolloDriverConfig>({\n      driver: ApolloDriver,\n      autoSchemaFile: true,\n      playground: process.env.GRAPHQL_PLAYGROUND === 'true',\n      introspection: process.env.GRAPHQL_INTROSPECTION === 'true',\n    })"
    }
  }
}
EOF
```

## deps.json Reference

### Required Fields

```json
{
  "name": "feature-name", // Must match directory name
  "description": "What it does", // Brief description
  "requires": [] // Array of required features
}
```

### Optional Fields

```json
{
  "dependencies": {
    // npm packages to install
    "package-name": "^1.0.0"
  },
  "devDependencies": {
    // npm dev packages
    "@types/package": "^1.0.0"
  },
  "scripts": {
    // npm scripts to add
    "script-name": "command"
  },
  "envVars": {
    // Environment variables
    "VAR_NAME": "default_value"
  },
  "imports": {
    // Module imports
    "app.module.ts": {
      "add": "import { Module } from './module';",
      "module": "ModuleName"
    }
  },
  "hooks": {
    // Post-install hooks
    "postInstall": "npm run command"
  },
  "conflicts": [] // Conflicting features
}
```

## Testing Checklist

Before committing your new feature:

- [ ] `npm run validate` passes
- [ ] `npm run test:feature my-feature` passes
- [ ] Test with common combinations (e.g., `base-setup,my-feature,prisma`)
- [ ] Config file exports default function (if applicable)
- [ ] Environment variables have sensible defaults
- [ ] Module is properly exported and imported
- [ ] Documentation is clear

## Common Patterns

### 1. Global Module Pattern

```typescript
// my-feature.module.ts
import { Module, Global } from "@nestjs/common";

@Global() // Make available everywhere
@Module({
  providers: [MyService],
  exports: [MyService], // Export for global use
})
export class MyFeatureModule {}
```

### 2. Config-Only Feature

Some features only add configuration, no code:

```
features/
└── feature-name/
    └── deps.json  # Only deps.json, no src/
```

### 3. Feature with External Files

For features with database schemas, docker configs, etc.:

```
features/
└── my-feature/
    ├── deps.json
    ├── src/          # NestJS code
    ├── prisma/       # Prisma schemas
    └── docker/       # Docker configs
```

## Tips

1. **Start simple** - Begin with minimal deps.json, add complexity later
2. **Use existing features as templates** - Copy structure from similar features
3. **Test incrementally** - Validate after each change
4. **Keep features focused** - One feature = one concern
5. **Document env vars** - Always provide defaults and descriptions

## Getting Help

- Check [FEATURE_DEVELOPMENT.md](../FEATURE_DEVELOPMENT.md) for detailed guide
- Look at existing features in `features/` for examples
- Run `npm run validate` to see what's wrong
- Check `.test-output/` to inspect generated projects

## Quick Commands

```bash
# Create new feature skeleton
mkdir -p features/my-feature/src/{config,modules/my-feature}

# Validate
npm run validate

# Test
npm run test:feature my-feature

# Test combination
npm run test:feature base-setup,my-feature,prisma

# See what files were generated
ls -la .test-output/my-feature/
```

Happy feature building! 🚀
