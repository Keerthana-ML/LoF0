import { prisma } from "./prisma";

export type ActivityAction =
  | "REGISTRATION"
  | "EMAIL_VERIFIED"
  | "LOGIN_SUCCESS"
  | "LOGIN_FAILED"
  | "LOGOUT"
  | "PASSWORD_RESET_REQUESTED"
  | "PASSWORD_RESET_COMPLETED";

interface LogActivityInput {
  studentId?: string | null;
  action: ActivityAction;
  email?: string | null;
  ipAddress?: string | null;
  metadata?: Record<string, string | number | boolean | null | undefined>;
}

export async function logActivity({
  studentId,
  action,
  email,
  ipAddress,
  metadata,
}: LogActivityInput): Promise<void> {
  try {
    await prisma.activityLog.create({
      data: {
        studentId: studentId ?? null,
        action,
        email: email ? email.toLowerCase() : null,
        ipAddress: ipAddress ?? null,
        metadata: metadata ? JSON.stringify(metadata) : null,
      },
    });
  } catch (err) {
    console.error("Failed to write ActivityLog:", err);
  }
}
