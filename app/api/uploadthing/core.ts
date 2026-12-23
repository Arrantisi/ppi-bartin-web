import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { isElectionEnabled } from "@/lib/env";

const f = createUploadthing();

const ELECTION_MANAGER_ROLES = new Set(["ADMIN", "KPU"]);

/**
 * Asset calon hanya boleh diunggah pengelola pemilihan. Endpoint UploadThing
 * bisa dipanggil langsung, jadi pengecekan role tidak cukup di komponen form.
 */
async function requireElectionManager(req: Request) {
  if (!isElectionEnabled) {
    throw new UploadThingError({
      code: "FORBIDDEN",
      message: "Fitur pemilihan sedang dinonaktifkan",
    });
  }

  const session = await auth.api.getSession({ headers: req.headers });
  if (!session?.user?.id) {
    throw new UploadThingError({ code: "FORBIDDEN", message: "Unauthorized" });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true },
  });

  if (!user || !ELECTION_MANAGER_ROLES.has(user.role)) {
    throw new UploadThingError({ code: "FORBIDDEN", message: "Forbidden" });
  }

  return { userId: session.user.id };
}

export const ourFileRouter = {
  onOploadFile: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  }).onUploadComplete(async ({ file }) => {
    return { key: file.key, url: file.ufsUrl, name: file.name };
  }),

  onOploadProfile: f({
    image: { maxFileSize: "1MB", maxFileCount: 1 },
  }).onUploadComplete(({ file }) => {
    return { key: file.key };
  }),

  onOploadCustomerService: f({
    image: { maxFileSize: "4MB", maxFileCount: 5 },
  }).onUploadComplete(async ({ file }) => {
    return { key: file.key, url: file.ufsUrl, name: file.name };
  }),

  onOploadCandidate: f({
    image: { maxFileSize: "2MB", maxFileCount: 1 },
  })
    .middleware(({ req }) => requireElectionManager(req))
    .onUploadComplete(async ({ file }) => {
      return { key: file.key, url: file.ufsUrl, name: file.name };
    }),

  onOploadCandidatePdf: f({
    blob: { maxFileSize: "8MB", maxFileCount: 1 },
  })
    .middleware(({ req }) => requireElectionManager(req))
    .onUploadComplete(async ({ file }) => {
      return { key: file.key, url: file.ufsUrl, name: file.name };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
