export interface CrayonCueWord { text: string; accent?: boolean; }
export interface CrayonCue { startFrame: number; endFrame: number; speaker: 'narrator' | 'director'; words: ReadonlyArray<CrayonCueWord>; }

export const CRAYON_BEATS = {
  "totalFrames": 1043,
  "durationSeconds": 34.767,
  "b1Start": 0,
  "b2Start": 95,
  "b3Start": 271,
  "b4Start": 392,
  "b5Start": 492,
  "b6Start": 673,
  "b6Price": 730,
  "b7Start": 827,
  "b7Slam": 928,
  "b8Start": 960
} as const;

export const CRAYON_CUES: ReadonlyArray<CrayonCue> = [
  {
    "startFrame": 0,
    "endFrame": 13,
    "speaker": "narrator",
    "words": [
      {
        "text": "He",
        "accent": false
      },
      {
        "text": "broke",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 13,
    "endFrame": 21,
    "speaker": "narrator",
    "words": [
      {
        "text": "into",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 21,
    "endFrame": 37,
    "speaker": "narrator",
    "words": [
      {
        "text": "billion-dollar",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 37,
    "endFrame": 57,
    "speaker": "narrator",
    "words": [
      {
        "text": "museum",
        "accent": false
      },
      {
        "text": "just",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 57,
    "endFrame": 66,
    "speaker": "narrator",
    "words": [
      {
        "text": "to",
        "accent": false
      },
      {
        "text": "hang",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 66,
    "endFrame": 80,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "crayon",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 80,
    "endFrame": 95,
    "speaker": "narrator",
    "words": [
      {
        "text": "doodle.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 95,
    "endFrame": 107,
    "speaker": "narrator",
    "words": [
      {
        "text": "Dodging",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 107,
    "endFrame": 122,
    "speaker": "narrator",
    "words": [
      {
        "text": "razor-thin",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 122,
    "endFrame": 135,
    "speaker": "narrator",
    "words": [
      {
        "text": "lasers",
        "accent": true
      },
      {
        "text": "at",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 135,
    "endFrame": 159,
    "speaker": "narrator",
    "words": [
      {
        "text": "midnight,",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 159,
    "endFrame": 169,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "broke",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 169,
    "endFrame": 182,
    "speaker": "narrator",
    "words": [
      {
        "text": "prankster",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 182,
    "endFrame": 191,
    "speaker": "narrator",
    "words": [
      {
        "text": "swapped",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 191,
    "endFrame": 205,
    "speaker": "narrator",
    "words": [
      {
        "text": "priceless",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 205,
    "endFrame": 224,
    "speaker": "narrator",
    "words": [
      {
        "text": "masterpiece",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 224,
    "endFrame": 230,
    "speaker": "narrator",
    "words": [
      {
        "text": "for",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 230,
    "endFrame": 240,
    "speaker": "narrator",
    "words": [
      {
        "text": "crooked",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 240,
    "endFrame": 254,
    "speaker": "narrator",
    "words": [
      {
        "text": "stick-figure",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 254,
    "endFrame": 271,
    "speaker": "narrator",
    "words": [
      {
        "text": "cat.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 271,
    "endFrame": 281,
    "speaker": "narrator",
    "words": [
      {
        "text": "The",
        "accent": false
      },
      {
        "text": "next",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 281,
    "endFrame": 298,
    "speaker": "narrator",
    "words": [
      {
        "text": "morning,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 298,
    "endFrame": 312,
    "speaker": "narrator",
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "museum",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 312,
    "endFrame": 327,
    "speaker": "narrator",
    "words": [
      {
        "text": "director",
        "accent": true
      },
      {
        "text": "saw",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 327,
    "endFrame": 347,
    "speaker": "narrator",
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "frame",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 347,
    "endFrame": 364,
    "speaker": "narrator",
    "words": [
      {
        "text": "and",
        "accent": false
      },
      {
        "text": "completely",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 364,
    "endFrame": 392,
    "speaker": "narrator",
    "words": [
      {
        "text": "lost",
        "accent": false
      },
      {
        "text": "his",
        "accent": false
      },
      {
        "text": "mind.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 392,
    "endFrame": 435,
    "speaker": "director",
    "words": [
      {
        "text": "A",
        "accent": true
      },
      {
        "text": "crayon",
        "accent": true
      },
      {
        "text": "cat?!",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 435,
    "endFrame": 447,
    "speaker": "director",
    "words": [
      {
        "text": "Shut",
        "accent": true
      },
      {
        "text": "the",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 447,
    "endFrame": 459,
    "speaker": "director",
    "words": [
      {
        "text": "doors",
        "accent": true
      },
      {
        "text": "and",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 459,
    "endFrame": 472,
    "speaker": "director",
    "words": [
      {
        "text": "arrest",
        "accent": true
      },
      {
        "text": "that",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 472,
    "endFrame": 492,
    "speaker": "director",
    "words": [
      {
        "text": "lunatic!",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 492,
    "endFrame": 512,
    "speaker": "narrator",
    "words": [
      {
        "text": "Before",
        "accent": false
      },
      {
        "text": "guards",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 512,
    "endFrame": 534,
    "speaker": "narrator",
    "words": [
      {
        "text": "could",
        "accent": false
      },
      {
        "text": "touch",
        "accent": false
      },
      {
        "text": "it,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 534,
    "endFrame": 547,
    "speaker": "narrator",
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "world's",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 547,
    "endFrame": 566,
    "speaker": "narrator",
    "words": [
      {
        "text": "toughest",
        "accent": false
      },
      {
        "text": "art",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 566,
    "endFrame": 586,
    "speaker": "narrator",
    "words": [
      {
        "text": "critic",
        "accent": true
      },
      {
        "text": "spotted",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 586,
    "endFrame": 607,
    "speaker": "narrator",
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "doodle.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 607,
    "endFrame": 620,
    "speaker": "narrator",
    "words": [
      {
        "text": "She",
        "accent": false
      },
      {
        "text": "called",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 620,
    "endFrame": 637,
    "speaker": "narrator",
    "words": [
      {
        "text": "it",
        "accent": false
      },
      {
        "text": "raw,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 637,
    "endFrame": 648,
    "speaker": "narrator",
    "words": [
      {
        "text": "fearless",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 648,
    "endFrame": 673,
    "speaker": "narrator",
    "words": [
      {
        "text": "brilliance.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 673,
    "endFrame": 697,
    "speaker": "narrator",
    "words": [
      {
        "text": "Overnight,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 697,
    "endFrame": 711,
    "speaker": "narrator",
    "words": [
      {
        "text": "headlines",
        "accent": true
      },
      {
        "text": "went",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 711,
    "endFrame": 730,
    "speaker": "narrator",
    "words": [
      {
        "text": "wild.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 730,
    "endFrame": 747,
    "speaker": "narrator",
    "words": [
      {
        "text": "Billionaires",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 747,
    "endFrame": 759,
    "speaker": "narrator",
    "words": [
      {
        "text": "flooded",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 759,
    "endFrame": 777,
    "speaker": "narrator",
    "words": [
      {
        "text": "gallery,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 777,
    "endFrame": 787,
    "speaker": "narrator",
    "words": [
      {
        "text": "begging",
        "accent": false
      },
      {
        "text": "to",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 787,
    "endFrame": 794,
    "speaker": "narrator",
    "words": [
      {
        "text": "own",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 794,
    "endFrame": 810,
    "speaker": "narrator",
    "words": [
      {
        "text": "mysterious",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 810,
    "endFrame": 827,
    "speaker": "narrator",
    "words": [
      {
        "text": "cat.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 827,
    "endFrame": 835,
    "speaker": "narrator",
    "words": [
      {
        "text": "At",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 835,
    "endFrame": 856,
    "speaker": "narrator",
    "words": [
      {
        "text": "live",
        "accent": false
      },
      {
        "text": "auction,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 856,
    "endFrame": 866,
    "speaker": "narrator",
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "bidding",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 866,
    "endFrame": 890,
    "speaker": "narrator",
    "words": [
      {
        "text": "exploded",
        "accent": false
      },
      {
        "text": "past",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 890,
    "endFrame": 907,
    "speaker": "narrator",
    "words": [
      {
        "text": "fifty",
        "accent": true
      },
      {
        "text": "million",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 907,
    "endFrame": 922,
    "speaker": "narrator",
    "words": [
      {
        "text": "dollars",
        "accent": false
      },
      {
        "text": "with",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 922,
    "endFrame": 939,
    "speaker": "narrator",
    "words": [
      {
        "text": "one",
        "accent": false
      },
      {
        "text": "slam",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 939,
    "endFrame": 960,
    "speaker": "narrator",
    "words": [
      {
        "text": "of",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "gavel.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 960,
    "endFrame": 978,
    "speaker": "narrator",
    "words": [
      {
        "text": "The",
        "accent": false
      },
      {
        "text": "prankster",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 978,
    "endFrame": 993,
    "speaker": "narrator",
    "words": [
      {
        "text": "retired",
        "accent": false
      },
      {
        "text": "in",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 993,
    "endFrame": 1012,
    "speaker": "narrator",
    "words": [
      {
        "text": "luxury,",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 1012,
    "endFrame": 1018,
    "speaker": "narrator",
    "words": [
      {
        "text": "and",
        "accent": false
      },
      {
        "text": "it",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 1018,
    "endFrame": 1031,
    "speaker": "narrator",
    "words": [
      {
        "text": "all",
        "accent": false
      },
      {
        "text": "started",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 1031,
    "endFrame": 1043,
    "speaker": "narrator",
    "words": [
      {
        "text": "when...",
        "accent": false
      }
    ]
  }
];
