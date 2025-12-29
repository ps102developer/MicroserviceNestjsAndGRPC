import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppController } from './app.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_SERVICE',
        transport: Transport.GRPC,
        options: {
          url: 'localhost:5001',
          package: 'user',
          protoPath: join(process.cwd(), '../proto/user.proto'),
        },
      },
      {
        name: 'ORDER_SERVICE',
        transport: Transport.GRPC,
        options: {
          url: 'localhost:5002',
          package: 'order',
          protoPath: join(process.cwd(), '../proto/order.proto'),
        },
      },
      {
        name: 'PAYMENT_SERVICE',
        transport: Transport.GRPC,
        options: {
          url: 'localhost:5003',
          package: 'payment',
          protoPath: join(process.cwd(), '../proto/payment.proto'),
        },
      },
    ]),
  ],
  controllers: [AppController],
})
export class AppModule {}
