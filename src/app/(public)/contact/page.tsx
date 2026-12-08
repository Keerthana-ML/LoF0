import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "Contact — Campus Lost & Found",
  description: "Contact information for the Campus Lost & Found student support team.",
};

export default function ContactPage() {
  return (
    <InfoPageShell
      badge="Campus Support"
      title="Contact Us"
      subtitle="Questions, feedback, or suggestions as we prepare the student portal? Reach out through our campus channels."
    >
      <section>
        <h2 className="font-heading text-lg font-bold text-ink">Student Support Desk</h2>
        <p className="mt-2">
          This page contains placeholder contact details for the public landing phase. During full
          campus rollout, verified college support email addresses and campus security desk hours will
          be published here.
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-surface-soft p-5 border border-border-soft">
          <h3 className="font-heading text-base font-bold text-ink">Platform Inquiries</h3>
          <p className="mt-1 text-sm">support@campus-lost-and-found.example.edu</p>
          <p className="mt-1 text-xs text-ink-muted">Placeholder address for Phase 1 preview</p>
        </div>

        <div className="rounded-2xl bg-surface-soft p-5 border border-border-soft">
          <h3 className="font-heading text-base font-bold text-ink">Campus Security Desk</h3>
          <p className="mt-1 text-sm">Main Gate &amp; Central Library Help Counter</p>
          <p className="mt-1 text-xs text-ink-muted">Handover integration arrives in upcoming phases</p>
        </div>
      </div>
    </InfoPageShell>
  );
}
