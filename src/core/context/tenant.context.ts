import { AsyncLocalStorage } from 'async_hooks';

export interface TenantContext {
  userId: string;
  businessId: string;
  branchId?: string;
  userRole: string;
}

export const tenantStorage = new AsyncLocalStorage<TenantContext>();

export class TenantContextService {
  static getContext(): TenantContext | undefined {
    return tenantStorage.getStore();
  }

  static getBusinessId(): string {
    const context = this.getContext();
    if (!context) {
      throw new Error('No tenant context found in the current request');
    }
    return context.businessId;
  }

  static getUserId(): string {
    const context = this.getContext();
    if (!context) {
      throw new Error('No tenant context found in the current request');
    }
    return context.userId;
  }

  static getBranchId(): string | undefined {
    return this.getContext()?.branchId;
  }

  static getUserRole(): string {
    const context = this.getContext();
    if (!context) {
      throw new Error('No tenant context found in the current request');
    }
    return context.userRole;
  }
}
