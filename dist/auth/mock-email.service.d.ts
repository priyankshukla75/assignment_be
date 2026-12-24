export declare class MockEmailService {
    private readonly logger;
    sendPasswordReset(to: string, resetUrl: string): Promise<void>;
}
