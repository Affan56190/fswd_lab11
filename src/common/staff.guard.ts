import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

// The lab has no login, so staff are recognised by the header "x-role: staff".
@Injectable()
export class StaffGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const { headers } = context.switchToHttp().getRequest();
    if (headers['x-role'] === 'staff') return true;
    throw new ForbiddenException('Only bookstore staff can change the inventory');
  }
}
