import type {LucideIcon} from 'lucide-react';
import {Briefcase, Code, HeartPulse, Landmark, Mic, Palette} from 'lucide-react';

export type Interest = {
  id: string;
  name: string;
};

export type Career = {
  id: string;
  title: string;
  description: string;
  interests: string[];
  icon: LucideIcon;
};

export type RoadmapStep = {
  title: string;
  description: string;
  duration: string;
};

export type Roadmap = {
  careerId: string;
  steps: RoadmapStep[];
};

export const interests: Interest[] = [
  {id: 'tech', name: 'Technology'},
  {id: 'creative', name: 'Creative Arts'},
  {id: 'business', name: 'Business'},
  {id: 'healthcare', name: 'Healthcare'},
  {id: 'communication', name: 'Communication'},
  {id: 'finance', name: 'Finance & Law'},
];

export const careers: Career[] = [
  {
    id: 'swe',
    title: 'Software Engineer',
    description: 'Design, develop, and maintain software systems.',
    interests: ['tech'],
    icon: Code,
  },
  {
    id: 'designer',
    title: 'UX/UI Designer',
    description: 'Create user-friendly and visually appealing digital products.',
    interests: ['tech', 'creative'],
    icon: Palette,
  },
  {
    id: 'pm',
    title: 'Product Manager',
    description: 'Guide the success of a product and lead the cross-functional team.',
    interests: ['tech', 'business'],
    icon: Briefcase,
  },
  {
    id: 'nurse',
    title: 'Registered Nurse',
    description: 'Provide and coordinate patient care, educate patients.',
    interests: ['healthcare'],
    icon: HeartPulse,
  },
  {
    id: 'journalist',
    title: 'Journalist',
    description: 'Gather information, write news pieces, and present the news.',
    interests: ['communication', 'creative'],
    icon: Mic,
  },
  {
    id: 'lawyer',
    title: 'Lawyer',
    description: 'Advise and represent clients in legal proceedings and issues.',
    interests: ['finance'],
    icon: Landmark,
  },
];

export const roadmaps: Roadmap[] = [
  {
    careerId: 'swe',
    steps: [
      {
        title: 'Step 1: Foundational Skills',
        description: 'Learn data structures, algorithms, and choose a programming language like Python or JavaScript.',
        duration: '3-6 Months',
      },
      {
        title: 'Step 2: Specialize',
        description: 'Choose a field like Front-end, Back-end, or Mobile development and learn relevant frameworks (e.g., React, Node.js).',
        duration: '6-9 Months',
      },
      {
        title: 'Step 3: Build a Portfolio',
        description: 'Create 2-3 significant projects to showcase your skills to potential employers.',
        duration: '3-4 Months',
      },
      {
        title: 'Step 4: Internships & Job Hunt',
        description: 'Gain practical experience through internships and start applying for junior developer roles.',
        duration: '3-6 Months',
      },
    ],
  },
  {
    careerId: 'designer',
    steps: [
      {
        title: 'Step 1: Learn Design Principles',
        description: 'Study color theory, typography, and layout. Master tools like Figma or Sketch.',
        duration: '2-4 Months',
      },
      {
        title: 'Step 2: Understand User Research',
        description: 'Learn how to conduct user interviews, create personas, and map user journeys.',
        duration: '3-5 Months',
      },
      {
        title: 'Step 3: Build Case Studies',
        description: 'Design a few projects from start to finish, documenting your process and decisions.',
        duration: '4-6 Months',
      },
      {
        title: 'Step 4: Network and Apply',
        description: 'Build your online presence on platforms like Dribbble and Behance, and apply for design roles.',
        duration: '2-4 Months',
      },
    ],
  },
  {
    careerId: 'pm',
    steps: [
      {
        title: 'Step 1: Core Business Knowledge',
        description: 'Understand market analysis, business strategy, and financial basics.',
        duration: '4-6 Months',
      },
      {
        title: 'Step 2: Develop Technical Literacy',
        description: 'Gain a high-level understanding of software development processes and system design.',
        duration: '3-5 Months',
      },
      {
        title: 'Step 3: Master Product Methodologies',
        description: 'Learn Agile, Scrum, and how to write user stories and create product roadmaps.',
        duration: '2-4 Months',
      },
      {
        title: 'Step 4: Gain Experience',
        description: 'Look for associate product manager roles or transition from a related field like marketing or engineering.',
        duration: 'Ongoing',
      },
    ],
  },
];
