import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy — Campus Lost & Found",
  description: "Privacy commitments for Campus Lost & Found.",
};

export default function PrivacyPage() {
  return (
    <InfoPageShell
      badge="Privacy Commitment"
      title="Privacy Policy"
      subtitle="Clear, student-friendly privacy principles (placeholder policy for the public landing phase)."
    >
      <section>
        <h2 className="font-heading text-lg font-bold text-ink">1. Public Landing Phase</h2>
        <p className="mt-2">
          In this initial public phase, Campus Lost &amp; Found does not collect accounts, logins,
          item reports, or personal student information. No real listings are displayed anywhere on
          this site.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-lg font-bold text-ink">2. College-Only Access (Upcoming Phases)</h2>
        <p className="mt-2">
          Once student accounts launch, access to lost and found reports will require a verified
          college email address. Public visitors will continue to see only general information about
          the platform.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-lg font-bold text-ink">3. Optional Phone Numbers &amp; Private Verification</h2>
        <p className="mt-2">
          Sharing a phone number will always be optional and never shown on public listings. Private
          ownership verification questions and answers are visible only to the relevant finder and
          claimant.
        </p>
      </section>
    </InfoPageShell>
  );
}
