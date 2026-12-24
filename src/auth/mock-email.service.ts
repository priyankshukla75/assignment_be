import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MockEmailService {
  private readonly logger = new Logger(MockEmailService.name);

  async sendPasswordReset(to: string, resetUrl: string): Promise<void> {
    this.logger.log(`Mock password reset email for ${to}: ${resetUrl}`);
  }
}
