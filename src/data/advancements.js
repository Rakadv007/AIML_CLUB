import explorer from '../assets/explorer.png'
import foundation from '../assets/foundation.png'
import practitioner from '../assets/practitioner.png'
import expert from '../assets/expert.png'

// Advancement tiers: points, requirements and (hollow) task slots
export const ADV = [
  { i: explorer, "n": "Explorer",
  "c": "#d79a5f",
  "g": "radial-gradient(circle at 30% 18%,#f2bd8a 0,#b87333 45%,#5e3516 100%)",
  "pv": "",
  "s": "0 pts",
  "a": "+500 pts",
  "req": [
    "For new joiners with little to no prior knowledge",
    "10 onboarding tasks × 50 pts = 500 pts"
  ],
  "th": "10 onboarding tasks × 50 pts = 500 pts",
  "tasks": [
    [
      "01",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "02",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "03",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "04",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "05",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "06",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "07",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "08",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "09",
      "Onboarding task · to be defined",
      "50 pts"
    ],
    [
      "10",
      "Onboarding task · to be defined",
      "50 pts"
    ]
  ] },
  { i: foundation, "n": "Foundation",
  "c": "#cfd6e0",
  "g": "radial-gradient(circle at 30% 18%,#f6f8fc 0,#a9b2bf 45%,#4a525e 100%)",
  "pv": "",
  "s": "500 pts",
  "a": "+750 pts",
  "req": [
    "Unlocked after completing Explorer",
    "Pick one of the three club tracks, based on your exploration",
    "8 milestone tasks × 50 pts = 400 pts",
    "2 Marathons / Hackathons × 175 pts = 350 pts"
  ],
  "th": "8 milestone tasks (400 pts) + 2 marathons / hackathons (350 pts)",
  "tasks": [
    [
      "01",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "02",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "03",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "04",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "05",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "06",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "07",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "08",
      "Milestone task · to be defined",
      "50 pts"
    ],
    [
      "H1",
      "Marathon / Hackathon · to be defined",
      "175 pts"
    ],
    [
      "H2",
      "Marathon / Hackathon · to be defined",
      "175 pts"
    ]
  ] },
  { i: practitioner, "n": "Practitioner",
  "c": "#f2c14e",
  "g": "radial-gradient(circle at 30% 18%,#fff0a8 0,#d9a520 45%,#6b4d08 100%)",
  "pv": "",
  "s": "1,250 pts",
  "a": "+750 pts",
  "req": [
    "Unlocked after completing Foundation",
    "Apply your skills to real-world problems; seek projects and consultations (aided by the SAC where plausible)",
    "Active role in 2 Tech Conferences, Workshops or Summits × 150 pts = 300 pts",
    "1 Real-World Applied Project = 400 pts"
  ],
  "th": "2 conferences / workshops / summits (300 pts) + 1 applied project (400 pts)",
  "tasks": [
    [
      "C1",
      "Tech Conference / Workshop / Summit · active role",
      "150 pts"
    ],
    [
      "C2",
      "Tech Conference / Workshop / Summit · active role",
      "150 pts"
    ],
    [
      "P",
      "Real-World Applied Project",
      "400 pts"
    ]
  ] },
  { i: expert, "n": "Expert",
  "c": "#a78bfa",
  "g": "radial-gradient(circle at 30% 18%,#cbbaff 0,#5b3fa3 38%,#1a1230 80%,#0b0814 100%)",
  "pv": "Expert privileges are explained just below.",
  "s": "2,000 pts",
  "a": "Apex standing",
  "req": [
    "Unlocked after completing Practitioner",
    "Eligible to stand for and be opted as a Club Lead"
  ],
  "th": "Apex standing",
  "tasks": [
    [
      "★",
      "TO INFINITY AND BEYOND",
      ""
    ]
  ] }
]
