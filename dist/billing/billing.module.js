var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { PrismaModule } from '../database/prisma.module.js';
import { BILLING_PROVIDER } from './billing-provider.js';
import { BillingController } from './billing.controller.js';
import { BillingService } from './billing.service.js';
import { MockBillingProvider } from './mock-billing.provider.js';
import { PlanService } from './plan.service.js';
let BillingModule = class BillingModule {
};
BillingModule = __decorate([
    Module({
        imports: [AuthModule, PrismaModule],
        controllers: [BillingController],
        providers: [
            BillingService,
            PlanService,
            MockBillingProvider,
            { provide: BILLING_PROVIDER, useExisting: MockBillingProvider },
        ],
        exports: [BillingService, PlanService],
    })
], BillingModule);
export { BillingModule };
//# sourceMappingURL=billing.module.js.map