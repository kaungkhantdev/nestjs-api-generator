import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import helmet from "helmet";
import { AppModule } from "./app.module";
import { setupSwagger } from "./swagger/setup.swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Security
  app.use(helmet());

  // CORS
  const corsOrigins = configService
    .get<string>("CORS_ORIGINS", "")
    .split(",")
    .filter(Boolean);
  app.enableCors({
    origin: corsOrigins.length > 0 ? corsOrigins : true,
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // API prefix and versioning
  const apiPrefix = configService.get<string>("API_PREFIX", "api");
  const apiVersion = configService.get<string>("API_VERSION", "1");
  app.setGlobalPrefix(`${apiPrefix}/v${apiVersion}`);

  // Setup Swagger (NOOP by default, overridden by swagger feature)
  setupSwagger(app);

  const port = configService.get<number>("PORT", 3000);
  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}`);
}
bootstrap();
