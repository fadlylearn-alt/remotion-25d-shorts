export interface LonewolfCueWord {
  text: string;
  accent?: boolean;
}

export interface LonewolfCue {
  startFrame: number;
  endFrame: number;
  words: ReadonlyArray<LonewolfCueWord>;
}

export const BACKWARDS_DAM_BEATS = {
  "totalFrames": 1023,
  "durationSeconds": 34.1,
  "instead": 74,
  "companies": 225,
  "city": 339,
  "rival": 216,
  "purple": 419,
  "snap": 455,
  "boss": 501,
  "mayor": 604,
  "newspapers": 698,
  "april": 763,
  "smashed": 809,
  "flatCrack": 870,
  "backwardsArch": 921,
  "tighter": 971
} as const;

export const BACKWARDS_DAM_CUES: ReadonlyArray<LonewolfCue> = [
  {
    "startFrame": 3,
    "endFrame": 14,
    "words": [
      {
        "text": "He",
        "accent": false
      },
      {
        "text": "built",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 14,
    "endFrame": 27,
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "canyon",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 27,
    "endFrame": 48,
    "words": [
      {
        "text": "dam",
        "accent": false
      },
      {
        "text": "completely",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 48,
    "endFrame": 74,
    "words": [
      {
        "text": "backwards",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 74,
    "endFrame": 87,
    "words": [
      {
        "text": "Instead",
        "accent": false
      },
      {
        "text": "of",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 87,
    "endFrame": 97,
    "words": [
      {
        "text": "a",
        "accent": false
      },
      {
        "text": "thick",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 97,
    "endFrame": 116,
    "words": [
      {
        "text": "flat",
        "accent": false
      },
      {
        "text": "wall",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 116,
    "endFrame": 132,
    "words": [
      {
        "text": "this",
        "accent": false
      },
      {
        "text": "engineer",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 132,
    "endFrame": 137,
    "words": [
      {
        "text": "bent",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 137,
    "endFrame": 157,
    "words": [
      {
        "text": "skinny",
        "accent": false
      },
      {
        "text": "brick",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 157,
    "endFrame": 173,
    "words": [
      {
        "text": "arch",
        "accent": true
      },
      {
        "text": "straight",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 173,
    "endFrame": 180,
    "words": [
      {
        "text": "into",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 180,
    "endFrame": 208,
    "words": [
      {
        "text": "roaring",
        "accent": false
      },
      {
        "text": "water",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 208,
    "endFrame": 225,
    "words": [
      {
        "text": "Two",
        "accent": false
      },
      {
        "text": "rival",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 225,
    "endFrame": 246,
    "words": [
      {
        "text": "companies",
        "accent": false
      },
      {
        "text": "raced",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 246,
    "endFrame": 258,
    "words": [
      {
        "text": "to",
        "accent": false
      },
      {
        "text": "hold",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 258,
    "endFrame": 267,
    "words": [
      {
        "text": "back",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 267,
    "endFrame": 294,
    "words": [
      {
        "text": "valley",
        "accent": false
      },
      {
        "text": "river",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 294,
    "endFrame": 298,
    "words": [
      {
        "text": "and",
        "accent": false
      },
      {
        "text": "the",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 298,
    "endFrame": 316,
    "words": [
      {
        "text": "first",
        "accent": false
      },
      {
        "text": "dam",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 316,
    "endFrame": 331,
    "words": [
      {
        "text": "standing",
        "accent": false
      },
      {
        "text": "won",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 331,
    "endFrame": 339,
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "whole",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 339,
    "endFrame": 364,
    "words": [
      {
        "text": "city",
        "accent": false
      },
      {
        "text": "His",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 364,
    "endFrame": 380,
    "words": [
      {
        "text": "rich",
        "accent": false
      },
      {
        "text": "rival",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 380,
    "endFrame": 398,
    "words": [
      {
        "text": "laughed",
        "accent": false
      },
      {
        "text": "until",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 398,
    "endFrame": 410,
    "words": [
      {
        "text": "his",
        "accent": false
      },
      {
        "text": "face",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 410,
    "endFrame": 439,
    "words": [
      {
        "text": "turned",
        "accent": false
      },
      {
        "text": "purple",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 439,
    "endFrame": 452,
    "words": [
      {
        "text": "That",
        "accent": false
      },
      {
        "text": "curve",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 452,
    "endFrame": 465,
    "words": [
      {
        "text": "will",
        "accent": false
      },
      {
        "text": "snap",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 465,
    "endFrame": 471,
    "words": [
      {
        "text": "like",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 471,
    "endFrame": 498,
    "words": [
      {
        "text": "twig",
        "accent": false
      },
      {
        "text": "So",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 498,
    "endFrame": 509,
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "boss",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 509,
    "endFrame": 517,
    "words": [
      {
        "text": "built",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 517,
    "endFrame": 536,
    "words": [
      {
        "text": "massive",
        "accent": true
      },
      {
        "text": "flat",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 536,
    "endFrame": 564,
    "words": [
      {
        "text": "fortress",
        "accent": false
      },
      {
        "text": "wall",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 564,
    "endFrame": 577,
    "words": [
      {
        "text": "ten",
        "accent": false
      },
      {
        "text": "feet",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 577,
    "endFrame": 602,
    "words": [
      {
        "text": "thick",
        "accent": false
      },
      {
        "text": "Even",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 602,
    "endFrame": 612,
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "mayor",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 612,
    "endFrame": 622,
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
    "startFrame": 622,
    "endFrame": 664,
    "words": [
      {
        "text": "inside",
        "accent": false
      },
      {
        "text": "bragging",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 664,
    "endFrame": 669,
    "words": [
      {
        "text": "not",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 669,
    "endFrame": 698,
    "words": [
      {
        "text": "single",
        "accent": false
      },
      {
        "text": "crack",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 698,
    "endFrame": 726,
    "words": [
      {
        "text": "Newspapers",
        "accent": false
      },
      {
        "text": "crowned",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 726,
    "endFrame": 731,
    "words": [
      {
        "text": "him",
        "accent": false
      },
      {
        "text": "a",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 731,
    "endFrame": 756,
    "words": [
      {
        "text": "genius",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 756,
    "endFrame": 772,
    "words": [
      {
        "text": "Then",
        "accent": false
      },
      {
        "text": "April",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 772,
    "endFrame": 792,
    "words": [
      {
        "text": "arrived",
        "accent": false
      },
      {
        "text": "and",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 792,
    "endFrame": 809,
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "floodwater",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 809,
    "endFrame": 836,
    "words": [
      {
        "text": "smashed",
        "accent": true
      },
      {
        "text": "in",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 836,
    "endFrame": 850,
    "words": [
      {
        "text": "The",
        "accent": false
      },
      {
        "text": "flat",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 850,
    "endFrame": 866,
    "words": [
      {
        "text": "wall",
        "accent": false
      },
      {
        "text": "bulged",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 866,
    "endFrame": 880,
    "words": [
      {
        "text": "and",
        "accent": false
      },
      {
        "text": "cracked",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 880,
    "endFrame": 905,
    "words": [
      {
        "text": "wide",
        "accent": false
      },
      {
        "text": "open",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 905,
    "endFrame": 921,
    "words": [
      {
        "text": "The",
        "accent": false
      },
      {
        "text": "backwards",
        "accent": true
      }
    ]
  },
  {
    "startFrame": 921,
    "endFrame": 946,
    "words": [
      {
        "text": "arch",
        "accent": true
      },
      {
        "text": "The",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 946,
    "endFrame": 962,
    "words": [
      {
        "text": "water",
        "accent": true
      },
      {
        "text": "wedged",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 962,
    "endFrame": 971,
    "words": [
      {
        "text": "it",
        "accent": false
      },
      {
        "text": "even",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 971,
    "endFrame": 986,
    "words": [
      {
        "text": "tighter",
        "accent": true
      },
      {
        "text": "into",
        "accent": false
      }
    ]
  },
  {
    "startFrame": 986,
    "endFrame": 1023,
    "words": [
      {
        "text": "the",
        "accent": false
      },
      {
        "text": "cliffs",
        "accent": true
      }
    ]
  }
];
