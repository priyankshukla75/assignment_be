CREATE TYPE "LighthouseAnalysisStatus" AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED');
CREATE TYPE "LighthouseDevice" AS ENUM ('MOBILE', 'DESKTOP');

CREATE TABLE "LighthouseAnalysis" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "device" "LighthouseDevice" NOT NULL,
    "status" "LighthouseAnalysisStatus" NOT NULL DEFAULT 'PENDING',
    "progress" INTEGER NOT NULL DEFAULT 0,
    "performanceScore" INTEGER,
    "accessibilityScore" INTEGER,
    "bestPracticesScore" INTEGER,
    "seoScore" INTEGER,
    "metrics" JSONB,
    "audits" JSONB,
    "aiRecommendations" JSONB,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "LighthouseAnalysis_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "LighthouseAnalysis_userId_createdAt_idx" ON "LighthouseAnalysis"("userId", "createdAt");
CREATE INDEX "LighthouseAnalysis_status_createdAt_idx" ON "LighthouseAnalysis"("status", "createdAt");
CREATE INDEX "LighthouseAnalysis_url_device_createdAt_idx" ON "LighthouseAnalysis"("url", "device", "createdAt");

ALTER TABLE "LighthouseAnalysis" ADD CONSTRAINT "LighthouseAnalysis_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
