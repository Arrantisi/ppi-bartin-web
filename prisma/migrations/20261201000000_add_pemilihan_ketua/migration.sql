-- Pemilihan Ketua PPI Bartin: election, candidate, vote, voteReceipt, electionVoter, electionAuditLog.

-- CreateEnum
CREATE TYPE "ElectionType" AS ENUM ('KETUA', 'PASANGAN');
CREATE TYPE "ElectionStatus" AS ENUM ('DRAFT', 'SCHEDULED', 'OPEN', 'CLOSED', 'PUBLISHED', 'ARCHIVED');

-- CreateTable election
CREATE TABLE "election" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "period" TEXT,
    "type" "ElectionType" NOT NULL DEFAULT 'KETUA',
    "status" "ElectionStatus" NOT NULL DEFAULT 'DRAFT',
    "openAt" TIMESTAMP(3),
    "closeAt" TIMESTAMP(3),
    "closedAt" TIMESTAMP(3),
    "resultPublishedAt" TIMESTAMP(3),
    "voterScope" TEXT NOT NULL DEFAULT 'MEMBERS',
    "winnerRule" TEXT NOT NULL DEFAULT 'PLURALITY',
    "quorumPercent" INTEGER,
    "resultVisibility" TEXT NOT NULL DEFAULT 'AFTER_CLOSE',
    "eligibleCount" INTEGER,
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "election_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "election_slug_key" ON "election"("slug");
ALTER TABLE "election" ADD CONSTRAINT "election_createdById_fkey"
  FOREIGN KEY ("createdById") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- CreateTable candidate
CREATE TABLE "candidate" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "electionId" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "imageKey" TEXT,
    "wakilName" TEXT,
    "wakilImageKey" TEXT,
    "vision" TEXT,
    "mission" TEXT,
    "program" TEXT,
    "bio" TEXT,
    "proposalFileKey" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "candidate_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "candidate_electionId_number_key" ON "candidate"("electionId", "number");
CREATE INDEX "candidate_electionId_idx" ON "candidate"("electionId");
ALTER TABLE "candidate" ADD CONSTRAINT "candidate_electionId_fkey"
  FOREIGN KEY ("electionId") REFERENCES "election"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable vote (ANONIM: tanpa voterId)
CREATE TABLE "vote" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "electionId" TEXT NOT NULL,
    "candidateId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "vote_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "vote_electionId_idx" ON "vote"("electionId");
CREATE INDEX "vote_candidateId_idx" ON "vote"("candidateId");
ALTER TABLE "vote" ADD CONSTRAINT "vote_electionId_fkey"
  FOREIGN KEY ("electionId") REFERENCES "election"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "vote" ADD CONSTRAINT "vote_candidateId_fkey"
  FOREIGN KEY ("candidateId") REFERENCES "candidate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable voteReceipt (bukti sudah memilih, tanpa kandidat)
CREATE TABLE "voteReceipt" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "electionId" TEXT NOT NULL,
    "voterId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "voteReceipt_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "voteReceipt_electionId_voterId_key" ON "voteReceipt"("electionId", "voterId");
ALTER TABLE "voteReceipt" ADD CONSTRAINT "voteReceipt_electionId_fkey"
  FOREIGN KEY ("electionId") REFERENCES "election"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "voteReceipt" ADD CONSTRAINT "voteReceipt_voterId_fkey"
  FOREIGN KEY ("voterId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable electionVoter (snapshot daftar pemilih)
CREATE TABLE "electionVoter" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "electionId" TEXT NOT NULL,
    "voterId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "electionVoter_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "electionVoter_electionId_voterId_key" ON "electionVoter"("electionId", "voterId");
ALTER TABLE "electionVoter" ADD CONSTRAINT "electionVoter_electionId_fkey"
  FOREIGN KEY ("electionId") REFERENCES "election"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "electionVoter" ADD CONSTRAINT "electionVoter_voterId_fkey"
  FOREIGN KEY ("voterId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateTable electionAuditLog
CREATE TABLE "electionAuditLog" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "electionId" TEXT NOT NULL,
    "actorId" TEXT,
    "action" TEXT NOT NULL,
    "meta" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "electionAuditLog_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "electionAuditLog_electionId_idx" ON "electionAuditLog"("electionId");
ALTER TABLE "electionAuditLog" ADD CONSTRAINT "electionAuditLog_electionId_fkey"
  FOREIGN KEY ("electionId") REFERENCES "election"("id") ON DELETE CASCADE ON UPDATE CASCADE;