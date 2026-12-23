export interface JetCueWord {
  text: string;
  accent?: boolean;
}

export interface JetCue {
  startFrame: number;
  endFrame: number;
  speaker: 'narrator' | 'boss';
  words: ReadonlyArray<JetCueWord>;
}

export const JET_BEATS = {
  "totalFrames": 1064,
  "durationSeconds": 35.467,
  "airlineRace": 75,
  "bossStorm": 168,
  "purple": 233,
  "bossShout": 250,
  "flyingHotel": 309,
  "squareReveal": 392,
  "vipCabin": 465,
  "newspaper": 565,
  "monthSix": 630,
  "altitudeSwell": 717,
  "stressCrack": 785,
  "crackBurst": 888,
  "roundPayoff": 919
} as const;

export const JET_CUES: ReadonlyArray<JetCue> = [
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
        "text": "ruined",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 13,
    "endFrame": 27,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "luxury",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 27,
    "endFrame": 39,
    "speaker": "narrator",
    "words": [
      {
        "text": "jet",
        "accent": false
      },
      {
        "text": "by",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 39,
    "endFrame": 53,
    "speaker": "narrator",
    "words": [
      {
        "text": "rounding",
        "accent": true
      },
      {
        "text": "its",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 53,
    "endFrame": 82,
    "speaker": "narrator",
    "words": [
      {
        "text": "windows",
        "accent": true
      },
      {
        "text": "Two",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 82,
    "endFrame": 92,
    "speaker": "narrator",
    "words": [
      {
        "text": "rival",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 92,
    "endFrame": 106,
    "speaker": "narrator",
    "words": [
      {
        "text": "airlines",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 106,
    "endFrame": 117,
    "speaker": "narrator",
    "words": [
      {
        "text": "raced",
        "accent": false
      },
      {
        "text": "to",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 117,
    "endFrame": 129,
    "speaker": "narrator",
    "words": [
      {
        "text": "launch",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 129,
    "endFrame": 139,
    "speaker": "narrator",
    "words": [
      {
        "text": "first",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 139,
    "endFrame": 153,
    "speaker": "narrator",
    "words": [
      {
        "text": "passenger",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 153,
    "endFrame": 173,
    "speaker": "narrator",
    "words": [
      {
        "text": "jet",
        "accent": false
      },
      {
        "text": "The",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 173,
    "endFrame": 192,
    "speaker": "narrator",
    "words": [
      {
        "text": "mustachioed",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 192,
    "endFrame": 212,
    "speaker": "narrator",
    "words": [
      {
        "text": "boss",
        "accent": false
      },
      {
        "text": "stormed",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 212,
    "endFrame": 224,
    "speaker": "narrator",
    "words": [
      {
        "text": "in",
        "accent": false
      },
      {
        "text": "and",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 224,
    "endFrame": 233,
    "speaker": "narrator",
    "words": [
      {
        "text": "turned",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 233,
    "endFrame": 250,
    "speaker": "narrator",
    "words": [
      {
        "text": "purple",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 250,
    "endFrame": 255,
    "speaker": "boss",
    "words": [
      {
        "text": "You're",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 255,
    "endFrame": 267,
    "speaker": "boss",
    "words": [
      {
        "text": "making",
        "accent": true
      },
      {
        "text": "my",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 267,
    "endFrame": 280,
    "speaker": "boss",
    "words": [
      {
        "text": "jet",
        "accent": true
      },
      {
        "text": "look",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 280,
    "endFrame": 286,
    "speaker": "boss",
    "words": [
      {
        "text": "like",
        "accent": true
      },
      {
        "text": "a",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 286,
    "endFrame": 309,
    "speaker": "boss",
    "words": [
      {
        "text": "submarine",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 309,
    "endFrame": 320,
    "speaker": "narrator",
    "words": [
      {
        "text": "He",
        "accent": false
      },
      {
        "text": "wanted",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 320,
    "endFrame": 339,
    "speaker": "narrator",
    "words": [
      {
        "text": "giant",
        "accent": true
      },
      {
        "text": "square",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 339,
    "endFrame": 361,
    "speaker": "narrator",
    "words": [
      {
        "text": "windows",
        "accent": true
      },
      {
        "text": "like",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 361,
    "endFrame": 373,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "flying",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 373,
    "endFrame": 399,
    "speaker": "narrator",
    "words": [
      {
        "text": "hotel",
        "accent": true
      },
      {
        "text": "So",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 399,
    "endFrame": 413,
    "speaker": "narrator",
    "words": [
      {
        "text": "his",
        "accent": false
      },
      {
        "text": "rival",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 413,
    "endFrame": 424,
    "speaker": "narrator",
    "words": [
      {
        "text": "unveiled",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 424,
    "endFrame": 445,
    "speaker": "narrator",
    "words": [
      {
        "text": "wide",
        "accent": false
      },
      {
        "text": "glass",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 445,
    "endFrame": 474,
    "speaker": "narrator",
    "words": [
      {
        "text": "squares",
        "accent": false
      },
      {
        "text": "Rich",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 474,
    "endFrame": 491,
    "speaker": "narrator",
    "words": [
      {
        "text": "passengers",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 491,
    "endFrame": 511,
    "speaker": "narrator",
    "words": [
      {
        "text": "sipped",
        "accent": false
      },
      {
        "text": "tea",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 511,
    "endFrame": 529,
    "speaker": "narrator",
    "words": [
      {
        "text": "and",
        "accent": false
      },
      {
        "text": "laughed",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 529,
    "endFrame": 534,
    "speaker": "narrator",
    "words": [
      {
        "text": "at",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 534,
    "endFrame": 565,
    "speaker": "narrator",
    "words": [
      {
        "text": "tiny",
        "accent": false
      },
      {
        "text": "ovals",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 565,
    "endFrame": 574,
    "speaker": "narrator",
    "words": [
      {
        "text": "Even",
        "accent": false
      },
      {
        "text": "The",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 574,
    "endFrame": 597,
    "speaker": "narrator",
    "words": [
      {
        "text": "Skyward",
        "accent": true
      },
      {
        "text": "Post",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 597,
    "endFrame": 608,
    "speaker": "narrator",
    "words": [
      {
        "text": "mocked",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 608,
    "endFrame": 630,
    "speaker": "narrator",
    "words": [
      {
        "text": "engineer",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 630,
    "endFrame": 645,
    "speaker": "narrator",
    "words": [
      {
        "text": "Then",
        "accent": false
      },
      {
        "text": "came",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 645,
    "endFrame": 669,
    "speaker": "narrator",
    "words": [
      {
        "text": "Month",
        "accent": true
      },
      {
        "text": "Six",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 669,
    "endFrame": 671,
    "speaker": "narrator",
    "words": [
      {
        "text": "at",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 671,
    "endFrame": 690,
    "speaker": "narrator",
    "words": [
      {
        "text": "thirty-five",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 690,
    "endFrame": 701,
    "speaker": "narrator",
    "words": [
      {
        "text": "thousand",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 701,
    "endFrame": 727,
    "speaker": "narrator",
    "words": [
      {
        "text": "feet",
        "accent": false
      },
      {
        "text": "Cabin",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 727,
    "endFrame": 739,
    "speaker": "narrator",
    "words": [
      {
        "text": "air",
        "accent": false
      },
      {
        "text": "swelled",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 739,
    "endFrame": 755,
    "speaker": "narrator",
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "aluminum",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 755,
    "endFrame": 767,
    "speaker": "narrator",
    "words": [
      {
        "text": "hull",
        "accent": false
      },
      {
        "text": "like",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 767,
    "endFrame": 785,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "balloon",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 785,
    "endFrame": 796,
    "speaker": "narrator",
    "words": [
      {
        "text": "Sharp",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 796,
    "endFrame": 812,
    "speaker": "narrator",
    "words": [
      {
        "text": "ninety-degree",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 812,
    "endFrame": 822,
    "speaker": "narrator",
    "words": [
      {
        "text": "corners",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 822,
    "endFrame": 845,
    "speaker": "narrator",
    "words": [
      {
        "text": "concentrated",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 845,
    "endFrame": 857,
    "speaker": "narrator",
    "words": [
      {
        "text": "every",
        "accent": false
      },
      {
        "text": "ounce",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 857,
    "endFrame": 880,
    "speaker": "narrator",
    "words": [
      {
        "text": "of",
        "accent": false
      },
      {
        "text": "stress",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 880,
    "endFrame": 896,
    "speaker": "narrator",
    "words": [
      {
        "text": "until",
        "accent": false
      },
      {
        "text": "cracks",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 896,
    "endFrame": 919,
    "speaker": "narrator",
    "words": [
      {
        "text": "shot",
        "accent": false
      },
      {
        "text": "out",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 919,
    "endFrame": 928,
    "speaker": "narrator",
    "words": [
      {
        "text": "Round",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 928,
    "endFrame": 940,
    "speaker": "narrator",
    "words": [
      {
        "text": "windows",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 940,
    "endFrame": 951,
    "speaker": "narrator",
    "words": [
      {
        "text": "spread",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 951,
    "endFrame": 961,
    "speaker": "narrator",
    "words": [
      {
        "text": "pressure",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 961,
    "endFrame": 984,
    "speaker": "narrator",
    "words": [
      {
        "text": "smoothly",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 984,
    "endFrame": 997,
    "speaker": "narrator",
    "words": [
      {
        "text": "That's",
        "accent": false
      },
      {
        "text": "why",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 997,
    "endFrame": 1010,
    "speaker": "narrator",
    "words": [
      {
        "text": "every",
        "accent": false
      },
      {
        "text": "jet",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 1010,
    "endFrame": 1031,
    "speaker": "narrator",
    "words": [
      {
        "text": "today",
        "accent": false
      },
      {
        "text": "flies",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 1031,
    "endFrame": 1064,
    "speaker": "narrator",
    "words": [
      {
        "text": "round",
        "accent": true
      }
    ]
  }
];
