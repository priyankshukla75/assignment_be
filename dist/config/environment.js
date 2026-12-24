import 'dotenv/config';
import { z } from 'zod';
const environmentSchema = z.object({
    NODE_ENV: z
        .enum(['development', 'test', 'production'])
        .default('development'),
    PORT: z.coerce.number().int().positive().default(5000),
    FRONTEND_URL: z.string().url().default('http://localhost:3000'),
    DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
    REDIS_URL: z.string().url().default('redis://localhost:6379'),
    AUTH_SECRET: z
        .string()
        .min(32, 'AUTH_SECRET must contain at least 32 characters'),
    BILLING_WEBHOOK_SECRET: z.string().default(''),
    AI_PROVIDER: z
        .enum(['openrouter', 'openai', 'gemini', 'anthropic'])
        .default('openrouter'),
    AI_API_KEY: z.string().default(''),
    OPENROUTER_API_KEY: z.string().default(''),
    OPENAI_API_KEY: z.string().default(''),
    GEMINI_API_KEY: z.string().default(''),
    ANTHROPIC_API_KEY: z.string().default(''),
    AI_MODEL: z.string().default(''),
    AI_BASE_URL: z.preprocess((value) => typeof value === 'string' && value.trim() === ''
        ? ''
        : typeof value === 'string'
            ? value.trim()
            : value, z.string().default('')),
    CHROME_PATH: z.preprocess((value) => typeof value === 'string' && value.trim() === ''
        ? ''
        : typeof value === 'string'
            ? value.trim()
            : value, z.string().default('')),
    LIGHTHOUSE_TIMEOUT: z.coerce.number().int().min(10_000).max(300_000).default(120_000),
    LIGHTHOUSE_CONCURRENCY: z.coerce.number().int().min(1).max(2).default(1),
    LIGHTHOUSE_ALLOWED_HOSTS: z
        .string()
        .default('')
        .transform((value) => value
        .split(',')
        .map((host) => host.trim().toLowerCase().replace(/\.$/, ''))
        .filter(Boolean)),
});
export function loadEnvironment() {
    const result = environmentSchema.safeParse(process.env);
    if (!result.success) {
        const details = result.error.issues
            .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
            .join('\n');
        throw new Error(`Invalid backend environment:\n${details}`);
    }
    return result.data;
}
//# sourceMappingURL=environment.js.map