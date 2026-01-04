import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from './user.entity';

export const GetUser = createParamDecorator(
  (_data, ctx: ExecutionContext): Partial<User> => {
    const req: { user: Partial<User> } = ctx.switchToHttp().getRequest();
    return req.user;
  },
);
