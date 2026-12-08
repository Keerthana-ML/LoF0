import type { HandoverChoiceId } from "@/components/illustrations/scenes/Scene6SafeHandover";

export const FILM_DURATION_MS = 45000;

export type ActorPose =
  | "idle"
  | "walking"
  | "bending"
  | "sitting"
  | "typing"
  | "worried"
  | "excited"
  | "thankyou"
  | "celebrating";

export interface TimelineScene {
  id: number;
  title: string;
  tag: string;
  caption: string;
  startMs: number;
  endMs: number;
  staticPreviewMs: number;
}

export const TIMELINE_SCENES: TimelineScene[] = [
  {
    id: 1,
    title: "Dropped Near the Library",
    tag: "Scene 1",
    caption: "A student walks past the library and accidentally leaves their headphones behind.",
    startMs: 0,
    endMs: 6500,
    staticPreviewMs: 3600,
  },
  {
    id: 2,
    title: "Found by a Classmate",
    tag: "Scene 2",
    caption: "Another student notices the headphones and bends down to pick them up.",
    startMs: 6500,
    endMs: 12500,
    staticPreviewMs: 9600,
  },
  {
    id: 3,
    title: "Reported on Campus",
    tag: "Scene 3",
    caption: "The finder opens a laptop, taps Report Found, uploads a photo, and submits.",
    startMs: 12500,
    endMs: 19500,
    staticPreviewMs: 18400,
  },
  {
    id: 4,
    title: "Owner Spots the Match",
    tag: "Scene 4",
    caption: "Back on campus, the owner checks the feed and spots the matching headphones.",
    startMs: 19500,
    endMs: 25500,
    staticPreviewMs: 24200,
  },
  {
    id: 5,
    title: "Private Ownership Check",
    tag: "Scene 5",
    caption: "The owner answers the finder's private verification question to confirm ownership.",
    startMs: 25500,
    endMs: 32000,
    staticPreviewMs: 30800,
  },
  {
    id: 6,
    title: "Safe Handover Options",
    tag: "Scene 6",
    caption: "Both choose a safe handover: direct, college security desk, or authorised rep.",
    startMs: 32000,
    endMs: 39500,
    staticPreviewMs: 35800,
  },
  {
    id: 7,
    title: "Reunited & Returned",
    tag: "Scene 7",
    caption: "Headphones are returned safely, both celebrate, and the item is marked returned.",
    startMs: 39500,
    endMs: 45000,
    staticPreviewMs: 44000,
  },
];

export interface Keyframe {
  t: number;
  v: number;
}

export interface CameraState {
  cx: number;
  cy: number;
  zoom: number;
}

export interface ActorState {
  x: number;
  y: number;
  scale: number;
  flipX: boolean;
  opacity: number;
  pose: ActorPose;
  headTurn: number; // -1 left, 0 center, 1 right
  withBackpack: boolean;
  noticeBubble: boolean;
}

export interface HeadphonesState {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
}

export interface EvaluatedFilmState {
  t: number;
  scene: TimelineScene;
  sceneIndex: number;
  captionOpacity: number;
  camera: CameraState;
  student1: ActorState;
  student2: ActorState;
  headphones: HeadphonesState;
  // Scene 3 laptop mock progress
  laptopOpacity: number;
  laptopTapProgress: number; // 0..1
  laptopPhotoProgress: number; // 0..1
  laptopSubmitted: boolean;
  // Scene 4 owner phone/laptop mock progress
  ownerDeviceOpacity: number;
  listingScrollOffset: number;
  matchHighlighted: boolean;
  // Scene 5 verification mock progress
  verifyCardOpacity: number;
  verifyTypedLength: number;
  verifySuccess: boolean;
  // Scene 6 handover chips & active demo option
  showHandoverChips: boolean;
  activeHandoverDemo: HandoverChoiceId;
  securityDeskGlow: boolean;
  repBadgeOpacity: number;
  // Scene 7 finale badge & sparkles
  successBadgeOpacity: number;
  sparklesOpacity: number;
}

export const VERIFY_DEMO_ANSWER = "Blue planet sticker";

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

function easeInOut(u: number): number {
  const x = clamp01(u);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export function sampleTrack(frames: Keyframe[], t: number): number {
  if (frames.length === 0) return 0;
  if (t <= frames[0].t) return frames[0].v;
  if (t >= frames[frames.length - 1].t) return frames[frames.length - 1].v;

  for (let i = 0; i < frames.length - 1; i++) {
    const a = frames[i];
    const b = frames[i + 1];
    if (t >= a.t && t <= b.t) {
      const span = b.t - a.t;
      if (span <= 0) return b.v;
      const u = easeInOut((t - a.t) / span);
      return a.v + (b.v - a.v) * u;
    }
  }
  return frames[frames.length - 1].v;
}

const CAMERA_CX: Keyframe[] = [
  { t: 0, v: 260 },
  { t: 4500, v: 355 },
  { t: 6500, v: 365 },
  { t: 12500, v: 365 },
  { t: 14500, v: 375 },
  { t: 19500, v: 375 },
  { t: 21500, v: 135 },
  { t: 25500, v: 135 },
  { t: 27000, v: 148 },
  { t: 32000, v: 148 },
  { t: 34200, v: 465 },
  { t: 37200, v: 560 },
  { t: 39500, v: 460 },
  { t: 41500, v: 400 },
  { t: 45000, v: 400 },
];

const CAMERA_CY: Keyframe[] = [
  { t: 0, v: 218 },
  { t: 12500, v: 225 },
  { t: 14500, v: 242 },
  { t: 19500, v: 242 },
  { t: 21500, v: 238 },
  { t: 32000, v: 230 },
  { t: 34200, v: 228 },
  { t: 41500, v: 216 },
  { t: 45000, v: 216 },
];

const CAMERA_ZOOM: Keyframe[] = [
  { t: 0, v: 1.04 },
  { t: 6500, v: 1.12 },
  { t: 12500, v: 1.24 },
  { t: 14500, v: 1.62 },
  { t: 19500, v: 1.62 },
  { t: 21500, v: 1.56 },
  { t: 25500, v: 1.56 },
  { t: 27000, v: 1.68 },
  { t: 32000, v: 1.68 },
  { t: 34000, v: 1.14 },
  { t: 39500, v: 1.14 },
  { t: 41800, v: 1.0 },
  { t: 45000, v: 1.0 },
];

export function evaluateTimeline(
  rawT: number,
  handoverOverride?: { option: HandoverChoiceId; progress: number } | null
): EvaluatedFilmState {
  const t = Math.max(0, Math.min(FILM_DURATION_MS, rawT));

  let sceneIndex = TIMELINE_SCENES.length - 1;
  for (let i = 0; i < TIMELINE_SCENES.length; i++) {
    if (t < TIMELINE_SCENES[i].endMs) {
      sceneIndex = i;
      break;
    }
  }
  const scene = TIMELINE_SCENES[sceneIndex];

  // Smooth caption fade in/out inside each scene's time range (visible immediately at t=0 for Scene 1)
  const fadeIn = scene.id === 1 ? 1 : clamp01((t - scene.startMs) / 450);
  const fadeOut = scene.id === 7 ? 1 : clamp01((scene.endMs - t) / 450);
  const captionOpacity = Math.min(fadeIn, fadeOut);

  // --- Student 1 (Owner) tracks ---
  const s1X = sampleTrack(
    [
      { t: 0, v: 95 },
      { t: 3000, v: 335 },
      { t: 6200, v: 585 },
      { t: 6500, v: 640 },
      { t: 19500, v: 640 },
      { t: 19600, v: 105 },
      { t: 32000, v: 105 },
      { t: 33600, v: 365 },
      { t: 39500, v: 355 },
      { t: 45000, v: 355 },
    ],
    t
  );

  const s1Y = sampleTrack(
    [
      { t: 0, v: 268 },
      { t: 20500, v: 268 },
      { t: 21200, v: 274 },
      { t: 32000, v: 274 },
      { t: 33000, v: 268 },
      { t: 45000, v: 268 },
    ],
    t
  );

  const s1Opacity = sampleTrack(
    [
      { t: 0, v: 1 },
      { t: 5700, v: 1 },
      { t: 6400, v: 0 },
      { t: 19500, v: 0 },
      { t: 20100, v: 1 },
      { t: 45000, v: 1 },
    ],
    t
  );

  let s1Pose: ActorPose = "idle";
  const s1Flip = false;
  if (t < 6400) {
    s1Pose = "walking";
  } else if (t >= 19500 && t < 20800) {
    s1Pose = "worried";
  } else if (t >= 20800 && t < 23300) {
    s1Pose = "sitting";
  } else if (t >= 23300 && t < 25500) {
    s1Pose = "excited";
  } else if (t >= 25500 && t < 31800) {
    s1Pose = "typing";
  } else if (t >= 32000 && t < 33600) {
    s1Pose = "walking";
  } else if (t >= 33600 && t < 41000) {
    s1Pose = "idle";
  } else if (t >= 41000 && t < 42500) {
    s1Pose = "thankyou";
  } else if (t >= 42500 && t < 44200) {
    s1Pose = "celebrating";
  } else if (t >= 44200) {
    s1Pose = "idle";
  }

  // --- Student 2 (Finder) tracks ---
  const s2X = sampleTrack(
    [
      { t: 0, v: 640 },
      { t: 6500, v: 585 },
      { t: 8800, v: 408 },
      { t: 12500, v: 368 },
      { t: 19500, v: 368 },
      { t: 32000, v: 368 },
      { t: 33600, v: 455 },
      { t: 34600, v: 455 },
      { t: 35600, v: 555 },
      { t: 37200, v: 555 },
      { t: 39500, v: 455 },
      { t: 45000, v: 455 },
    ],
    t
  );

  const s2Y = sampleTrack(
    [
      { t: 0, v: 268 },
      { t: 12500, v: 268 },
      { t: 13200, v: 274 },
      { t: 19500, v: 274 },
      { t: 32000, v: 274 },
      { t: 32600, v: 268 },
      { t: 45000, v: 268 },
    ],
    t
  );

  const s2Opacity = sampleTrack(
    [
      { t: 0, v: 0 },
      { t: 6400, v: 0 },
      { t: 6900, v: 1 },
      { t: 19600, v: 1 },
      { t: 20400, v: 0.35 },
      { t: 31800, v: 0.35 },
      { t: 32600, v: 1 },
      { t: 45000, v: 1 },
    ],
    t
  );

  let s2Pose: ActorPose = "idle";
  let s2Flip = true;
  if (t >= 6500 && t < 8800) {
    s2Pose = "walking";
    s2Flip = true;
  } else if (t >= 8800 && t < 10100) {
    s2Pose = "idle";
    s2Flip = true;
  } else if (t >= 10100 && t < 11500) {
    s2Pose = "bending";
    s2Flip = true;
  } else if (t >= 11500 && t < 12500) {
    s2Pose = "idle";
    s2Flip = true;
  } else if (t >= 12500 && t < 13400) {
    s2Pose = "sitting";
    s2Flip = false;
  } else if (t >= 13400 && t < 19500) {
    s2Pose = "typing";
    s2Flip = false;
  } else if (t >= 32000 && t < 33600) {
    s2Pose = "walking";
    s2Flip = false;
  } else if (t >= 34600 && t < 35600) {
    s2Pose = "walking";
    s2Flip = false;
  } else if (t >= 35600 && t < 39500) {
    s2Pose = "idle";
    s2Flip = true;
  } else if (t >= 39500 && t < 42500) {
    s2Pose = "idle";
    s2Flip = true;
  } else if (t >= 42500 && t < 44200) {
    s2Pose = "celebrating";
    s2Flip = true;
  } else {
    s2Pose = "idle";
    s2Flip = true;
  }

  // --- Single Headphones Object Track ---
  let hpX = sampleTrack(
    [
      { t: 0, v: 95 },
      { t: 2600, v: 315 },
      { t: 3300, v: 342 },
      { t: 10900, v: 342 },
      { t: 12000, v: 378 },
      { t: 13200, v: 392 },
      { t: 19500, v: 392 },
      { t: 32000, v: 392 },
      { t: 33800, v: 422 },
      { t: 35600, v: 632 },
      { t: 37200, v: 515 },
      { t: 39500, v: 420 },
      { t: 41200, v: 355 },
      { t: 45000, v: 355 },
    ],
    t
  );

  let hpY = sampleTrack(
    [
      { t: 0, v: 256 },
      { t: 2550, v: 256 },
      { t: 3300, v: 310 },
      { t: 10900, v: 310 },
      { t: 12000, v: 262 },
      { t: 13200, v: 292 },
      { t: 19500, v: 292 },
      { t: 32000, v: 292 },
      { t: 33800, v: 266 },
      { t: 35600, v: 228 },
      { t: 37200, v: 266 },
      { t: 39500, v: 266 },
      { t: 41200, v: 256 },
      { t: 45000, v: 256 },
    ],
    t
  );

  const hpRot = sampleTrack(
    [
      { t: 0, v: 0 },
      { t: 2550, v: 0 },
      { t: 3300, v: -22 },
      { t: 10900, v: -22 },
      { t: 12000, v: 8 },
      { t: 13200, v: 0 },
      { t: 41200, v: 0 },
      { t: 45000, v: 0 },
    ],
    t
  );

  const hpOpacity = sampleTrack(
    [
      { t: 0, v: 1 },
      { t: 19200, v: 1 },
      { t: 20000, v: 0 },
      { t: 31800, v: 0 },
      { t: 32400, v: 1 },
      { t: 45000, v: 1 },
    ],
    t
  );

  // Scene 3 laptop mock
  const laptopOpacity = sampleTrack(
    [
      { t: 12400, v: 0 },
      { t: 13200, v: 1 },
      { t: 19000, v: 1 },
      { t: 19800, v: 0 },
    ],
    t
  );
  const laptopTapProgress = clamp01((t - 13500) / 1400);
  const laptopPhotoProgress = clamp01((t - 15000) / 1800);
  const laptopSubmitted = t >= 17400;

  // Scene 4 owner device mock
  const ownerDeviceOpacity = sampleTrack(
    [
      { t: 20200, v: 0 },
      { t: 20900, v: 1 },
      { t: 25200, v: 1 },
      { t: 25800, v: 0 },
    ],
    t
  );
  const listingScrollOffset = sampleTrack(
    [
      { t: 20900, v: 0 },
      { t: 23200, v: -36 },
      { t: 25500, v: -36 },
    ],
    t
  );
  const matchHighlighted = t >= 23300;

  // Scene 5 verification mock
  const verifyCardOpacity = sampleTrack(
    [
      { t: 25400, v: 0 },
      { t: 26000, v: 1 },
      { t: 31500, v: 1 },
      { t: 32200, v: 0 },
    ],
    t
  );
  const verifyTypingRatio = clamp01((t - 27100) / 2600);
  const verifyTypedLength = Math.floor(verifyTypingRatio * VERIFY_DEMO_ANSWER.length);
  const verifySuccess = t >= 30000;

  // Scene 6 handover demos (auto-play OR clicked chip override)
  const showHandoverChips = t >= 32000;
  let activeHandoverDemo: HandoverChoiceId = "direct";
  if (t >= 34600 && t < 37100) activeHandoverDemo = "security-desk";
  else if (t >= 37100) activeHandoverDemo = "representative";

  let securityDeskGlow = activeHandoverDemo === "security-desk" && t >= 34600 && t < 37100;
  let repBadgeOpacity = activeHandoverDemo === "representative" && t >= 37100 && t < 39500 ? 1 : 0;

  // Apply clickable mini-animation override if a handover chip was clicked!
  if (handoverOverride) {
    activeHandoverDemo = handoverOverride.option;
    const p = clamp01(handoverOverride.progress);
    if (handoverOverride.option === "direct") {
      hpX = 455 - p * 95;
      hpY = 266 - Math.sin(p * Math.PI) * 18;
      securityDeskGlow = false;
      repBadgeOpacity = 0;
    } else if (handoverOverride.option === "security-desk") {
      hpX = 455 + p * 178;
      hpY = 266 - Math.sin(p * Math.PI) * 32 - p * 38;
      securityDeskGlow = true;
      repBadgeOpacity = 0;
    } else {
      hpX = 455 - p * 45;
      hpY = 266 - Math.sin(p * Math.PI) * 16;
      securityDeskGlow = false;
      repBadgeOpacity = 1;
    }
  }

  // Scene 7 finale badge & sparkles
  const successBadgeOpacity = sampleTrack(
    [
      { t: 42400, v: 0 },
      { t: 43200, v: 1 },
      { t: 45000, v: 1 },
    ],
    t
  );
  const sparklesOpacity = sampleTrack(
    [
      { t: 42000, v: 0 },
      { t: 42800, v: 1 },
      { t: 45000, v: 1 },
    ],
    t
  );

  return {
    t,
    scene,
    sceneIndex,
    captionOpacity,
    camera: {
      cx: sampleTrack(CAMERA_CX, t),
      cy: sampleTrack(CAMERA_CY, t),
      zoom: sampleTrack(CAMERA_ZOOM, t),
    },
    student1: {
      x: s1X,
      y: s1Y,
      scale: 0.92,
      flipX: s1Flip,
      opacity: s1Opacity,
      pose: s1Pose,
      headTurn: 0,
      withBackpack: true,
      noticeBubble: false,
    },
    student2: {
      x: s2X,
      y: s2Y,
      scale: 0.92,
      flipX: s2Flip,
      opacity: s2Opacity,
      pose: s2Pose,
      headTurn: t >= 8800 && t < 10100 ? -1 : 0,
      withBackpack: false,
      noticeBubble: t >= 8800 && t < 10200,
    },
    headphones: {
      x: hpX,
      y: hpY,
      scale: 0.56,
      rotation: hpRot,
      opacity: hpOpacity,
    },
    laptopOpacity,
    laptopTapProgress,
    laptopPhotoProgress,
    laptopSubmitted,
    ownerDeviceOpacity,
    listingScrollOffset,
    matchHighlighted,
    verifyCardOpacity,
    verifyTypedLength,
    verifySuccess,
    showHandoverChips,
    activeHandoverDemo,
    securityDeskGlow,
    repBadgeOpacity,
    successBadgeOpacity,
    sparklesOpacity,
  };
}
