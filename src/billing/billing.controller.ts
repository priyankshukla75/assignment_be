import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SessionGuard } from '../auth/session.guard.js';
import type { AuthenticatedRequest } from '../auth/session.guard.js';
import { BillingService } from './billing.service.js';
import { BillingWebhookDto } from './dto/billing-webhook.dto.js';
import { CheckoutDto } from './dto/checkout.dto.js';
import { MockPayDto } from './dto/mock-pay.dto.js';

@ApiTags('billing')
@Controller('billing')
export class BillingController {
  constructor(private readonly billing: BillingService) {}

  @Get()
  @UseGuards(SessionGuard)
  @ApiCookieAuth('siteaudit_session')
  @ApiOperation({ summary: 'Get current plan and limits' })
  overview(@Req() request: AuthenticatedRequest) {
    return this.billing.overview(request.userId);
  }

  @Post('checkout')
  @UseGuards(SessionGuard)
  @ApiCookieAuth('siteaudit_session')
  @ApiOperation({ summary: 'Create a mock test-mode checkout' })
  checkout(
    @Req() request: AuthenticatedRequest,
    @Body() input: CheckoutDto,
  ) {
    return this.billing.createCheckout(request.userId, input.plan);
  }

  @Post('mock/pay')
  @UseGuards(SessionGuard)
  @ApiCookieAuth('siteaudit_session')
  @ApiOperation({ summary: 'Complete a mock payment in development' })
  mockPay(
    @Req() request: AuthenticatedRequest,
    @Body() input: MockPayDto,
  ) {
    return this.billing.payMockCheckout(request.userId, input.checkoutId);
  }

  @Post('cancel')
  @UseGuards(SessionGuard)
  @ApiCookieAuth('siteaudit_session')
  @ApiOperation({ summary: 'Cancel the current mock subscription' })
  cancel(@Req() request: AuthenticatedRequest) {
    return this.billing.cancel(request.userId);
  }

  @Post('webhook/mock')
  @ApiOperation({ summary: 'Receive a signed mock billing webhook' })
  webhook(
    @Body() event: BillingWebhookDto,
    @Headers('x-billing-signature') signature?: string,
  ) {
    return this.billing.processWebhook(event, signature);
  }
}
