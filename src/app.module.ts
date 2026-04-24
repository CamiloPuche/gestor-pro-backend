import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import PrismaService from './infrastructure/database/prisma.service';
import { RLSPrismaService } from './infrastructure/database/rls.service';
import { TenantInterceptor } from './core/interceptors/tenant.interceptor';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
    RLSPrismaService,
    {
      provide: APP_INTERCEPTOR,
      useClass: TenantInterceptor,
    },
  ],
})
export class AppModule {}
