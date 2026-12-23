export type CharacterHeadgear =
  | "none"
  | "engineer_cap"
  | "hard_hat"
  | "top_hat"
  | "captain_hat"
  | "lab_hair"
  | "pilot_helmet"
  | "chef_hat"
  | "classic_hood"
  | "bowler_hat"
  | "burglar_beanie"
  | "art_beret";

export type CharacterOutfit =
  | "work_shirt"
  | "suit_tie"
  | "vest_boss"
  | "lab_coat"
  | "uniform"
  | "tunic"
  | "hoodie"
  | "trench_coat"
  | "striped_hoodie";

export type CharacterFacialHair = "none" | "mustache" | "beard" | "goatee";

export type CharacterEyewear = "none" | "glasses" | "monocle" | "goggles" | "domino_mask";

export type CharacterHandProp =
  | "none"
  | "wrench"
  | "clipboard"
  | "teacup"
  | "blueprint"
  | "telescope"
  | "megaphone"
  | "grinder"
  | "cane"
  | "trowel"
  | "newspaper"
  | "crayon_cat"
  | "money_bag"
  | "painting_scroll"
  | "magnifying_glass"
  | "auction_paddle"
  | "gavel";

export type CharacterPose =
  | "neutral"
  | "working_tool"
  | "pointing_angry"
  | "laughing_lean"
  | "sipping_tea"
  | "panicking_run"
  | "sitting_dangling"
  | "inspecting_blueprint"
  | "shocked_lean"
  | "happy_wave";

export type CharacterExpression =
  | "auto"
  | "neutral"
  | "side_eye"
  | "surprised"
  | "angry"
  | "laughing"
  | "bliss"
  | "purple_rage";

export interface CharacterAppearance {
  headgear: CharacterHeadgear;
  outfit: CharacterOutfit;
  facialHair?: CharacterFacialHair;
  eyewear?: CharacterEyewear;
  skinTone?: string;
  primaryColor: string;
  accentColor: string;
  hairColor?: string;
  hatColor?: string;
  handProp?: CharacterHandProp;
}

export interface Character25DProps {
  position: [number, number, number];
  appearance: CharacterAppearance;
  pose?: CharacterPose;
  expression?: CharacterExpression;
  scale?: number;
  rotationY?: number;
  flipX?: boolean;
  /** Optional custom Canvas 2D surface drawn when handProp === "newspaper" */
  customPaperCanvas?: HTMLCanvasElement;
  /** Optional custom prop label (e.g. auction paddle number) */
  paddleNumber?: string;
}
