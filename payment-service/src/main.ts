import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        url: 'localhost:5003',
        package: 'payment',
        protoPath: join(process.cwd(), '../proto/payment.proto'),
      },
    },
  );

  await app.listen();
  console.log('Payment gRPC Service running on port 5003');
}
bootstrap();
