export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 150, // 5 seconds
  characterStepFps: 12, // Stepped 2D cartoon animation cadence
} as const;

export const TIMELINE = {
  dollyEndFrame: 75, // 0.0s - 2.5s: smooth dolly-in (neutral)
  surprisedStartFrame: 75, // 2.5s: surprised
  angryStartFrame: 90, // 3.0s: angry + flush + shake
  zoomEndFrame: 105, // 3.5s: fast zoom-in ends, orbit/tilt begins
  endFrame: VIDEO_CONFIG.durationInFrames, // 5.0s
} as const;

export const THEME = {
  colors: {
    // Warm desert sky & atmosphere
    skyTop: "#499be0",
    skyMid: "#94c9ec",
    skyHorizon: "#f7d4a1",
    fog: "#efbe8b",
    sun: "#fff6cf",

    // Desert terrain & props
    groundTerracotta: "#c96e42",
    groundPatch: "#b85c34",
    mesaMain: "#a84a2a",
    mesaDark: "#82361f",
    mesaTop: "#d98251",
    rock: "#945a3d",
    cactus: "#478546",
    cactusDark: "#326131",

    // Railroad
    ballast: "#8a7564",
    woodSleeper: "#5b3b28",
    woodSleeperAlt: "#4e3121",
    steelRail: "#c1cbd4",
    steelSide: "#7b8590",

    // Character 2.5D defaults
    ink: "#121010",
    skinNeutral: "#ffe8d1",
    skinSurprised: "#fff0de",
    skinAngryRed: "#d83f5b",
    skinAngryPurple: "#9b3b8c",
    defaultShirt: "#2c6fe0",
    eyeWhite: "#ffffff",

    // Subtitles (9:16 safe zone)
    subtitleText: "#ffffff",
    subtitleAccent: "#ffe14a",
    subtitleStroke: "#0c0c0c",
  },
  typography: {
    subtitleFontFamily:
      "'Arial Black', 'Impact', 'Montserrat', 'Helvetica Neue', Arial, sans-serif",
    subtitleFontSize: 82,
    subtitleStrokeWidth: 14,
  },
  safeZone: {
    // Keeps captions clear of TikTok / YouTube Shorts bottom UI and side icons
    bottomPx: 340,
    horizontalPaddingPx: 92,
  },
  animation: {
    shadowMapSize: 1024, // Efficient for CPU-only headless swangle rendering
    cameraFovBase: 42,
    cameraFovPunch: 35,
  },
} as const;
