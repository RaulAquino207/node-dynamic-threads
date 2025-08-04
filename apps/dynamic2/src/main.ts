import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {

  const queueName = 'admin_settings_queue';

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://localhost:5672'],
        queue: queueName,
        queueOptions: {
          durable: false,
        },
      },
    }
  );
  await app.listen();
  Logger.log(`🚀 Application is running listening to queue: ${queueName}`);
}

bootstrap();
