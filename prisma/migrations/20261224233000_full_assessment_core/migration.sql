CREATE TYPE "AccountRole" AS ENUM ('USER', 'ADMIN');
CREATE TYPE "PlanTier" AS ENUM ('FREE', 'PRO', 'BUSINESS');
CREATE TYPE "SubscriptionStatus" AS ENUM ('ACTIVE', 'CANCELLED', 'PAST_DUE');
CREATE TYPE "BillingCheckoutStatus" AS ENUM ('PENDING', 'PAID', 'EXPIRED');

ALTER TABLE "User"
ADD COLUMN "role" "AccountRole" NOT NULL DEFAULT 'USER',
ADD COLUMN "disabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "plan" "PlanTier" NOT NULL DEFAULT 'FREE',
ADD COLUMN "subscriptionStatus" "SubscriptionStatus" NOT NULL DEFAULT 'ACTIVE',
ADD COLUMN "subscriptionEndsAt" TIMESTAMP(3);

ALTER TABLE "Session"
ADD COLUMN "refreshTokenHash" TEXT;

ALTER TABLE "Project"
ADD COLUMN "scheduleEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN "auditIntervalMinutes" INTEGER NOT NULL DEFAULT 1440,
ADD COLUMN "nextScheduledAt" TIMESTAMP(3);

ALTER TABLE "Audit"
ADD COLUMN "attempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "priority" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "availableAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN "idempotencyKey" TEXT;

ALTER TABLE "CrawledPage"
ADD COLUMN "h2Count" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "internalLinkCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "responseTimeMs" INTEGER,
ADD COLUMN "htmlBytes" INTEGER,
ADD COLUMN "hasStructuredData" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "PasswordResetToken" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PasswordResetToken_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BillingCheckout" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "plan" "PlanTier" NOT NULL,
    "status" "BillingCheckoutStatus" NOT NULL DEFAULT 'PENDING',
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "paidAt" TIMESTAMP(3),
    CONSTRAINT "BillingCheckout_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BillingEvent" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "providerEventId" TEXT NOT NULL,
    "eventType" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "BillingEvent_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Session_refreshTokenHash_key" ON "Session"("refreshTokenHash");
CREATE UNIQUE INDEX "Audit_idempotencyKey_key" ON "Audit"("idempotencyKey");
CREATE INDEX "Project_scheduleEnabled_nextScheduledAt_idx" ON "Project"("scheduleEnabled", "nextScheduledAt");
CREATE INDEX "Audit_status_availableAt_priority_idx" ON "Audit"("status", "availableAt", "priority");
CREATE UNIQUE INDEX "PasswordResetToken_tokenHash_key" ON "PasswordResetToken"("tokenHash");
CREATE INDEX "PasswordResetToken_userId_expiresAt_idx" ON "PasswordResetToken"("userId", "expiresAt");
CREATE INDEX "BillingCheckout_userId_status_createdAt_idx" ON "BillingCheckout"("userId", "status", "createdAt");
CREATE UNIQUE INDEX "BillingEvent_providerEventId_key" ON "BillingEvent"("providerEventId");
CREATE INDEX "BillingEvent_userId_createdAt_idx" ON "BillingEvent"("userId", "createdAt");

ALTER TABLE "PasswordResetToken" ADD CONSTRAINT "PasswordResetToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "BillingCheckout" ADD CONSTRAINT "BillingCheckout_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "BillingEvent" ADD CONSTRAINT "BillingEvent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
