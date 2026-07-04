import { Queue } from "bullmq";
import type { ConnectionOptions } from "bullmq";

export const QUEUE_NAME = "jeesociety-email";

export type EmailJobName = "application" | "accepted" | "rejected";

export interface EmailJobData {
  name: string;
  jobTitle: string;
  email: string;
}

function buildConnection(): ConnectionOptions {
  return {
    url: process.env.REDIS_URL!,
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
  };
}

// Singleton — reused across invocations within the same serverless container.
const g = globalThis as typeof globalThis & {
  __emailQueue?: Queue<EmailJobData, void, EmailJobName>;
};

export function getEmailQueue(): Queue<EmailJobData, void, EmailJobName> {
  if (!g.__emailQueue) {
    g.__emailQueue = new Queue<EmailJobData, void, EmailJobName>(QUEUE_NAME, {
      connection: buildConnection(),
      defaultJobOptions: {
        attempts: 3,
        backoff: { type: "exponential", delay: 5_000 },
        removeOnComplete: 100,
        removeOnFail: 200,
      },
    });
  }
  return g.__emailQueue;
}
