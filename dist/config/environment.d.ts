import 'dotenv/config';
import { z } from 'zod';
declare const environmentSchema: z.ZodObject<{
    NODE_ENV: z.ZodDefault<z.ZodEnum<{
        development: "development";
        test: "test";
        production: "production";
    }>>;
    PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    FRONTEND_URL: z.ZodDefault<z.ZodString>;
    DATABASE_URL: z.ZodString;
    REDIS_URL: z.ZodDefault<z.ZodString>;
    AUTH_SECRET: z.ZodString;
    BILLING_WEBHOOK_SECRET: z.ZodDefault<z.ZodString>;
    AI_PROVIDER: z.ZodDefault<z.ZodEnum<{
        openrouter: "openrouter";
        openai: "openai";
        gemini: "gemini";
        anthropic: "anthropic";
    }>>;
    AI_API_KEY: z.ZodDefault<z.ZodString>;
    OPENROUTER_API_KEY: z.ZodDefault<z.ZodString>;
    OPENAI_API_KEY: z.ZodDefault<z.ZodString>;
    GEMINI_API_KEY: z.ZodDefault<z.ZodString>;
    ANTHROPIC_API_KEY: z.ZodDefault<z.ZodString>;
    AI_MODEL: z.ZodDefault<z.ZodString>;
    AI_BASE_URL: z.ZodPreprocess<z.ZodDefault<z.ZodString>, unknown>;
    CHROME_PATH: z.ZodPreprocess<z.ZodDefault<z.ZodString>, unknown>;
    LIGHTHOUSE_TIMEOUT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    LIGHTHOUSE_CONCURRENCY: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    LIGHTHOUSE_ALLOWED_HOSTS: z.ZodPipe<z.ZodDefault<z.ZodString>, z.ZodTransform<string[], string>>;
}, z.core.$strip>;
export declare function loadEnvironment(): z.infer<typeof environmentSchema>;
export {};
