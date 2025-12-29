import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class AppController {

  @GrpcMethod('PaymentService', 'GetPayments')
  getPayments() {
    return {
      payments: [
        { id: 1, amount: 5000, status: 'SUCCESS' },
        { id: 2, amount: 2000, status: 'PENDING' },
      ],
    };
  }
}
