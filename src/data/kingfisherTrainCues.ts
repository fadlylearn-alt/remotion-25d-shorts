export interface KingfisherCueWord {
  text: string;
  accent?: boolean;
}

export interface KingfisherCue {
  startFrame: number;
  endFrame: number;
  speaker: 'narrator' | 'boss';
  words: ReadonlyArray<KingfisherCueWord>;
}

export const KF_BEATS = {
  "totalFrames": 1043,
  "durationSeconds": 34.767,
  "raceStart": 65,
  "blueprintStart": 157,
  "bossExplode": 301,
  "bossShout": 329,
  "rivalLaunch": 436,
  "cabinToast": 509,
  "newspaper": 567,
  "tunnelSeven": 630,
  "flatSlam": 728,
  "boomHit": 818,
  "beakSlice": 873
} as const;

export const KF_CUES: ReadonlyArray<KingfisherCue> = [
  {
    "startFrame": 0,
    "endFrame": 15,
    "speaker": "narrator",
    "words": [
      {
        "text": "He",
        "accent": false
      },
      {
        "text": "reshaped",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 15,
    "endFrame": 25,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "bullet",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 25,
    "endFrame": 41,
    "speaker": "narrator",
    "words": [
      {
        "text": "train",
        "accent": false
      },
      {
        "text": "into",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 41,
    "endFrame": 65,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "bird's",
        "accent": false
      },
      {
        "text": "beak.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 65,
    "endFrame": 78,
    "speaker": "narrator",
    "words": [
      {
        "text": "Two",
        "accent": false
      },
      {
        "text": "rail",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 78,
    "endFrame": 90,
    "speaker": "narrator",
    "words": [
      {
        "text": "companies",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 90,
    "endFrame": 99,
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
    "startFrame": 99,
    "endFrame": 114,
    "speaker": "narrator",
    "words": [
      {
        "text": "break",
        "accent": false
      },
      {
        "text": "three",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 114,
    "endFrame": 122,
    "speaker": "narrator",
    "words": [
      {
        "text": "hundred",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 122,
    "endFrame": 142,
    "speaker": "narrator",
    "words": [
      {
        "text": "kilometers",
        "accent": false
      },
      {
        "text": "per",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 142,
    "endFrame": 157,
    "speaker": "narrator",
    "words": [
      {
        "text": "hour.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 157,
    "endFrame": 174,
    "speaker": "narrator",
    "words": [
      {
        "text": "The",
        "accent": false
      },
      {
        "text": "youngest",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 174,
    "endFrame": 185,
    "speaker": "narrator",
    "words": [
      {
        "text": "engineer",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 185,
    "endFrame": 204,
    "speaker": "narrator",
    "words": [
      {
        "text": "obsessed",
        "accent": false
      },
      {
        "text": "over",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 204,
    "endFrame": 224,
    "speaker": "narrator",
    "words": [
      {
        "text": "tiny",
        "accent": false
      },
      {
        "text": "diving",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 224,
    "endFrame": 241,
    "speaker": "narrator",
    "words": [
      {
        "text": "birds,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 241,
    "endFrame": 253,
    "speaker": "narrator",
    "words": [
      {
        "text": "sculpting",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 253,
    "endFrame": 275,
    "speaker": "narrator",
    "words": [
      {
        "text": "fifteen-meter",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 275,
    "endFrame": 301,
    "speaker": "narrator",
    "words": [
      {
        "text": "needle",
        "accent": true
      },
      {
        "text": "nose.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 301,
    "endFrame": 314,
    "speaker": "narrator",
    "words": [
      {
        "text": "His",
        "accent": false
      },
      {
        "text": "boss",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 314,
    "endFrame": 329,
    "speaker": "narrator",
    "words": [
      {
        "text": "exploded!",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 329,
    "endFrame": 343,
    "speaker": "boss",
    "words": [
      {
        "text": "My",
        "accent": true
      },
      {
        "text": "bullet",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 343,
    "endFrame": 355,
    "speaker": "boss",
    "words": [
      {
        "text": "train",
        "accent": true
      },
      {
        "text": "looks",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 355,
    "endFrame": 361,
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
    "startFrame": 361,
    "endFrame": 398,
    "speaker": "boss",
    "words": [
      {
        "text": "giant",
        "accent": true
      },
      {
        "text": "duck!",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 398,
    "endFrame": 408,
    "speaker": "boss",
    "words": [
      {
        "text": "Make",
        "accent": true
      },
      {
        "text": "it",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 408,
    "endFrame": 436,
    "speaker": "boss",
    "words": [
      {
        "text": "flat",
        "accent": true
      },
      {
        "text": "and",
        "accent": true
      },
      {
        "text": "bold!",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 436,
    "endFrame": 445,
    "speaker": "narrator",
    "words": [
      {
        "text": "So",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 445,
    "endFrame": 462,
    "speaker": "narrator",
    "words": [
      {
        "text": "rival",
        "accent": false
      },
      {
        "text": "launched",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 462,
    "endFrame": 473,
    "speaker": "narrator",
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "sleek",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 473,
    "endFrame": 487,
    "speaker": "narrator",
    "words": [
      {
        "text": "flat-nosed",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 487,
    "endFrame": 509,
    "speaker": "narrator",
    "words": [
      {
        "text": "express.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 509,
    "endFrame": 527,
    "speaker": "narrator",
    "words": [
      {
        "text": "Executives",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 527,
    "endFrame": 539,
    "speaker": "narrator",
    "words": [
      {
        "text": "toasted",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 539,
    "endFrame": 562,
    "speaker": "narrator",
    "words": [
      {
        "text": "inside,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 562,
    "endFrame": 567,
    "speaker": "narrator",
    "words": [
      {
        "text": "while",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 567,
    "endFrame": 584,
    "speaker": "narrator",
    "words": [
      {
        "text": "newspapers",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 584,
    "endFrame": 595,
    "speaker": "narrator",
    "words": [
      {
        "text": "mocked",
        "accent": true
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 595,
    "endFrame": 612,
    "speaker": "narrator",
    "words": [
      {
        "text": "awkward",
        "accent": false
      },
      {
        "text": "duck",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 612,
    "endFrame": 630,
    "speaker": "narrator",
    "words": [
      {
        "text": "train.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 630,
    "endFrame": 644,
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
    "startFrame": 644,
    "endFrame": 670,
    "speaker": "narrator",
    "words": [
      {
        "text": "Tunnel",
        "accent": true
      },
      {
        "text": "Seven,",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 670,
    "endFrame": 680,
    "speaker": "narrator",
    "words": [
      {
        "text": "at",
        "accent": false
      },
      {
        "text": "three",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 680,
    "endFrame": 690,
    "speaker": "narrator",
    "words": [
      {
        "text": "hundred",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 690,
    "endFrame": 712,
    "speaker": "narrator",
    "words": [
      {
        "text": "kilometers",
        "accent": false
      },
      {
        "text": "per",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 712,
    "endFrame": 728,
    "speaker": "narrator",
    "words": [
      {
        "text": "hour.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 728,
    "endFrame": 741,
    "speaker": "narrator",
    "words": [
      {
        "text": "The",
        "accent": false
      },
      {
        "text": "flat",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 741,
    "endFrame": 757,
    "speaker": "narrator",
    "words": [
      {
        "text": "nose",
        "accent": false
      },
      {
        "text": "slammed",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 757,
    "endFrame": 764,
    "speaker": "narrator",
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "air",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 764,
    "endFrame": 790,
    "speaker": "narrator",
    "words": [
      {
        "text": "like",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "piston,",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 790,
    "endFrame": 807,
    "speaker": "narrator",
    "words": [
      {
        "text": "blasting",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 807,
    "endFrame": 824,
    "speaker": "narrator",
    "words": [
      {
        "text": "deafening",
        "accent": false
      },
      {
        "text": "boom",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 824,
    "endFrame": 838,
    "speaker": "narrator",
    "words": [
      {
        "text": "that",
        "accent": false
      },
      {
        "text": "rattled",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 838,
    "endFrame": 873,
    "speaker": "narrator",
    "words": [
      {
        "text": "homes",
        "accent": false
      },
      {
        "text": "outside!",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 873,
    "endFrame": 890,
    "speaker": "narrator",
    "words": [
      {
        "text": "The",
        "accent": false
      },
      {
        "text": "bird-beak",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 890,
    "endFrame": 911,
    "speaker": "narrator",
    "words": [
      {
        "text": "train",
        "accent": false
      },
      {
        "text": "sliced",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 911,
    "endFrame": 924,
    "speaker": "narrator",
    "words": [
      {
        "text": "silently",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 924,
    "endFrame": 942,
    "speaker": "narrator",
    "words": [
      {
        "text": "through.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 942,
    "endFrame": 967,
    "speaker": "narrator",
    "words": [
      {
        "text": "Faster,",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 967,
    "endFrame": 978,
    "speaker": "narrator",
    "words": [
      {
        "text": "and",
        "accent": false
      },
      {
        "text": "using",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 978,
    "endFrame": 993,
    "speaker": "narrator",
    "words": [
      {
        "text": "fifteen",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 993,
    "endFrame": 1009,
    "speaker": "narrator",
    "words": [
      {
        "text": "percent",
        "accent": false
      },
      {
        "text": "less",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 1009,
    "endFrame": 1043,
    "speaker": "narrator",
    "words": [
      {
        "text": "power.",
        "accent": true
      }
    ]
  }
];
