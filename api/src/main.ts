import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { config } from './config/config.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(config.PORT ?? 3001);
}

await bootstrap();
