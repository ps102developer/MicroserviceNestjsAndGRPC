import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class AppController {

  @GrpcMethod('OrderService', 'GetOrders')
  getOrders() {
    return {
      orders: [
        { id: 1, item: 'Laptop' },
        { id: 2, item: 'Phone' },
      ],
    };
  }
}
