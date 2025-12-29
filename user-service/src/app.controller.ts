import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class AppController {

  @GrpcMethod('UserService', 'GetUsers')
  getUsers() {
    return {
      users: [
        { id: 1, name: 'Amit' },
        { id: 2, name: 'Rahul' },
      ],
    };
  }
}
