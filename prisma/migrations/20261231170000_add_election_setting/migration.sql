-- Toggle visibilitas modul pemilihan untuk anggota (singleton id = 1).
CREATE TABLE IF NOT EXISTS "election_setting" (
  "id" INTEGER NOT NULL DEFAULT 1,
  "enabled" BOOLEAN NOT NULL DEFAULT false,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "election_setting_pkey" PRIMARY KEY ("id")
);

INSERT INTO "election_setting" ("id", "enabled", "updatedAt")
VALUES (1, false, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;
