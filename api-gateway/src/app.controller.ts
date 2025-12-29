import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';

@Controller()
export class AppController implements OnModuleInit {
  private userService;
  private orderService;
  private paymentService;

  constructor(
    @Inject('USER_SERVICE') private userClient: ClientGrpc,
    @Inject('ORDER_SERVICE') private orderClient: ClientGrpc,
    @Inject('PAYMENT_SERVICE') private paymentClient: ClientGrpc,
  ) {}

  onModuleInit() {
    this.userService = this.userClient.getService('UserService');
    this.orderService = this.orderClient.getService('OrderService');
    this.paymentService = this.paymentClient.getService('PaymentService');
  }

  @Get('users')
  getUsers() {
    return this.userService.GetUsers({});
  }

  @Get('orders')
  getOrders() {
    return this.orderService.GetOrders({});
  }

  @Get('payments')
  getPayments() {
    return this.paymentService.GetPayments({});
  }
}
