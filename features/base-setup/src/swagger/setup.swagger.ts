import { INestApplication } from "@nestjs/common";

/**
 * NOOP Swagger setup function
 * This is a placeholder that does nothing by default.
 * The actual Swagger implementation will be provided by the swagger feature.
 */
export function setupSwagger(app: INestApplication): void {
  // NOOP - Does nothing unless swagger feature is selected
  return;
}
