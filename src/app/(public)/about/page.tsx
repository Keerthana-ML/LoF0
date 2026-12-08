import type { Metadata } from "next";
import { InfoPageShell } from "@/components/layout/InfoPageShell";

export const metadata: Metadata = {
  title: "About — Campus Lost & Found",
  description: "Learn about the student-only Campus Lost & Found initiative.",
};

export default function AboutPage() {
  return (
    <InfoPageShell
      badge="About the Platform"
      title="About Campus Lost & Found"
      subtitle="A calm, student-only space built to help belongings find their way back across one college campus."
    >
      <section>
        <h2 className="font-heading text-lg font-bold text-ink">Why We Built It</h2>
        <p className="mt-2">
          Misplacing everyday essentials like headphones, chargers, notebooks, or student IDs happens
          to almost everyone during a busy semester. Instead of scattered messages across dozens of
          chat groups, Campus Lost &amp; Found provides one structured, college-only place to reconnect
          finders and owners.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-lg font-bold text-ink">Designed Around Student Privacy</h2>
        <p className="mt-2">
          Only verified students from our college will be able to access item reports once student
          accounts launch in the next phase. Public visitors never see item listings, and phone numbers
          are always optional and never displayed publicly.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-lg font-bold text-ink">Verified Handovers</h2>
        <p className="mt-2">
          Finders set a private verification question to confirm true ownership before arranging a
          direct handover, dropping an item at the college security desk, or coordinating with an
          authorised representative.
        </p>
      </section>
    </InfoPageShell>
  );
}
