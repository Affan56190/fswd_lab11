import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';
import { DurationInterceptor } from './common/duration.interceptor';
import { ErrorFilter } from './common/error.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const port = Number(process.env.PORT || 3000);

  app.setGlobalPrefix('api');
  app.useStaticAssets(join(__dirname, '..', 'public')); // the built React app
  app.useGlobalInterceptors(new DurationInterceptor());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new ErrorFilter());

  await app.listen(port);
  console.log(`BookNest is running on http://localhost:${port}`);
}
bootstrap();
