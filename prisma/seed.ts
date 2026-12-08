import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const collegeName = process.env.COLLEGE_NAME?.trim() || "Campus College";
  // Placeholder domain: update COLLEGE_EMAIL_DOMAIN in .env to your real college domain and re-run `npm run db:seed`.
  const allowedDomain = (process.env.COLLEGE_EMAIL_DOMAIN?.trim() || "student.example.edu")
    .toLowerCase()
    .replace(/^@/, "");

  // Ensure a single active CollegeSettings row exists and stays in sync with env
  const existing = await prisma.collegeSettings.findFirst();

  const college = existing
    ? await prisma.collegeSettings.update({
        where: { id: existing.id },
        data: {
          name: collegeName,
          allowedEmailDomain: allowedDomain,
          isActive: true,
        },
      })
    : await prisma.collegeSettings.create({
        data: {
          name: collegeName,
          allowedEmailDomain: allowedDomain,
          isActive: true,
        },
      });

  await prisma.securityDeskSettings.upsert({
    where: { collegeId: college.id },
    update: {},
    create: {
      collegeId: college.id,
      deskName: "Main Campus Security Desk",
      location: "Main Gate & Central Library Help Counter",
      hoursNote: "Open daily for verified student pickups",
      isEnabled: true,
    },
  });

  console.log(
    `Seeded CollegeSettings: "${college.name}" (domain: @${college.allowedEmailDomain}, id: ${college.id})`
  );
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
