import { NextResponse } from "next/server";
import { getCurrentStudent } from "@/lib/auth";

export async function GET() {
  const student = await getCurrentStudent();
  if (!student) {
    return NextResponse.json(
      { authenticated: false, student: null },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    {
      authenticated: true,
      student: {
        id: student.id,
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        collegeName: student.collegeName,
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
