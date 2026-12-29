import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  try {
     app.enableCors({
      origin: 'http://localhost:5173',
    });
    await app.listen(process.env.PORT ?? 3000);
    console.log(`Server is running on http://localhost:${process.env.PORT ?? 3000}`);
  } catch (error) {
    console.error('Error starting the server:', error);
  }
}
await bootstrap();
