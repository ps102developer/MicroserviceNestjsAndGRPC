import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        url: 'localhost:5001',
        package: 'user',
        protoPath: join(process.cwd(), '../proto/user.proto'),
      },
    },
  );

  await app.listen();
  console.log('User gRPC Service running on port 5001');
}
bootstrap();
