export interface NavItem {
  label: string;
  href: string;
  isSectionLink?: boolean;
}

export const SITE_INFO = {
  name: "Campus Lost & Found",
  collegeNote: "Student-only lost & found for our college campus.",
  storyDisclaimer: "Illustrative story only — not real student tracking.",
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "How It Works", href: "/#how-it-works", isSectionLink: true },
  { label: "About", href: "/about" },
];

export const AUTH_LINKS: NavItem[] = [
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
];

export const HOW_IT_WORKS_STEPS = [
  {
    id: "report-lost",
    stepNumber: 1,
    title: "Report Lost",
    description: "Share what went missing and where you last saw it.",
    accentClass: "bg-secondary-soft text-secondary-dark",
  },
  {
    id: "report-found",
    stepNumber: 2,
    title: "Report Found",
    description: "Snap a quick photo and set a private check question.",
    accentClass: "bg-primary-soft text-primary-dark",
  },
  {
    id: "discover-match",
    stepNumber: 3,
    title: "Discover a Match",
    description: "Browse campus-only reports to spot matching items.",
    accentClass: "bg-lavender-soft text-lavender",
  },
  {
    id: "verify-ownership",
    stepNumber: 4,
    title: "Verify Ownership",
    description: "Answer the finder's secret question in private.",
    accentClass: "bg-sunny-soft text-amber-800",
  },
  {
    id: "return-item",
    stepNumber: 5,
    title: "Return the Item",
    description: "Meet up, use the security desk, or send a trusted friend.",
    accentClass: "bg-accent-soft text-accent-dark",
  },
] as const;

export const TRUST_PILLARS = [
  {
    id: "college-email",
    title: "College Email Only",
    description: "Only verified students at our college can sign in.",
    tone: "primary" as const,
  },
  {
    id: "optional-phone",
    title: "Private Phone Numbers",
    description: "Phone numbers are optional and never shown publicly.",
    tone: "secondary" as const,
  },
  {
    id: "private-verification",
    title: "Private Ownership Check",
    description: "Owners prove an item is theirs using a hidden detail.",
    tone: "lavender" as const,
  },
  {
    id: "security-desk-rule",
    title: "Confirmed Returns Only",
    description: "A security desk drop-off isn't \"returned\" until the owner confirms pickup.",
    tone: "accent" as const,
  },
] as const;

export const BENEFITS_LIST = [
  {
    id: "easy-recovery",
    title: "Easy Recovery",
    description: "One tidy campus hub instead of messy group chats.",
    tone: "primary" as const,
  },
  {
    id: "college-only",
    title: "College-Only Community",
    description: "Built exclusively for students on our campus.",
    tone: "accent" as const,
  },
  {
    id: "privacy-friendly",
    title: "Privacy-Friendly Communication",
    description: "Coordinate returns without exposing personal contact details.",
    tone: "lavender" as const,
  },
  {
    id: "secure-verification",
    title: "Secure Ownership Verification",
    description: "Private check questions stop wrong claims.",
    tone: "sunny" as const,
  },
  {
    id: "flexible-handover",
    title: "Flexible Handover Options",
    description: "Meet directly, use the security desk, or send a trusted rep.",
    tone: "secondary" as const,
  },
] as const;

export const HANDOVER_OPTIONS = [
  {
    id: "direct",
    label: "Direct Handover",
    note: "Meet in a busy campus spot like the library lobby.",
    badge: "In person",
  },
  {
    id: "security-desk",
    label: "College Security Desk",
    note: "Safe drop-off — only marked returned once the owner confirms pickup.",
    badge: "Most popular",
  },
  {
    id: "representative",
    label: "Authorised Rep",
    note: "A trusted classmate collects it on the owner's behalf.",
    badge: "Trusted friend",
  },
] as const;
