import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { AppModule } from './app.module';
import { addMetrics } from './metrics';

async function bootstrap() {
  const server = express();
  addMetrics(server);
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));
  await app.listen(process.env.PORT ?? 8080);
}
bootstrap();
