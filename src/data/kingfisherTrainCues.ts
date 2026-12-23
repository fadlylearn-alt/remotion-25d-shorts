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
  "totalFrames": 1046,
  "durationSeconds": 34.867,
  "raceStart": 65,
  "blueprintStart": 157,
  "bossExplode": 301,
  "bossShout": 329,
  "rivalLaunch": 440,
  "cabinToast": 512,
  "newspaper": 570,
  "tunnelSeven": 633,
  "flatSlam": 731,
  "boomHit": 821,
  "beakSlice": 876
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
    "endFrame": 356,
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
    "startFrame": 356,
    "endFrame": 362,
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
    "startFrame": 362,
    "endFrame": 401,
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
    "startFrame": 401,
    "endFrame": 410,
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
    "startFrame": 410,
    "endFrame": 440,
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
    "startFrame": 440,
    "endFrame": 448,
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
    "startFrame": 448,
    "endFrame": 466,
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
    "startFrame": 466,
    "endFrame": 477,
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
    "startFrame": 477,
    "endFrame": 490,
    "speaker": "narrator",
    "words": [
      {
        "text": "flat-nosed",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 490,
    "endFrame": 512,
    "speaker": "narrator",
    "words": [
      {
        "text": "express.",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 512,
    "endFrame": 530,
    "speaker": "narrator",
    "words": [
      {
        "text": "Executives",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 530,
    "endFrame": 542,
    "speaker": "narrator",
    "words": [
      {
        "text": "toasted",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 542,
    "endFrame": 565,
    "speaker": "narrator",
    "words": [
      {
        "text": "inside,",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 565,
    "endFrame": 570,
    "speaker": "narrator",
    "words": [
      {
        "text": "while",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 570,
    "endFrame": 587,
    "speaker": "narrator",
    "words": [
      {
        "text": "newspapers",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 587,
    "endFrame": 599,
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
    "startFrame": 599,
    "endFrame": 616,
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
    "startFrame": 616,
    "endFrame": 633,
    "speaker": "narrator",
    "words": [
      {
        "text": "train.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 633,
    "endFrame": 647,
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
    "startFrame": 647,
    "endFrame": 673,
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
    "startFrame": 673,
    "endFrame": 683,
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
    "startFrame": 683,
    "endFrame": 694,
    "speaker": "narrator",
    "words": [
      {
        "text": "hundred",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 694,
    "endFrame": 715,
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
    "startFrame": 715,
    "endFrame": 731,
    "speaker": "narrator",
    "words": [
      {
        "text": "hour.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 731,
    "endFrame": 744,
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
    "startFrame": 744,
    "endFrame": 761,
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
    "startFrame": 761,
    "endFrame": 768,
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
    "startFrame": 768,
    "endFrame": 794,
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
    "startFrame": 794,
    "endFrame": 811,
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
    "startFrame": 811,
    "endFrame": 828,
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
    "startFrame": 828,
    "endFrame": 842,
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
    "startFrame": 842,
    "endFrame": 876,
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
    "startFrame": 876,
    "endFrame": 893,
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
    "startFrame": 893,
    "endFrame": 915,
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
    "startFrame": 915,
    "endFrame": 927,
    "speaker": "narrator",
    "words": [
      {
        "text": "silently",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 927,
    "endFrame": 946,
    "speaker": "narrator",
    "words": [
      {
        "text": "through.",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 946,
    "endFrame": 970,
    "speaker": "narrator",
    "words": [
      {
        "text": "Faster,",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 970,
    "endFrame": 982,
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
    "startFrame": 982,
    "endFrame": 996,
    "speaker": "narrator",
    "words": [
      {
        "text": "fifteen",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 996,
    "endFrame": 1012,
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
    "startFrame": 1012,
    "endFrame": 1046,
    "speaker": "narrator",
    "words": [
      {
        "text": "power.",
        "accent": true
      }
    ]
  }
];
