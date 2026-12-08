export interface StoryScene {
  id: number;
  title: string;
  tag: string;
  caption: string;
  accentBg: string;
  accentText: string;
}

export const STORY_SCENES: StoryScene[] = [
  {
    id: 1,
    title: "Left Near the Library",
    tag: "Scene 1",
    caption: "A student leaves their headphones behind near the library.",
    accentBg: "bg-secondary-soft",
    accentText: "text-secondary-dark",
  },
  {
    id: 2,
    title: "Spotted by a Classmate",
    tag: "Scene 2",
    caption: "Another student notices the headphones and picks them up.",
    accentBg: "bg-accent-soft",
    accentText: "text-accent-dark",
  },
  {
    id: 3,
    title: "Reported in Seconds",
    tag: "Scene 3",
    caption: "The finder logs in, taps \"Report Found\", and uploads a photo.",
    accentBg: "bg-primary-soft",
    accentText: "text-primary-dark",
  },
  {
    id: 4,
    title: "Match Discovered",
    tag: "Scene 4",
    caption: "The owner logs in and spots the matching listing.",
    accentBg: "bg-lavender-soft",
    accentText: "text-lavender",
  },
  {
    id: 5,
    title: "Private Verification",
    tag: "Scene 5",
    caption: "The owner answers the finder's private verification question.",
    accentBg: "bg-sunny-soft",
    accentText: "text-amber-800",
  },
  {
    id: 6,
    title: "Safe Campus Handover",
    tag: "Scene 6",
    caption: "Both pick a safe handover: direct, security desk, or trusted rep.",
    accentBg: "bg-primary-soft",
    accentText: "text-primary-dark",
  },
  {
    id: 7,
    title: "Back Where They Belong",
    tag: "Scene 7",
    caption: "Headphones returned, pickup confirmed, and both students smile.",
    accentBg: "bg-accent-soft",
    accentText: "text-accent-dark",
  },
];
