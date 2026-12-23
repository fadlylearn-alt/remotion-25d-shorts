export interface AudioCueWord {
  text: string;
  accent?: boolean;
}

export interface AudioSubtitleCue {
  startFrame: number;
  endFrame: number;
  speaker?: "narrator" | "dialogue";
  words: ReadonlyArray<AudioCueWord>;
}

export interface BeatTimingEntry {
  id: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  overrideUsed?: boolean;
}

const HARD_SPLIT_PUNCT = [".", "!", "?", ",", ";"] as const;

/**
 * Computes sequential frame ranges directly from per-beat audio durations (seconds),
 * preventing dead time and cut-off sentences.
 */
export function buildSequentialBeats(
  entries: ReadonlyArray<{ id: string; durationSec: number; gapAfterSec?: number; overrideUsed?: boolean }>,
  fps = 30,
  seamlessLoop = false,
): { beats: BeatTimingEntry[]; totalFrames: number } {
  const beats: BeatTimingEntry[] = [];
  let cursorSec = 0;

  entries.forEach((entry, idx) => {
    const isLast = idx === entries.length - 1;
    const gap = isLast && seamlessLoop ? 0 : (entry.gapAfterSec ?? 0);
    const startFrame = Math.round(cursorSec * fps);
    const endFrame = Math.max(startFrame + 1, Math.round((cursorSec + entry.durationSec + gap) * fps));
    beats.push({
      id: entry.id,
      startFrame,
      endFrame,
      durationFrames: endFrame - startFrame,
      overrideUsed: entry.overrideUsed,
    });
    cursorSec += entry.durationSec + gap;
  });

  const totalFrames = beats.length > 0 ? beats[beats.length - 1].endFrame : 0;
  return { beats, totalFrames };
}

/**
 * Runtime/test assertion guaranteeing ZERO subtitle cues merge words across punctuation.
 */
export function assertStrictSentenceCues(cues: ReadonlyArray<AudioSubtitleCue>): void {
  for (const cue of cues) {
    for (let i = 0; i < cue.words.length - 1; i++) {
      const text = cue.words[i].text;
      if (HARD_SPLIT_PUNCT.some((p) => text.endsWith(p))) {
        throw new Error(`Cross-sentence subtitle cue violation: ${JSON.stringify(cue.words)}`);
      }
    }
  }
}

/** Canonical path convention for optional manual dialogue override files */
export function getAudioOverridePath(episodeId: string, lineId: string, ext: "mp3" | "wav" = "mp3"): string {
  return `public/assets/audio/overrides/${episodeId}-${lineId}.${ext}`;
}
