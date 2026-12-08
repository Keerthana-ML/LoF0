import { NextRequest, NextResponse } from "next/server";
import { deleteCurrentSession, getClientIp, verifyCsrfOrigin } from "@/lib/auth";
import { logActivity } from "@/lib/activityLog";

export async function POST(request: NextRequest) {
  if (!verifyCsrfOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const studentId = await deleteCurrentSession();
  if (studentId) {
    await logActivity({
      studentId,
      action: "LOGOUT",
      ipAddress: getClientIp(request),
    });
  }

  return NextResponse.json({ ok: true, redirectTo: "/" });
}
