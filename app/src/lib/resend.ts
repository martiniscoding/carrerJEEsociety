import { Resend } from "resend";

const g = globalThis as typeof globalThis & { __resend?: Resend };

export function getResend(): Resend {
  if (!g.__resend) {
    g.__resend = new Resend(process.env.RESEND_API_KEY!);
  }
  return g.__resend;
}
