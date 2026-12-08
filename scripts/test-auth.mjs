import assert from "node:assert/strict";
import { PrismaClient } from "@prisma/client";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";
const prisma = new PrismaClient();

const TEST_EMAIL = `authtest_${Date.now()}@student.example.edu`;
const PASS_1 = "CampusPass123!";
const PASS_2 = "CampusNewPass456!";

function extractSessionCookie(res) {
  const setCookie = res.headers.getSetCookie?.() ?? [];
  for (const line of setCookie) {
    if (line.startsWith("clf_session=")) {
      return line.split(";")[0];
    }
  }
  const single = res.headers.get("set-cookie");
  if (single && single.includes("clf_session=")) {
    const match = single.match(/clf_session=[^;]+/);
    if (match) return match[0];
  }
  return null;
}

async function api(path, options = {}) {
  return fetch(`${BASE_URL}${path}`, {
    redirect: "manual",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
}

async function run() {
  console.log(`Running Phase 2 auth & route-protection checks against ${BASE_URL}...`);

  // 1. Register wrong domain -> rejected
  const wrongDomainRes = await api("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      fullName: "Wrong Domain",
      email: "user@gmail.com",
      password: PASS_1,
    }),
  });
  assert.equal(wrongDomainRes.status, 400, "Wrong domain should be rejected with 400");
  console.log("✓ 1. Wrong college domain rejected (400)");

  // 2. Register valid domain -> 201 + hashed password + hashed OTP
  const regRes = await api("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      fullName: "Auth Tester",
      email: TEST_EMAIL,
      password: PASS_1,
      phone: "9876543210",
    }),
  });
  const regJson = await regRes.json();
  assert.equal(regRes.status, 201, `Valid registration failed: ${JSON.stringify(regJson)}`);
  assert.ok(regJson.devCode, "Dev OTP code expected in development mode");

  const student = await prisma.student.findUnique({ where: { email: TEST_EMAIL } });
  assert.ok(student, "Student should exist in DB");
  assert.notEqual(student.passwordHash, PASS_1, "Password must be hashed");
  const otpRow = await prisma.otpCode.findFirst({
    where: { email: TEST_EMAIL, purpose: "EMAIL_VERIFICATION", invalidated: false },
    orderBy: { createdAt: "desc" },
  });
  assert.ok(otpRow && otpRow.codeHash !== regJson.devCode, "OTP must be hashed in DB");
  console.log("✓ 2. Valid college email registered (201) with hashed password & hashed OTP");

  // 3. Duplicate email (uppercase) -> rejected (409)
  const dupRes = await api("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      email: TEST_EMAIL.toUpperCase(),
      password: PASS_1,
    }),
  });
  assert.equal(dupRes.status, 409, "Duplicate case-insensitive email must return 409");
  console.log("✓ 3. Duplicate email (case-insensitive) rejected (409)");

  // 4. Login before verification -> rejected (403 EMAIL_UNVERIFIED)
  const unverifiedLoginRes = await api("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, password: PASS_1 }),
  });
  const unverifiedLoginJson = await unverifiedLoginRes.json();
  assert.equal(unverifiedLoginRes.status, 403);
  assert.equal(unverifiedLoginJson.code, "EMAIL_UNVERIFIED");
  console.log("✓ 4. Login before email verification blocked (403 EMAIL_UNVERIFIED)");

  // 5. Accessing /dashboard while logged out -> redirected to /login
  const dashLoggedOut = await fetch(`${BASE_URL}/dashboard`, { redirect: "manual" });
  assert.ok(
    dashLoggedOut.status >= 300 && dashLoggedOut.status < 400,
    `Expected redirect for logged-out /dashboard, got ${dashLoggedOut.status}`
  );
  assert.ok(
    (dashLoggedOut.headers.get("location") || "").includes("/login"),
    "Logged-out /dashboard should redirect to /login"
  );
  console.log("✓ 5. Logged-out /dashboard redirected to /login");

  // 6. Wrong OTP 5 times -> exhausts & invalidates OTP
  const wrongCode = regJson.devCode === "000000" ? "111111" : "000000";
  for (let i = 1; i <= 5; i++) {
    const badOtpRes = await api("/api/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ email: TEST_EMAIL, code: wrongCode }),
    });
    assert.equal(badOtpRes.status, 400);
  }
  const realAfterExhaust = await api("/api/auth/verify-email", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, code: regJson.devCode }),
  });
  assert.equal(realAfterExhaust.status, 400, "Exhausted OTP must stay invalidated");
  console.log("✓ 6. 5 wrong OTP attempts invalidated the code");

  // 7. Resend cooldown enforced (429), then after cooldown window, resend succeeds
  const earlyResend = await api("/api/auth/resend-otp", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, purpose: "EMAIL_VERIFICATION" }),
  });
  assert.equal(earlyResend.status, 429, "Resend within 60s should return 429");

  await prisma.otpCode.updateMany({
    where: { email: TEST_EMAIL, purpose: "EMAIL_VERIFICATION" },
    data: { createdAt: new Date(Date.now() - 65_000) },
  });

  const resendRes = await api("/api/auth/resend-otp", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, purpose: "EMAIL_VERIFICATION" }),
  });
  const resendJson = await resendRes.json();
  assert.equal(resendRes.status, 200);
  assert.ok(resendJson.devCode, "Resent dev OTP expected");
  console.log("✓ 7. Resend cooldown (429) and resend new OTP (200) verified");

  // 8. Expired OTP test
  await prisma.otpCode.updateMany({
    where: { email: TEST_EMAIL, purpose: "EMAIL_VERIFICATION", invalidated: false },
    data: { expiresAt: new Date(Date.now() - 1000) },
  });
  const expiredRes = await api("/api/auth/verify-email", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, code: resendJson.devCode }),
  });
  assert.equal(expiredRes.status, 400, "Expired OTP must be rejected");

  // Re-issue fresh OTP after shifting createdAt
  await prisma.otpCode.updateMany({
    where: { email: TEST_EMAIL, purpose: "EMAIL_VERIFICATION" },
    data: { createdAt: new Date(Date.now() - 65_000) },
  });
  const freshResend = await api("/api/auth/resend-otp", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, purpose: "EMAIL_VERIFICATION" }),
  });
  const freshJson = await freshResend.json();
  assert.equal(freshResend.status, 200);
  console.log("✓ 8. Expired OTP rejected (400) and fresh OTP issued");

  // 9. Verify with correct OTP -> 200 + session cookie
  const verifyOk = await api("/api/auth/verify-email", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, code: freshJson.devCode }),
  });
  assert.equal(verifyOk.status, 200);
  const cookie1 = extractSessionCookie(verifyOk);
  assert.ok(cookie1, "Verification should set clf_session cookie");
  console.log("✓ 9. Correct OTP verified email and set session cookie");

  // 10. Access /dashboard while logged in -> 200 with Welcome + Account verified
  const dashOk = await fetch(`${BASE_URL}/dashboard`, {
    redirect: "manual",
    headers: { Cookie: cookie1 },
  });
  assert.equal(dashOk.status, 200);
  const dashHtml = (await dashOk.text()).replace(/<!--[\s\S]*?-->/g, "");
  assert.ok(dashHtml.includes("Welcome, Auth Tester"), "Dashboard must welcome student");
  assert.ok(dashHtml.includes("Account verified"), "Dashboard must show verified badge");

  // Logged-in user visiting /login or /register redirects to /dashboard
  const loginWhenAuthed = await fetch(`${BASE_URL}/login`, {
    redirect: "manual",
    headers: { Cookie: cookie1 },
  });
  const loginAuthedBody = await loginWhenAuthed.text();
  const redirectedToDash =
    (loginWhenAuthed.status >= 300 &&
      loginWhenAuthed.status < 400 &&
      (loginWhenAuthed.headers.get("location") || "").includes("/dashboard")) ||
    loginAuthedBody.includes("/dashboard");
  assert.ok(redirectedToDash, "Logged-in user on /login must redirect to /dashboard");

  const registerWhenAuthed = await fetch(`${BASE_URL}/register`, {
    redirect: "manual",
    headers: { Cookie: cookie1 },
  });
  const registerAuthedBody = await registerWhenAuthed.text();
  const registerRedirected =
    (registerWhenAuthed.status >= 300 &&
      registerWhenAuthed.status < 400 &&
      (registerWhenAuthed.headers.get("location") || "").includes("/dashboard")) ||
    registerAuthedBody.includes("/dashboard");
  assert.ok(registerRedirected, "Logged-in user on /register must redirect to /dashboard");
  console.log("✓ 10. Authenticated /dashboard renders (200) & /login, /register redirect to /dashboard");

  // 11. Wrong password -> 401 uniform message
  const badPassRes = await api("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, password: "WrongPassword999" }),
  });
  assert.equal(badPassRes.status, 401);
  const badPassJson = await badPassRes.json();
  assert.equal(badPassJson.error, "Invalid email or password.");
  console.log("✓ 11. Wrong password rejected with uniform 401 message");

  // 12. Logout deletes session -> /dashboard redirects (both without cookie and with stale cookie)
  const logoutRes = await api("/api/auth/logout", {
    method: "POST",
    headers: { Cookie: cookie1 },
  });
  assert.equal(logoutRes.status, 200);
  const clearedCookie = logoutRes.headers.get("set-cookie") || "";
  assert.ok(clearedCookie.includes("Max-Age=0"), "Logout must clear session cookie");

  const dashNoCookieAfterLogout = await fetch(`${BASE_URL}/dashboard`, { redirect: "manual" });
  assert.equal(dashNoCookieAfterLogout.status, 307);

  const dashStaleCookie = await fetch(`${BASE_URL}/dashboard`, {
    redirect: "manual",
    headers: { Cookie: cookie1 },
  });
  const dashStaleBody = await dashStaleCookie.text();
  assert.ok(!dashStaleBody.includes("Account verified"), "Stale cookie must never render dashboard");
  assert.ok(
    (dashStaleCookie.status >= 300 && dashStaleCookie.status < 400) || dashStaleBody.includes("/login"),
    "Stale cookie must redirect to /login"
  );
  console.log("✓ 12. Logout cleared cookie & deleted session; /dashboard rejects both empty and stale cookies");

  // 13. Login -> keep session2 -> forgot/reset password -> session2 invalidated!
  const loginRes = await api("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, password: PASS_1 }),
  });
  assert.equal(loginRes.status, 200);
  const cookie2 = extractSessionCookie(loginRes);
  assert.ok(cookie2);

  // Uniform forgot-password response for unknown email
  const forgotUnknown = await api("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email: "nobody@student.example.edu" }),
  });
  assert.equal(forgotUnknown.status, 200);

  const forgotKnown = await api("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL }),
  });
  const forgotJson = await forgotKnown.json();
  assert.equal(forgotKnown.status, 200);
  assert.ok(forgotJson.devCode, "Reset OTP expected in dev");

  const resetRes = await api("/api/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({
      email: TEST_EMAIL,
      code: forgotJson.devCode,
      newPassword: PASS_2,
    }),
  });
  assert.equal(resetRes.status, 200);

  // Old session cookie2 must now fail on /dashboard (never render dashboard, redirect to /login)
  const dashOldSession = await fetch(`${BASE_URL}/dashboard`, {
    redirect: "manual",
    headers: { Cookie: cookie2 },
  });
  const dashOldBody = await dashOldSession.text();
  assert.ok(!dashOldBody.includes("Account verified"), "Old session must not render dashboard");
  const oldSessionBlocked =
    (dashOldSession.status >= 300 && dashOldSession.status < 400) ||
    dashOldBody.includes("/login");
  assert.ok(oldSessionBlocked, "Old session must be invalid after password reset");

  // Login with new password succeeds
  const loginNewPass = await api("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: TEST_EMAIL, password: PASS_2 }),
  });
  assert.equal(loginNewPass.status, 200);
  console.log("✓ 13. Forgot/reset password works and invalidates old sessions");

  // 14. Check ActivityLog recorded actions cleanly
  const logs = await prisma.activityLog.findMany({
    where: { email: TEST_EMAIL },
    select: { action: true },
  });
  const actions = new Set(logs.map((l) => l.action));
  for (const expected of [
    "REGISTRATION",
    "EMAIL_VERIFIED",
    "LOGIN_FAILED",
    "LOGIN_SUCCESS",
    "PASSWORD_RESET_REQUESTED",
    "PASSWORD_RESET_COMPLETED",
  ]) {
    assert.ok(actions.has(expected), `ActivityLog missing ${expected}`);
  }
  console.log("✓ 14. ActivityLog recorded all auth events cleanly");

  // Clean up any test user records
  await prisma.activityLog.deleteMany({
    where: { email: { startsWith: "authtest_" } },
  });
  await prisma.student.deleteMany({
    where: { email: { startsWith: "authtest_" } },
  });
  console.log("✓ Cleaned up temporary test data. All Phase 2 auth checks passed!");
}

run()
  .catch((err) => {
    console.error("Test failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.activityLog.deleteMany({
      where: { email: { startsWith: "authtest_" } },
    }).catch(() => {});
    await prisma.student.deleteMany({
      where: { email: { startsWith: "authtest_" } },
    }).catch(() => {});
    await prisma.$disconnect();
  });
