import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tenantStorage, TenantContext } from '../context/tenant.context';

@Injectable()
export class TenantInterceptor implements NestInterceptor {
  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    // In a real scenario, this data would be extracted from a verified JWT token
    // that was previously processed by an AuthGuard.
    // For now, we'll look for headers to allow testing.
    const userId = request.headers['x-user-id'];
    const businessId = request.headers['x-business-id'];
    const branchId = request.headers['x-branch-id'];
    const userRole = request.headers['x-user-role'] || 'EMPLOYEE';

    if (!userId || !businessId) {
      throw new UnauthorizedException('Missing tenant context (userId or businessId)');
    }

    const tenantContext: TenantContext = {
      userId,
      businessId,
      branchId,
      userRole,
    };

    // Wrap the rest of the request execution in the AsyncLocalStorage store
    return tenantStorage.run(tenantContext, () => next.handle());
  }
}
