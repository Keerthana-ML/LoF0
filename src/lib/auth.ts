import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { prisma } from "./prisma";
import { generateRandomToken, hashSessionToken } from "./crypto";
import { getEnvCollegeDefaults } from "./env";

export const SESSION_COOKIE_NAME = "clf_session";
export const SESSION_TTL_DAYS = 7;
export const SESSION_TTL_MS = SESSION_TTL_DAYS * 24 * 60 * 60 * 1000;

export interface AuthenticatedStudent {
  id: string;
  collegeId: string;
  collegeName: string;
  fullName: string | null;
  email: string;
  phone: string | null;
  role: "STUDENT" | "ADMIN";
  emailVerifiedAt: Date;
}

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export function verifyCsrfOrigin(request: NextRequest): boolean {
  const method = request.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();

  if (!host) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      return originHost === host;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const refererHost = new URL(referer).host;
      return refererHost === host;
    } catch {
      return false;
    }
  }

  // Non-browser clients without Origin/Referer are allowed (SameSite=Lax + cookie rules protect browsers)
  return true;
}

export async function getActiveCollege() {
  const existing = await prisma.collegeSettings.findFirst({
    where: { isActive: true },
  });
  if (existing) return existing;

  const defaults = getEnvCollegeDefaults();
  return prisma.collegeSettings.create({
    data: {
      name: defaults.name,
      allowedEmailDomain: defaults.domain,
      isActive: true,
    },
  });
}

export async function createSessionForStudent(
  studentId: string,
  meta?: { userAgent?: string | null; ipAddress?: string | null }
): Promise<{ rawToken: string; expiresAt: Date }> {
  const rawToken = generateRandomToken();
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      studentId,
      tokenHash,
      expiresAt,
      userAgent: meta?.userAgent?.slice(0, 255) ?? null,
      ipAddress: meta?.ipAddress ?? null,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });

  return { rawToken, expiresAt };
}

export async function deleteCurrentSession(): Promise<string | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  let deletedStudentId: string | null = null;
  if (rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    const existing = await prisma.session.findUnique({
      where: { tokenHash },
      select: { id: true, studentId: true },
    });
    if (existing) {
      deletedStudentId = existing.studentId;
      await prisma.session.delete({ where: { id: existing.id } });
    }
  }

  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return deletedStudentId;
}

export async function invalidateAllStudentSessions(studentId: string): Promise<void> {
  await prisma.session.deleteMany({
    where: { studentId },
  });
}

export async function getCurrentStudent(): Promise<AuthenticatedStudent | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: {
      student: {
        include: {
          college: {
            select: { name: true },
          },
        },
      },
    },
  });

  if (!session) return null;

  if (session.expiresAt <= new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }

  const { student } = session;
  if (student.status !== "ACTIVE" || !student.emailVerifiedAt) {
    return null;
  }

  return {
    id: student.id,
    collegeId: student.collegeId,
    collegeName: student.college.name,
    fullName: student.fullName,
    email: student.email,
    phone: student.phone,
    role: student.role,
    emailVerifiedAt: student.emailVerifiedAt,
  };
}
