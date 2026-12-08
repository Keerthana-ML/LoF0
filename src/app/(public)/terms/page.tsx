import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Terms and Conditions — Campus Lost & Found",
  description: "Terms and community guidelines for Campus Lost & Found.",
};

export default function TermsPage() {
  return (
    <InfoPageShell
      badge="Community Guidelines"
      title="Terms and Conditions"
      subtitle="Simple, fair expectations for participating in our campus lost-and-found community (placeholder terms for Phase 1)."
    >
      <section>
        <h2 className="font-heading text-lg font-bold text-ink">1. Student-Only Use</h2>
        <p className="mt-2">
          Campus Lost &amp; Found is intended strictly for students and authorized campus staff of a
          single college community.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-lg font-bold text-ink">2. Honest Reporting &amp; Verification</h2>
        <p className="mt-2">
          Finders agree to describe found items accurately and set fair verification questions. Claimants
          may only request items that genuinely belong to them or someone they are explicitly
          authorised to represent.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-lg font-bold text-ink">3. Handovers &amp; Security Desk Confirmation</h2>
        <p className="mt-2">
          Depositing an item at the college security desk is recorded as a custody transfer and does
          not mark an item as returned until the rightful owner confirms collection.
        </p>
      </section>
    </InfoPageShell>
  );
}
