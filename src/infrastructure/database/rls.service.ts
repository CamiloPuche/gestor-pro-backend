import { Injectable } from '@nestjs/common';
import PrismaService from './prisma.service';
import { TenantContextService } from '../../core/context/tenant.context';
import { Prisma } from '@prisma/client';

@Injectable()
export class RLSPrismaService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tenantContext: TenantContextService,
  ) {}

  /**
   * Executes a database operation within a transaction that sets the
   * RLS session variables based on the current tenant context.
   */
  async run<T>(
    operation: (tx: Prisma.TransactionClient) => Promise<T>,
  ): Promise<T> {
    const businessId = TenantContextService.getBusinessId();
    const userId = TenantContextService.getUserId();
    const userRole = TenantContextService.getUserRole();
    const branchId = TenantContextService.getBranchId();

    return this.prisma.$transaction(async (tx) => {
      // Set session variables for RLS
      await tx.$executeRawUnsafe(
        `SET LOCAL app.current_business_id = '${businessId}';`,
      );
      await tx.$executeRawUnsafe(
        `SET LOCAL app.current_user_id = '${userId}';`,
      );
      await tx.$executeRawUnsafe(`SET LOCAL app.user_role = '${userRole}';`);

      if (branchId) {
        await tx.$executeRawUnsafe(
          `SET LOCAL app.current_branch_id = '${branchId}';`,
        );
      } else {
        await tx.$executeRawUnsafe(`SET LOCAL app.current_branch_id = '';`);
      }

      return operation(tx);
    });
  }
}
