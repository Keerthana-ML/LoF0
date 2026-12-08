-- CreateTable
CREATE TABLE "CollegeSettings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "allowedEmailDomain" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "collegeId" TEXT NOT NULL,
    "fullName" TEXT,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "phone" TEXT,
    "emailVerifiedAt" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "role" TEXT NOT NULL DEFAULT 'STUDENT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Student_collegeId_fkey" FOREIGN KEY ("collegeId") REFERENCES "CollegeSettings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "OtpCode" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT,
    "email" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "maxAttempts" INTEGER NOT NULL DEFAULT 5,
    "expiresAt" DATETIME NOT NULL,
    "usedAt" DATETIME,
    "invalidated" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "OtpCode_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "userAgent" TEXT,
    "ipAddress" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Session_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LostReport" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "collegeId" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "lostAt" DATETIME NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'REPORTED',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LostReport_collegeId_fkey" FOREIGN KEY ("collegeId") REFERENCES "CollegeSettings" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "LostReport_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FoundReport" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "collegeId" TEXT NOT NULL,
    "finderId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "foundAt" DATETIME NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'REPORTED',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "FoundReport_collegeId_fkey" FOREIGN KEY ("collegeId") REFERENCES "CollegeSettings" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "FoundReport_finderId_fkey" FOREIGN KEY ("finderId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ItemPhoto" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lostReportId" TEXT,
    "foundReportId" TEXT,
    "storageKey" TEXT NOT NULL,
    "altText" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ItemPhoto_lostReportId_fkey" FOREIGN KEY ("lostReportId") REFERENCES "LostReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ItemPhoto_foundReportId_fkey" FOREIGN KEY ("foundReportId") REFERENCES "FoundReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ContactRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requesterId" TEXT NOT NULL,
    "lostReportId" TEXT,
    "foundReportId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "note" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ContactRequest_requesterId_fkey" FOREIGN KEY ("requesterId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ContactRequest_lostReportId_fkey" FOREIGN KEY ("lostReportId") REFERENCES "LostReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ContactRequest_foundReportId_fkey" FOREIGN KEY ("foundReportId") REFERENCES "FoundReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Message" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "contactRequestId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Message_contactRequestId_fkey" FOREIGN KEY ("contactRequestId") REFERENCES "ContactRequest" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Message_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "VerificationQuestion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "foundReportId" TEXT NOT NULL,
    "prompt" TEXT NOT NULL,
    "answerHash" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VerificationQuestion_foundReportId_fkey" FOREIGN KEY ("foundReportId") REFERENCES "FoundReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "VerificationAttempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "foundReportId" TEXT NOT NULL,
    "claimantId" TEXT NOT NULL,
    "passed" BOOLEAN NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VerificationAttempt_foundReportId_fkey" FOREIGN KEY ("foundReportId") REFERENCES "FoundReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "VerificationAttempt_claimantId_fkey" FOREIGN KEY ("claimantId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "HandoverRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "foundReportId" TEXT NOT NULL,
    "finderId" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "method" TEXT NOT NULL,
    "scheduledLocation" TEXT,
    "depositedAtSecurityDeskAt" DATETIME,
    "authorizedRepId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "HandoverRecord_foundReportId_fkey" FOREIGN KEY ("foundReportId") REFERENCES "FoundReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HandoverRecord_finderId_fkey" FOREIGN KEY ("finderId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HandoverRecord_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HandoverRecord_authorizedRepId_fkey" FOREIGN KEY ("authorizedRepId") REFERENCES "AuthorizedRepresentative" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ReturnConfirmation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "foundReportId" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "confirmedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notes" TEXT,
    CONSTRAINT "ReturnConfirmation_foundReportId_fkey" FOREIGN KEY ("foundReportId") REFERENCES "FoundReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ReturnConfirmation_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "readAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Notification_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AdminAccount" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "collegeId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AdminAccount_collegeId_fkey" FOREIGN KEY ("collegeId") REFERENCES "CollegeSettings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SecurityDeskSettings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "collegeId" TEXT NOT NULL,
    "deskName" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "hoursNote" TEXT,
    "isEnabled" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "SecurityDeskSettings_collegeId_fkey" FOREIGN KEY ("collegeId") REFERENCES "CollegeSettings" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AuthorizedRepresentative" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "repName" TEXT NOT NULL,
    "repEmail" TEXT NOT NULL,
    "relationNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AuthorizedRepresentative_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ActivityLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT,
    "action" TEXT NOT NULL,
    "email" TEXT,
    "ipAddress" TEXT,
    "metadata" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ActivityLog_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "CollegeSettings_allowedEmailDomain_key" ON "CollegeSettings"("allowedEmailDomain");

-- CreateIndex
CREATE UNIQUE INDEX "Student_email_key" ON "Student"("email");

-- CreateIndex
CREATE INDEX "Student_collegeId_idx" ON "Student"("collegeId");

-- CreateIndex
CREATE INDEX "Student_status_idx" ON "Student"("status");

-- CreateIndex
CREATE INDEX "OtpCode_email_purpose_idx" ON "OtpCode"("email", "purpose");

-- CreateIndex
CREATE INDEX "OtpCode_studentId_purpose_idx" ON "OtpCode"("studentId", "purpose");

-- CreateIndex
CREATE INDEX "OtpCode_expiresAt_idx" ON "OtpCode"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "Session_tokenHash_key" ON "Session"("tokenHash");

-- CreateIndex
CREATE INDEX "Session_studentId_idx" ON "Session"("studentId");

-- CreateIndex
CREATE INDEX "Session_expiresAt_idx" ON "Session"("expiresAt");

-- CreateIndex
CREATE INDEX "LostReport_collegeId_status_idx" ON "LostReport"("collegeId", "status");

-- CreateIndex
CREATE INDEX "LostReport_studentId_idx" ON "LostReport"("studentId");

-- CreateIndex
CREATE INDEX "FoundReport_collegeId_status_idx" ON "FoundReport"("collegeId", "status");

-- CreateIndex
CREATE INDEX "FoundReport_finderId_idx" ON "FoundReport"("finderId");

-- CreateIndex
CREATE INDEX "ItemPhoto_lostReportId_idx" ON "ItemPhoto"("lostReportId");

-- CreateIndex
CREATE INDEX "ItemPhoto_foundReportId_idx" ON "ItemPhoto"("foundReportId");

-- CreateIndex
CREATE INDEX "ContactRequest_requesterId_idx" ON "ContactRequest"("requesterId");

-- CreateIndex
CREATE INDEX "ContactRequest_lostReportId_idx" ON "ContactRequest"("lostReportId");

-- CreateIndex
CREATE INDEX "ContactRequest_foundReportId_idx" ON "ContactRequest"("foundReportId");

-- CreateIndex
CREATE INDEX "Message_contactRequestId_createdAt_idx" ON "Message"("contactRequestId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationQuestion_foundReportId_key" ON "VerificationQuestion"("foundReportId");

-- CreateIndex
CREATE INDEX "VerificationAttempt_foundReportId_claimantId_idx" ON "VerificationAttempt"("foundReportId", "claimantId");

-- CreateIndex
CREATE UNIQUE INDEX "HandoverRecord_foundReportId_key" ON "HandoverRecord"("foundReportId");

-- CreateIndex
CREATE INDEX "HandoverRecord_finderId_idx" ON "HandoverRecord"("finderId");

-- CreateIndex
CREATE INDEX "HandoverRecord_ownerId_idx" ON "HandoverRecord"("ownerId");

-- CreateIndex
CREATE UNIQUE INDEX "ReturnConfirmation_foundReportId_key" ON "ReturnConfirmation"("foundReportId");

-- CreateIndex
CREATE INDEX "ReturnConfirmation_ownerId_idx" ON "ReturnConfirmation"("ownerId");

-- CreateIndex
CREATE INDEX "Notification_studentId_readAt_idx" ON "Notification"("studentId", "readAt");

-- CreateIndex
CREATE UNIQUE INDEX "AdminAccount_email_key" ON "AdminAccount"("email");

-- CreateIndex
CREATE INDEX "AdminAccount_collegeId_idx" ON "AdminAccount"("collegeId");

-- CreateIndex
CREATE UNIQUE INDEX "SecurityDeskSettings_collegeId_key" ON "SecurityDeskSettings"("collegeId");

-- CreateIndex
CREATE INDEX "AuthorizedRepresentative_studentId_idx" ON "AuthorizedRepresentative"("studentId");

-- CreateIndex
CREATE INDEX "ActivityLog_studentId_createdAt_idx" ON "ActivityLog"("studentId", "createdAt");

-- CreateIndex
CREATE INDEX "ActivityLog_action_createdAt_idx" ON "ActivityLog"("action", "createdAt");
