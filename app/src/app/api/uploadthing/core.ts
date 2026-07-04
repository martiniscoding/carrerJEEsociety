import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

// UploadThing only accepts a fixed set of size literals (powers of two), so
// MAX_RESUME_SIZE_MB / MAX_IIT_CARD_SIZE_MB (used for UI copy) stay in sync
// with this literal manually — see src/lib/constants.ts.
const MAX_FILE_SIZE = "4MB" as const;

/**
 * Two upload endpoints used by the application form:
 * - resumeUploader: optional, PDF/DOC/DOCX
 * - iitCardUploader: mandatory only when role === MENTOR, PDF/JPG/PNG
 *
 * Both are unauthenticated (public applicants), so we keep file size/type
 * strictly capped at the router level as the primary defense.
 */
export const ourFileRouter = {
  resumeUploader: f({
    pdf: { maxFileSize: MAX_FILE_SIZE, maxFileCount: 1 },
    "application/msword": { maxFileSize: MAX_FILE_SIZE, maxFileCount: 1 },
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
      maxFileSize: MAX_FILE_SIZE,
      maxFileCount: 1,
    },
  })
    .middleware(async () => {
      return {};
    })
    .onUploadComplete(async ({ file }) => {
      return { url: file.url, name: file.name };
    }),

  iitCardUploader: f({
    image: { maxFileSize: MAX_FILE_SIZE, maxFileCount: 1 },
    pdf: { maxFileSize: MAX_FILE_SIZE, maxFileCount: 1 },
  })
    .middleware(async () => {
      return {};
    })
    .onUploadComplete(async ({ file }) => {
      if (!file.url) {
        throw new UploadThingError("Upload failed — no file URL returned");
      }
      return { url: file.url, name: file.name };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
