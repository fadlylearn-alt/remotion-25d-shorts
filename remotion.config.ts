import { Config } from "@remotion/cli/config";

// H.264 + yuv420p for universal playback on mobile, TikTok, and YouTube Shorts.
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");

// Use JPEG intermediate frames to keep runner temp disk usage low.
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// Software WebGL backend for headless CPU-only Linux runners (GitHub Actions).
Config.setChromiumOpenGlRenderer("swangle");

// Increase per-frame render timeout (ms) so CPU WebGL frames do not time out in CI.
Config.setDelayRenderTimeoutInMilliseconds(120000);
