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
        url: 'localhost:5002',
        package: 'order',
        protoPath: join(process.cwd(), '../proto/order.proto'),
      },
    },
  );

  await app.listen();
  console.log('Order gRPC Service running on port 5002');
}
bootstrap();
