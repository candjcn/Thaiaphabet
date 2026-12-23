// Adapted stroke geometry from thai-stroke-engine (CC BY 4.0).
// Khemmanat Nontasorn (Kamaru) / LikeZara
// https://github.com/KamaruSama/thai-stroke-engine/tree/ed05dc4dd694682cbe0c770347220425dde64033/data
// https://creativecommons.org/licenses/by/4.0/
// Derived paths and pen lifts retained; metadata reduced for this site's animation.
// Local fixes: ณ completed with a ถ-like body and น-like right loop; ศ empty move merged into the second stroke.
// ฮ: compact, overlapping return stroke and upturned tail to match the traditional print model.
export const strokePaths = {
  "ค": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1.5 1.5 A 0.5 0.5 0 1 0 2.5 1.5 A 0.5 0.5 0 1 0 1.5 1.5",
        "lift": true
      },
      {
        "d": "M 1.5 1.5 C 1.2239 1.5 1 3.9159 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 1 1",
        "lift": false
      },
      {
        "d": "M 1 1 A 1 1 0 0 1 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 A 1 1 0 0 1 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฅ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1.5 1.5 A 0.5 0.5 0 1 1 2.5 1.5 A 0.5 0.5 0 1 1 1.5 1.5",
        "lift": true
      },
      {
        "d": "M 1.5 1.5 C 1.2239 1.5 1 3.9159 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.2239 0 1.5 0",
        "lift": false
      },
      {
        "d": "M 1.5 0 C 1.7761 0 2 0.2239 2 0.5",
        "lift": false
      },
      {
        "d": "M 2 0.5 C 2 0.2238 2.2239 0 2.5 0",
        "lift": false
      },
      {
        "d": "M 2.5 0 C 2.7761 0 3 0.2239 3 0.5",
        "lift": false
      },
      {
        "d": "M 3 0.5 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฆ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 2.5,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 0.75 1 A 0.25 0.25 0 1 1 0.75 0.5 A 0.25 0.25 0 1 1 0.75 1",
        "lift": true
      },
      {
        "d": "M 0.75 1 C 0.5719 1 0 0.8053 0 0.5",
        "lift": false
      },
      {
        "d": "M 0 0.5 C 0 0.2238 0.2239 0 0.5 0",
        "lift": false
      },
      {
        "d": "M 0.5 0 C 0.6381 0 0.75 0.1119 0.75 0.25",
        "lift": false
      },
      {
        "d": "M 0.75 0.25 C 0.75 0.1119 0.8619 0 1 0",
        "lift": false
      },
      {
        "d": "M 1 0 C 1.2761 0 1.5 0.2239 1.5 0.5",
        "lift": false
      },
      {
        "d": "M 1.5 0.5 C 1.5 0.5 1.5 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 1.2761 1.2761 1.5 1 1.5",
        "lift": false
      },
      {
        "d": "M 1 1.5 C 1 1.5 1 3.5 1 3.5",
        "lift": false
      },
      {
        "d": "M 1 3.5 A 0.5 0.5 0 0 1 0.5 4",
        "lift": false
      },
      {
        "d": "M 0.5 4 A 0.5 0.5 0 0 1 0 3.5",
        "lift": false
      },
      {
        "d": "M 0 3.5 A 0.5 0.5 0 0 1 0.5 3",
        "lift": false
      },
      {
        "d": "M 0.5 3 C 1.6046 3 2.5 3.4477 2.5 4",
        "lift": false
      },
      {
        "d": "M 2.5 4 L 2.5 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ข": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1.75 1 A 0.25 0.25 0 1 1 1.75 0.5 A 0.25 0.25 0 1 1 1.75 1",
        "lift": true
      },
      {
        "d": "M 1.75 1 C 1.3358 1 1 0.7762 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.2239 0 1.5 0",
        "lift": false
      },
      {
        "d": "M 1.5 0 C 1.7761 0 2 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.2761 0 2.5 0.2238 2.5 0.5",
        "lift": false
      },
      {
        "d": "M 2.5 0.5 L 2.5 1",
        "lift": false
      },
      {
        "d": "M 2.5 1 C 2.5 1.2761 2.2761 1.5 2 1.5",
        "lift": false
      },
      {
        "d": "M 2 1.5 L 2 4",
        "lift": false
      },
      {
        "d": "M 2 4 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "จ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 2.5 1.5 A 0.5 0.5 0 1 1 1.5 1.5 A 0.5 0.5 0 1 1 2.5 1.5",
        "lift": true
      },
      {
        "d": "M 2.5 1.5 C 2.7761 1.5 3 3.9159 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 A 1 1 0 0 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 A 1 1 0 0 0 1 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ก": {
    "bbox": {
      "minX": 0.75,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 4 L 1 1.25",
        "lift": true
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฃ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1.75 1 A 0.25 0.25 0 1 1 1.75 0.5 A 0.25 0.25 0 1 1 1.75 1",
        "lift": true
      },
      {
        "d": "M 1.75 1 C 1.3358 1 1 0.7762 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.2239 0 1.5 0",
        "lift": false
      },
      {
        "d": "M 1.5 0 C 1.6381 0 1.75 0.1119 1.75 0.25",
        "lift": false
      },
      {
        "d": "M 1.75 0.25 C 1.75 0.1119 1.8619 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.2761 0 2.5 0.2239 2.5 0.5",
        "lift": false
      },
      {
        "d": "M 2.5 0.5 L 2.5 1",
        "lift": false
      },
      {
        "d": "M 2.5 1 C 2.5 1.2761 2.2761 1.5 2 1.5",
        "lift": false
      },
      {
        "d": "M 2 1.5 L 2 4",
        "lift": false
      },
      {
        "d": "M 2 4 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ง": {
    "bbox": {
      "minX": 1,
      "minY": 0.0001,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 3 0.5 A 0.5 0.5 0 1 1 2 0.5 A 0.5 0.5 0 1 1 3 0.5",
        "lift": true
      },
      {
        "d": "M 3 0.5 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 1 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ญ": {
    "bbox": {
      "minX": 0.75,
      "minY": 0,
      "maxX": 4,
      "maxY": 5
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 1 2 3.5 A 0.5 0.5 0 1 1 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 L 1 1.25",
        "lift": false
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4 L 4 4 L 4 0",
        "lift": false
      },
      {
        "d": "M 3.25 5 A 0.25 0.25 0 1 0 3.25 4.5 A 0.25 0.25 0 1 0 3.25 5",
        "lift": true
      },
      {
        "d": "M 3.25 5 C 3.6642 5 4 4.7762 4 4.5",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ซ": {
    "bbox": {
      "minX": 1,
      "minY": 1.25,
      "maxX": 4,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1.75 3 A 0.25 0.25 0 1 1 1.75 2.5 A 0.25 0.25 0 1 1 1.75 3",
        "lift": true
      },
      {
        "d": "M 1.75 3 C 1.3358 3 1 2.7761 1 2.5",
        "lift": false
      },
      {
        "d": "M 1 2.5 C 1 2.2239 1.2239 2 1.5 2",
        "lift": false
      },
      {
        "d": "M 1.5 2 C 1.6381 2 1.75 2.1119 1.75 2.25",
        "lift": false
      },
      {
        "d": "M 1.75 2.25 C 1.75 2.1119 1.8619 2 2 2",
        "lift": false
      },
      {
        "d": "M 2 2 C 2.2761 2 2.5 2.2239 2.5 2.5",
        "lift": false
      },
      {
        "d": "M 2.5 2.5 L 2.5 3",
        "lift": false
      },
      {
        "d": "M 2.5 3 C 2.5 3.2761 2.2761 3.5 2 3.5",
        "lift": false
      },
      {
        "d": "M 2 3.5 L 2 6",
        "lift": false
      },
      {
        "d": "M 2 6 L 3 6 L 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 C 3 2.7239 2.8881 2.5 2.75 2.5",
        "lift": false
      },
      {
        "d": "M 2.75 2.5 L 4 1.25",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฌ": {
    "bbox": {
      "minX": 0.75,
      "minY": 0,
      "maxX": 4,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 1 2 3.5 A 0.5 0.5 0 1 1 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 L 1 1.25",
        "lift": false
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 A 0.5 0.5 0 0 1 2.5 3.5",
        "lift": false
      },
      {
        "d": "M 2.5 3.5 A 0.5 0.5 0 0 1 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 C 3.5523 3 4 3.4477 4 4",
        "lift": false
      },
      {
        "d": "M 4 4 L 4 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฏ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 0 0 3.5 A 0.5 0.5 0 1 0 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 L 1 1.25",
        "lift": false
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 6 L 2.5 5 L 2 6",
        "lift": false
      },
      {
        "d": "M 2 6 C 2 5.4477 1.5523 5 1 5",
        "lift": false
      },
      {
        "d": "M 1 5 C 0.4477 5 0 5.2238 0 5.5",
        "lift": false
      },
      {
        "d": "M 0 5.5 C 0 5.7762 0.4477 6 1 6",
        "lift": false
      },
      {
        "d": "M 1 6 C 1.6904 6 2.25 5.0223 2.25 4.5",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฉ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 4,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1.5 1.5 A 0.5 0.5 0 1 1 0.5 1.5 A 0.5 0.5 0 1 1 1.5 1.5",
        "lift": true
      },
      {
        "d": "M 1.5 1.5 C 1.5 1.5 1.5 4 1.5 4",
        "lift": false
      },
      {
        "d": "M 1.5 4 C 1.5 3.4477 2.3954 3 3.5 3",
        "lift": false
      },
      {
        "d": "M 3.5 3 A 0.5 0.5 0 0 1 4 3.5",
        "lift": false
      },
      {
        "d": "M 4 3.5 A 0.5 0.5 0 0 1 3.5 4",
        "lift": false
      },
      {
        "d": "M 3.5 4 A 0.5 0.5 0 0 1 3 3.5",
        "lift": false
      },
      {
        "d": "M 3 3.5 C 3 3.5 3 1 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 A 1 1 0 0 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2 0 1 0 1 0",
        "lift": false
      },
      {
        "d": "M 1 0 A 1 1 0 0 0 0 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ช": {
    "bbox": {
      "minX": 1,
      "minY": 1.25,
      "maxX": 4,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1.75 3 A 0.25 0.25 0 1 1 1.75 2.5 A 0.25 0.25 0 1 1 1.75 3",
        "lift": true
      },
      {
        "d": "M 1.75 3 C 1.3358 3 1 2.7761 1 2.5",
        "lift": false
      },
      {
        "d": "M 1 2.5 C 1 2.2239 1.2239 2 1.5 2",
        "lift": false
      },
      {
        "d": "M 1.5 2 C 1.7761 2 2 2 2 2",
        "lift": false
      },
      {
        "d": "M 2 2 C 2.2761 2 2.5 2.2239 2.5 2.5",
        "lift": false
      },
      {
        "d": "M 2.5 2.5 L 2.5 3",
        "lift": false
      },
      {
        "d": "M 2.5 3 C 2.5 3.2761 2.2761 3.5 2 3.5",
        "lift": false
      },
      {
        "d": "M 2 3.5 L 2 6",
        "lift": false
      },
      {
        "d": "M 2 6 L 3 6",
        "lift": false
      },
      {
        "d": "M 3 6 L 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 C 3 2.7239 2.8881 2.5 2.75 2.5",
        "lift": false
      },
      {
        "d": "M 2.75 2.5 L 4 1.25",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฐ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3.5,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 2.3536 1.1464 A 0.5 0.5 0 1 1 1.6464 1.8536 A 0.5 0.5 0 1 1 2.3536 1.1464",
        "lift": true
      },
      {
        "d": "M 2.3536 1.1464 C 2.7106 1.1464 3 3.8839 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 C 3 0.7238 1.0947 0.5 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.4477 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5 0 2.5 0.25 3 0.25",
        "lift": false
      },
      {
        "d": "M 3 0.25 C 3.2761 0.25 3.5 0.1381 3.5 0",
        "lift": false
      },
      {
        "d": "M 3 4.75 A 0.25 0.25 0 1 1 2.5 4.75 A 0.25 0.25 0 1 1 3 4.75",
        "lift": true
      },
      {
        "d": "M 3 4.75 L 3 6 L 2.375 5.5 L 2 6",
        "lift": false
      },
      {
        "d": "M 2 6 C 2 5.7238 1.7761 5.5 1.5 5.5",
        "lift": false
      },
      {
        "d": "M 1.5 5.5 C 1.2239 5.5 1 5.6119 1 5.75",
        "lift": false
      },
      {
        "d": "M 1 5.75 C 1 5.8881 1.4295 6 1.5 6",
        "lift": false
      },
      {
        "d": "M 1.5 6 C 1.9142 6 2.25 5.5523 2.25 5",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฎ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 0 0 3.5 A 0.5 0.5 0 1 0 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 L 1 1.25",
        "lift": false
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 6",
        "lift": false
      },
      {
        "d": "M 3 6 C 3 5.4477 1.699 5 1.375 5",
        "lift": false
      },
      {
        "d": "M 1.375 5 C 0.6156 5 0 5.2238 0 5.5",
        "lift": false
      },
      {
        "d": "M 0 5.5 C 0 5.7762 0.4477 6 1 6",
        "lift": false
      },
      {
        "d": "M 1 6 C 1.8285 6 2.5 5.2725 2.5 4.375",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ต": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 2.5 1.5 A 0.5 0.5 0 1 1 1.5 1.5 A 0.5 0.5 0 1 1 2.5 1.5",
        "lift": true
      },
      {
        "d": "M 2.5 1.5 C 2.5 1.9943 1.916 4 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.2239 0 1.5 0",
        "lift": false
      },
      {
        "d": "M 1.5 0 C 1.7761 0 2 0.2239 2 0.5",
        "lift": false
      },
      {
        "d": "M 2 0.5 C 2 0.2238 2.2239 0 2.5 0",
        "lift": false
      },
      {
        "d": "M 2.5 0 C 2.7761 0 3 0.2239 3 0.5",
        "lift": false
      },
      {
        "d": "M 3 0.5 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ธ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3.5,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 2 0.625 L 2 4",
        "lift": true
      },
      {
        "d": "M 2 4 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 C 3 0.7238 2.1046 0.5 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.4477 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5 0 2.5 0.25 3 0.25",
        "lift": false
      },
      {
        "d": "M 3 0.25 C 3.2761 0.25 3.5 0.1381 3.5 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ท": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 1 0 0.5 A 0.5 0.5 0 1 1 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 4 L 2 1",
        "lift": false
      },
      {
        "d": "M 2 1 C 2 0.8542 2.1947 0 2.5 0",
        "lift": false
      },
      {
        "d": "M 2.5 0 A 0.5 0.5 0 0 1 3 0.5",
        "lift": false
      },
      {
        "d": "M 3 0.5 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ณ": {
    "bbox": {
      "minX": 0.75,
      "minY": 0,
      "maxX": 5,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 1 2 3.5 A 0.5 0.5 0 1 1 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 L 1 1.25",
        "lift": false
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 C 3 3.4477 3.6716 3 4.5 3",
        "lift": false
      },
      {
        "d": "M 4.5 3 A 0.5 0.5 0 0 1 5 3.5",
        "lift": false
      },
      {
        "d": "M 5 3.5 A 0.5 0.5 0 0 1 4.5 4",
        "lift": false
      },
      {
        "d": "M 4.5 4 A 0.5 0.5 0 0 1 4 3.5",
        "lift": false
      },
      {
        "d": "M 4 3.5 L 4 0",
        "lift": false
      }
    ],
    "status": "locally-corrected"
  },
  "ด": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 2.5 1.5 A 0.5 0.5 0 1 1 1.5 1.5 A 0.5 0.5 0 1 1 2.5 1.5",
        "lift": true
      },
      {
        "d": "M 2.5 1.5 C 2.5 1.9943 1.916 4 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 1 1",
        "lift": false
      },
      {
        "d": "M 1 1 A 1 1 0 0 1 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 A 1 1 0 0 1 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฒ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 4,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 2.5 1.5 A 0.5 0.5 0 1 1 1.5 1.5 A 0.5 0.5 0 1 1 2.5 1.5",
        "lift": true
      },
      {
        "d": "M 2.5 1.5 C 2.5 1.9943 1.916 4 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.2239 0 1.5 0",
        "lift": false
      },
      {
        "d": "M 1.5 0 C 1.7761 0 2 0.2239 2 0.5",
        "lift": false
      },
      {
        "d": "M 2 0.5 C 2 0.2238 2.2239 0 2.5 0",
        "lift": false
      },
      {
        "d": "M 2.5 0 C 2.7761 0 3 0.2239 3 0.5",
        "lift": false
      },
      {
        "d": "M 3 0.5 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 A 0.5 0.5 0 0 1 2.5 3.5",
        "lift": false
      },
      {
        "d": "M 2.5 3.5 A 0.5 0.5 0 0 1 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 C 3.5523 3 4 3.4477 4 4",
        "lift": false
      },
      {
        "d": "M 4 4 C 4 4 4 0 4 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฑ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 0.75 1 A 0.25 0.25 0 1 1 0.75 0.5 A 0.25 0.25 0 1 1 0.75 1",
        "lift": true
      },
      {
        "d": "M 0.75 1 C 0.5719 1 0 0.8053 0 0.5",
        "lift": false
      },
      {
        "d": "M 0 0.5 C 0 0.2238 0.2239 0 0.5 0",
        "lift": false
      },
      {
        "d": "M 0.5 0 C 0.6381 0 0.75 0.1119 0.75 0.25",
        "lift": false
      },
      {
        "d": "M 0.75 0.25 C 0.75 0.1119 0.8619 0 1 0",
        "lift": false
      },
      {
        "d": "M 1 0 C 1.2761 0 1.5 0.2239 1.5 0.5",
        "lift": false
      },
      {
        "d": "M 1.5 0.5 C 1.5 0.5 1.5 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 1.2761 1.2761 1.5 1 1.5",
        "lift": false
      },
      {
        "d": "M 1 1.5 L 1 4 L 2 0.5",
        "lift": false
      },
      {
        "d": "M 2 0.5 A 0.5 0.5 0 0 1 2.5 0",
        "lift": false
      },
      {
        "d": "M 2.5 0 A 0.5 0.5 0 0 1 3 0.5",
        "lift": false
      },
      {
        "d": "M 3 0.5 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ถ": {
    "bbox": {
      "minX": 0.75,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 1 2 3.5 A 0.5 0.5 0 1 1 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 L 1 1.25",
        "lift": false
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "น": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3.5,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 1 0 0.5 A 0.5 0.5 0 1 1 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 C 1 3.4477 1.8954 3 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 A 0.5 0.5 0 0 1 3.5 3.5",
        "lift": false
      },
      {
        "d": "M 3.5 3.5 A 0.5 0.5 0 0 1 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 C 2.7239 4 2.5 3.7761 2.5 3.5",
        "lift": false
      },
      {
        "d": "M 2.5 3.5 C 2.5 3.5 2.5 0 2.5 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ผ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 0 2 0.5 A 0.5 0.5 0 1 0 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 2 2",
        "lift": false
      },
      {
        "d": "M 2 2 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ป": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1 2.5 A 0.5 0.5 0 1 1 0 2.5 A 0.5 0.5 0 1 1 1 2.5",
        "lift": true
      },
      {
        "d": "M 1 2.5 L 1 6",
        "lift": false
      },
      {
        "d": "M 1 6 L 3 6",
        "lift": false
      },
      {
        "d": "M 3 6 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "บ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 1 0 0.5 A 0.5 0.5 0 1 1 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "พ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 1 0 0.5 A 0.5 0.5 0 1 1 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฝ": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1 2.5 A 0.5 0.5 0 1 0 2 2.5 A 0.5 0.5 0 1 0 1 2.5",
        "lift": true
      },
      {
        "d": "M 1 2.5 L 1 6",
        "lift": false
      },
      {
        "d": "M 1 6 L 2 4",
        "lift": false
      },
      {
        "d": "M 2 4 L 3 6",
        "lift": false
      },
      {
        "d": "M 3 6 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฟ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1 2.5 A 0.5 0.5 0 1 1 0 2.5 A 0.5 0.5 0 1 1 1 2.5",
        "lift": true
      },
      {
        "d": "M 1 2.5 L 1 6",
        "lift": false
      },
      {
        "d": "M 1 6 L 2 2",
        "lift": false
      },
      {
        "d": "M 2 2 L 3 6",
        "lift": false
      },
      {
        "d": "M 3 6 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ภ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 0 0 3.5 A 0.5 0.5 0 1 0 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 L 1 1.25",
        "lift": false
      },
      {
        "d": "M 1 1.25 C 1 1.1119 1.2239 1 1.5 1",
        "lift": false
      },
      {
        "d": "M 1.5 1 C 1.5 0.8619 1.1642 0.75 0.75 0.75",
        "lift": false
      },
      {
        "d": "M 0.75 0.75 C 0.75 0.3358 1.3096 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5523 0 3 0.4477 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 L 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ศ": {
    "bbox": {
      "minX": 1,
      "minY": 1,
      "maxX": 3.75,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1.5 3.5 A 0.5 0.5 0 1 0 2.5 3.5 A 0.5 0.5 0 1 0 1.5 3.5",
        "lift": true
      },
      {
        "d": "M 1.5 3.5 C 1.2239 3.5 1 5.9159 1 6",
        "lift": false
      },
      {
        "d": "M 1 6 L 1 3",
        "lift": false
      },
      {
        "d": "M 1 3 A 1 1 0 0 1 2 2",
        "lift": false
      },
      {
        "d": "M 2 2 A 1 1 0 0 1 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 L 3 6",
        "lift": false
      },
      {
        "d": "M 2.5 2.125 L 3.75 1",
        "lift": true
      }
    ],
    "status": "locally-corrected"
  },
  "ล": {
    "bbox": {
      "minX": 0.5,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 3.5 A 0.5 0.5 0 1 1 2 3.5 A 0.5 0.5 0 1 1 1 3.5",
        "lift": true
      },
      {
        "d": "M 1 3.5 C 1 2.1193 1.4477 1 2 1",
        "lift": false
      },
      {
        "d": "M 2 1 C 2.5523 1 3 2.7181 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 A 1 1 0 0 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 1.1715 0 0.5 0.4477 0.5 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ว": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 3.9999
    },
    "segments": [
      {
        "d": "M 3 3.5 A 0.5 0.5 0 1 0 2 3.5 A 0.5 0.5 0 1 0 3 3.5",
        "lift": true
      },
      {
        "d": "M 3 3.5 L 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 A 1 1 0 0 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 A 1 1 0 0 0 1 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ร": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3.5,
      "maxY": 3.9999
    },
    "segments": [
      {
        "d": "M 3 3.5 A 0.5 0.5 0 1 0 2 3.5 A 0.5 0.5 0 1 0 3 3.5",
        "lift": true
      },
      {
        "d": "M 3 3.5 L 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 C 3 0.7238 2.1046 0.5 1 0.5",
        "lift": false
      },
      {
        "d": "M 1 0.5 C 1 0.2238 1.4477 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 2.5 0 2.5 0.25 3 0.25",
        "lift": false
      },
      {
        "d": "M 3 0.25 C 3.2761 0.25 3.5 0.1381 3.5 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ย": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 0 2 0.5 A 0.5 0.5 0 1 0 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 1.5",
        "lift": false
      },
      {
        "d": "M 1 1.5 C 1 1.7761 1.2239 2 1.5 2",
        "lift": false
      },
      {
        "d": "M 1.5 2 C 1.2239 2 1 2.2239 1 2.5",
        "lift": false
      },
      {
        "d": "M 1 2.5 L 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ษ": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 4,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 1 0 0.5 A 0.5 0.5 0 1 1 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 3 4",
        "lift": false
      },
      {
        "d": "M 3 4 L 3 0",
        "lift": false
      },
      {
        "d": "M 2 1.25 A 0.25 0.25 0 1 0 2.5 1.25 A 0.25 0.25 0 1 0 2 1.25",
        "lift": true
      },
      {
        "d": "M 2 1.25 C 2 1.5261 2.4477 1.75 3 1.75",
        "lift": false
      },
      {
        "d": "M 3 1.75 C 3.5523 1.75 4 1.4142 4 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ม": {
    "bbox": {
      "minX": 1,
      "minY": 0,
      "maxX": 3.5,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 2 0.5 A 0.5 0.5 0 1 1 1 0.5 A 0.5 0.5 0 1 1 2 0.5",
        "lift": true
      },
      {
        "d": "M 2 0.5 L 2 3.5",
        "lift": false
      },
      {
        "d": "M 2 3.5 A 0.5 0.5 0 0 1 1.5 4",
        "lift": false
      },
      {
        "d": "M 1.5 4 A 0.5 0.5 0 0 1 1 3.5",
        "lift": false
      },
      {
        "d": "M 1 3.5 A 0.5 0.5 0 0 1 1.5 3",
        "lift": false
      },
      {
        "d": "M 1.5 3 C 2.6046 3 3.5 3.4477 3.5 4",
        "lift": false
      },
      {
        "d": "M 3.5 4 C 3.5 4 3.5 0 3.5 0",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ส": {
    "bbox": {
      "minX": 0.5,
      "minY": 1,
      "maxX": 4,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1 5.5 A 0.5 0.5 0 1 1 2 5.5 A 0.5 0.5 0 1 1 1 5.5",
        "lift": true
      },
      {
        "d": "M 1 5.5 C 1 4.1193 1.4477 3 2 3",
        "lift": false
      },
      {
        "d": "M 2 3 C 2.5523 3 3 4.7181 3 5",
        "lift": false
      },
      {
        "d": "M 3 5 L 3 6",
        "lift": false
      },
      {
        "d": "M 3 6 L 3 3",
        "lift": false
      },
      {
        "d": "M 3 3 A 1 1 0 0 0 2 2",
        "lift": false
      },
      {
        "d": "M 2 2 C 1.1715 2 0.5 2.4477 0.5 3",
        "lift": false
      },
      {
        "d": "M 2.5 2.125 C 2.942 2.125 4 1.687 4 1",
        "lift": true
      }
    ],
    "status": "designed"
  },
  "ฬ": {
    "bbox": {
      "minX": 0,
      "minY": 1,
      "maxX": 3.5,
      "maxY": 6
    },
    "segments": [
      {
        "d": "M 1 2.5 A 0.5 0.5 0 1 1 0 2.5 A 0.5 0.5 0 1 1 1 2.5",
        "lift": true
      },
      {
        "d": "M 1 2.5 L 1 6",
        "lift": false
      },
      {
        "d": "M 1 6 L 2 2",
        "lift": false
      },
      {
        "d": "M 2 2 L 3 6",
        "lift": false
      },
      {
        "d": "M 3 6 L 3 1.5",
        "lift": false
      },
      {
        "d": "M 3 1.5 C 3 1.2239 2.7761 1 2.5 1",
        "lift": false
      },
      {
        "d": "M 2.5 1 L 2 1",
        "lift": false
      },
      {
        "d": "M 2 1 C 1.7239 1 1.5 1.1119 1.5 1.25",
        "lift": false
      },
      {
        "d": "M 1.5 1.25 C 1.5 1.4571 1.8582 1.625 2 1.625",
        "lift": false
      },
      {
        "d": "M 2 1.625 C 2.8285 1.625 3.5 1.3452 3.5 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "อ": {
    "bbox": {
      "minX": 0.5,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 1.5 A 0.5 0.5 0 1 0 2 1.5 A 0.5 0.5 0 1 0 1 1.5",
        "lift": true
      },
      {
        "d": "M 1 1.5 L 1 3.5",
        "lift": false
      },
      {
        "d": "M 1 3.5 A 0.5 0.5 0 0 0 1.5 4",
        "lift": false
      },
      {
        "d": "M 1.5 4 C 1.5 4 2.5 4 2.5 4",
        "lift": false
      },
      {
        "d": "M 2.5 4 A 0.5 0.5 0 0 0 3 3.5",
        "lift": false
      },
      {
        "d": "M 3 3.5 L 3 1",
        "lift": false
      },
      {
        "d": "M 3 1 A 1 1 0 0 0 2 0",
        "lift": false
      },
      {
        "d": "M 2 0 C 1.1715 0 0.5 0.4477 0.5 1",
        "lift": false
      }
    ],
    "status": "designed"
  },
  "ฮ": {
    "bbox": {
      "minX": 0.95,
      "minY": 0.12,
      "maxX": 3.45,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 1.5 A 0.5 0.5 0 1 0 2 1.5 A 0.5 0.5 0 1 0 1 1.5",
        "lift": true
      },
      {
        "d": "M 1 1.5 L 1 3.5",
        "lift": false
      },
      {
        "d": "M 1 3.5 A 0.5 0.5 0 0 0 1.5 4",
        "lift": false
      },
      {
        "d": "M 1.5 4 C 1.5 4 2.5 4 2.5 4",
        "lift": false
      },
      {
        "d": "M 2.5 4 A 0.5 0.5 0 0 0 3 3.5",
        "lift": false
      },
      {
        "d": "M 3 3.5 L 3 1.35",
        "lift": false
      },
      {
        "d": "M 3 1.35 C 3 0.8 2.75 0.5 2.3 0.5",
        "lift": false
      },
      {
        "d": "M 2.3 0.5 C 1.65 0.5 0.95 0.68 0.95 0.85",
        "lift": false
      },
      {
        "d": "M 0.95 0.85 C 0.95 0.7 1.65 0.6 2.3 0.6",
        "lift": false
      },
      {
        "d": "M 2.3 0.6 C 2.85 0.6 3.45 0.78 3.45 0.12",
        "lift": false
      }
    ],
    "status": "locally-corrected"
  },
  "ห": {
    "bbox": {
      "minX": 0,
      "minY": 0,
      "maxX": 3,
      "maxY": 4
    },
    "segments": [
      {
        "d": "M 1 0.5 A 0.5 0.5 0 1 1 0 0.5 A 0.5 0.5 0 1 1 1 0.5",
        "lift": true
      },
      {
        "d": "M 1 0.5 L 1 4",
        "lift": false
      },
      {
        "d": "M 1 4 L 2.5 1",
        "lift": false
      },
      {
        "d": "M 2.5 1 A 0.5 0.5 0 1 0 2.5 0 A 0.5 0.5 0 1 0 2.5 1",
        "lift": false
      },
      {
        "d": "M 2.5 1 C 2.7761 1 3 1.2239 3 1.5",
        "lift": false
      },
      {
        "d": "M 3 1.5 C 3 1.5 3 4 3 4",
        "lift": false
      }
    ],
    "status": "designed"
  }
};
