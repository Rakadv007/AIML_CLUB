import explorer from '../assets/explorer.png'
import foundation from '../assets/foundation.png'
import practitioner from '../assets/practitioner.png'
import expert from '../assets/expert.png'

// n name, img icon, to points at the end of the tier, r points label, d description, t tags, v what it opens up
export const TIERS = [
  {
    n: 'Explorer',
    img: explorer,
    to: 500,
    r: '0 to 500 pts',
    d: 'One shared starting level for newcomers with little or no background: what AI and ML truly are, why they exist, and how the field evolved.',
    t: ['Common to all', '10 tasks'],
    v: ['Full access to club orientation', 'Starter exploration sessions', 'Track selection upon completion'],
  },
  {
    n: 'Foundation',
    img: foundation,
    to: 1250,
    r: '500 to 1,250 pts',
    d: 'Pick one specialized track based on your Explorer experience and complete milestone-driven technical evaluations.',
    t: ['Track-specific', '8 milestones', '2 hackathons'],
    v: ['Specialized track sprints', 'Team hackathons', 'Workforce formation'],
  },
  {
    n: 'Practitioner',
    img: practitioner,
    to: 2000,
    r: '1,250 to 2,000 pts',
    d: 'Apply your skills to real-world problems, seek projects and consultations (aided by SAC where plausible), and represent the club externally.',
    t: ['Track-specific', '2 conferences', '1 applied project'],
    v: ['SAC-aided external consultations', 'Workforce project mentoring'],
  },
  {
    n: 'Expert',
    img: expert,
    to: 2000,
    r: '2,000+ pts',
    d: 'Apex standing, awarded for 2,000 cumulative points and verified real-world impact.',
    t: ['Apex standing', 'Club Lead eligible'],
    v: [
      'Eligible to be opted as Club Lead',
      'Supervise tasks',
      'Approve Workforce projects',
      'Faculty mentorship for national and international competitions',
    ],
  },
]

// Tasks hold only what the charter states: [name, detail, points]
const many = (n, name, sub, p) => Array.from({ length: n }, (_, i) => [`${name} ${i + 1}`, sub, p])

// One entry per tier, in the same order as TIERS
export const TASKS = [
  [
    ['Tasks', many(10, 'Explorer task', 'To be defined', '50 pts')],
    [
      'What you explore',
      [
        ['What AI and ML actually are'],
        ['Why it exists and real-world uses'],
        ['Pros, strengths and limits'],
        ['The overlooked history'],
      ],
    ],
  ],
  [
    ['Milestone tasks', many(8, 'Milestone task', 'In your chosen track. To be defined', '50 pts')],
    ['Marathons and hackathons', many(2, 'Marathon / hackathon', 'To be defined', '175 pts')],
  ],
  [
    [
      'Conferences, workshops and summits',
      many(2, 'Tech conference, workshop or summit', 'With an active role. To be defined', '150 pts'),
    ],
    [
      'Applied project',
      [
        [
          'Real-world applied project',
          'To be defined. By track: Applied Retrieval Project, Production AI Service Project, or Evaluation & Drift Governance Project',
          '400 pts',
        ],
      ],
    ],
    ['Execution credit', [['Consultation / practical execution credit', '', '50 pts']]],
  ],
  [
    [
      'How it is awarded',
      [['Reach 2,000 cumulative points', 'Across all prior advancements'], ['Deliver verified real-world impact']],
    ],
  ],
]
