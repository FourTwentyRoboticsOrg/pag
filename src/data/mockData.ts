import { ImpactStory, OpenSourceRobotProject } from '../types';

export const CORE_COPYWRITING = {
  hero: {
    badge: '420 ROBOTICS — BUILT BY PEOPLE, FOR PEOPLE',
    headline: 'Robotics Should Belong to the People — Not Corporations.',
    subheadline:
      'We’re a nonprofit, open-source robotics project powered entirely by everyday people who believe technology should lift communities, not profit from them.',
    primaryButton: 'Support the Mission',
    secondaryButton: 'See the Robots',
    studioButton: 'AI Robot Studio',
  },
  whyWeExist: {
    title: 'Why We Exist',
    intro:
      'Most people think robotics is too expensive, too complicated, or too “high-tech” for them. We’re here to prove the opposite.',
    paragraphs: [
      '420 Robotics was built so anyone — parents, students, workers, retirees — can understand and use AI robotics without needing money, degrees, or special equipment.',
      'We use phones, GoPros, and free AI tools because we believe the future should be accessible, not exclusive.',
      'We don’t chase profit. We chase empowerment.',
    ],
  },
  heartOfMission: {
    title: 'The Heart of Our Mission',
    subtitle: 'We’re not a company. We’re a community.',
    intro:
      'Every robot we build, every guide we publish, every tool we release — it’s all open source, free, and made for real people who want to learn, build, and improve their world.',
    reasons: [
      {
        title: 'Safer Neighborhoods',
        description: 'Some families need safer neighborhoods.',
        iconName: 'ShieldAlert',
      },
      {
        title: 'Daily Independence',
        description: 'Some seniors need help with daily tasks.',
        iconName: 'HeartHandshake',
      },
      {
        title: 'Youth Inspiration',
        description: 'Some kids need inspiration to believe they can build something incredible.',
        iconName: 'Sparkles',
      },
      {
        title: 'Permissionless Access',
        description: 'Some communities need technology that doesn’t require permission or payment.',
        iconName: 'Unlock',
      },
    ],
    closing: 'We believe robotics can change lives — but only if everyone has access.',
  },
  whyNonprofit: {
    title: 'Why We’re Nonprofit',
    subtitle: 'We chose a nonprofit path because trust matters.',
    prohibitions: [
      'Sell your data',
      'Lock features behind paywalls',
      'Charge for access',
      'Hide our designs',
    ],
    explanation: 'We stay donation-funded so we can stay people-focused.',
    closing: 'Your support keeps robotics free for those who need it most.',
  },
  whatDonationDoes: {
    title: 'What Your Donation Really Does',
    subtitle: 'Your donation doesn’t disappear into a corporate budget. It becomes something real.',
    items: [
      {
        text: 'A robot for a family who can’t afford one',
        cost: '$69',
        iconName: 'Bot',
      },
      {
        text: 'A workshop for kids who’ve never touched robotics',
        cost: '$20',
        iconName: 'Users',
      },
      {
        text: 'A guide that teaches someone their first AI skill',
        cost: 'Free Forever',
        iconName: 'BookOpenText',
      },
      {
        text: 'A community build that brings neighbors together',
        cost: 'Community Kit',
        iconName: 'Hammer',
      },
      {
        text: 'A safer home, a smarter yard, a new opportunity',
        cost: 'Priceless',
        iconName: 'Home',
      },
    ],
    closing: 'Every dollar becomes impact, not profit.',
  },
  realPeople: {
    title: 'Real People. Real Robots. Real Change.',
    subtitle: 'Our robots aren’t built in labs.',
    text: 'They’re built in garages, living rooms, community centers, and small workshops — by people who want to make life better for someone else.',
    quote:
      'We’re proving that robotics doesn’t need to be expensive, complicated, or corporate. It just needs people who care.',
  },
  joinMovement: {
    title: 'Join the Movement',
    subtitle:
      'You don’t need to be an engineer. You don’t need to be a tech expert. You just need to believe that technology should help people.',
    waysToHelp: [
      { label: 'Donate', desc: 'Fund hardware & free guides', iconName: 'Heart' },
      { label: 'Volunteer', desc: 'Host a build or test code', iconName: 'Users' },
      { label: 'Share the Mission', desc: 'Spread word to your neighbors', iconName: 'Share2' },
      { label: 'Learn Robotics', desc: 'Build your first $69 robot', iconName: 'Cpu' },
    ],
    closing: 'Together, we can build a future where robotics is not a luxury — it’s a community tool.',
  },
  footer: {
    title: '420 Robotics.org — Open Source AI Robotics for Everyday People',
    tagline: 'Nonprofit • Donation-Funded • Community-Driven',
    statement: 'Robots should belong to the people — not the corporations.',
  },
  donationPage: {
    headline: 'Help Us Put Robotics Into the Hands of Everyday People',
    subheadline:
      'Most people will never get the chance to touch a robot, build one, or understand how AI works. Not because they don’t care — but because the world made robotics too expensive, too complicated, and too corporate.\n\n420 Robotics exists to change that.',
    missionExplanation:
      'We’re a nonprofit, open-source robotics project powered entirely by people like you. Every robot we build, every guide we publish, every tool we release — it’s all free, open, and made for real people who want to learn and improve their world.\n\nYour donation doesn’t fund a company. It fuels a movement.',
    whyItMattersText:
      'You’re giving someone their first robot. You’re giving a kid their first spark of inspiration. You’re giving a family a safer home. You’re giving a community access to technology they’ve never had before.\n\nMost nonprofits talk about “impact.” We show it.',
    impactNumbers: [
      {
        stat: '1 Robot',
        desc: 'Can monitor a yard, protect a home, or help a senior feel safer.',
      },
      { stat: '$69', desc: 'Puts a full robot into the hands of someone who can’t afford one.' },
      { stat: '$20', desc: 'Funds hardware for a community build.' },
      { stat: '$5', desc: 'Buys batteries and essential parts.' },
      { stat: '100%', desc: 'Of donations go directly into open-source robotics and community programs.' },
      { stat: '0%', desc: 'Goes to profit, ads, or data selling.' },
    ],
    closingSummary: 'Every dollar becomes something real.',
    whereItGoes: [
      {
        category: 'Open-Source Development',
        desc: 'Keeping all code and designs free forever',
        percentage: 35,
        colorClass: 'bg-blue-600',
      },
      {
        category: 'Hardware Assistance',
        desc: 'Giving robots to families who need them',
        percentage: 25,
        colorClass: 'bg-red-600',
      },
      {
        category: 'Community Workshops',
        desc: 'Teaching robotics to everyday people',
        percentage: 15,
        colorClass: 'bg-emerald-600',
      },
      {
        category: 'Education & Guides',
        desc: 'Step-by-step guides for people who don’t “speak tech”',
        percentage: 10,
        colorClass: 'bg-indigo-600',
      },
      {
        category: 'Safety Robotics',
        desc: 'Patrol units, yard robots, and community tools',
        percentage: 10,
        colorClass: 'bg-amber-600',
      },
      {
        category: 'Youth Inspiration',
        desc: 'Showing kids they can build the future',
        percentage: 5,
        colorClass: 'bg-purple-600',
      },
    ],
    createsAccess:
      'Most people think robotics is out of reach. Your support proves them wrong. You’re helping build a world where robotics is not a luxury — it’s a community tool.',
    finalClose:
      'Your donation doesn’t just support robotics. It supports people, communities, and the belief that technology should belong to everyone — not just corporations.\n\nIf you believe in open knowledge, community innovation, and a future where everyday people can build and use robots, your support means everything.\n\nThank you for helping us build a world where technology and engineering innovation is truly for everyone.',
  },
};

export const REAL_STORIES: ImpactStory[] = [
  {
    id: 'story-texas-mom',
    title: 'A single mom in Texas',
    subtitle: 'Who uses a patrol robot to feel safer at night.',
    category: 'safety',
    story:
      'Living near an unlit alleyway, Elena built the open-source 420-Watch patrol robot using her old smartphone and $40 in hardware. It alerts her phone to unusual motion and gives her peace of mind.',
    robotUsed: '420-Watch Yard Patrol',
    hardwareCost: '$42 total cost',
    location: 'Houston, TX',
    imageUrl:
      'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'story-veteran',
    title: 'A retired veteran',
    subtitle: 'Who learns robotics for the first time and builds a unit for his neighborhood.',
    category: 'community',
    story:
      'Marcus had never coded before. Using 420 Robotics’ plain-English guides and free AI tools, he assembled a neighborhood solar monitoring rover that helps seniors carry mail from the curb.',
    robotUsed: '420-Rover Community Helper',
    hardwareCost: '$69 total cost',
    location: 'Toledo, OH',
    imageUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'story-12yo-kid',
    title: 'A 12-year-old kid',
    subtitle: 'Who builds a robot from a phone and decides he wants to be an engineer.',
    category: 'education',
    story:
      'Jayden attended a free community build workshop funded by $20 donor packages. He turned an old Android camera into an obstacle-avoiding bot and won his school’s science showcase.',
    robotUsed: '420-Spark Mini Rover',
    hardwareCost: '$20 kit',
    location: 'Detroit, MI',
    imageUrl:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'story-community-center',
    title: 'A small community center',
    subtitle: 'That teaches robotics using our free guides and donated hardware.',
    category: 'education',
    story:
      'With 10 donated $69 robot kits, a Southside community center launched an after-school AI workshop where 40 teenagers learn computer vision without tuition fees.',
    robotUsed: '420-Workshop Fleet',
    hardwareCost: '10x Donated Kits',
    location: 'Chicago, IL',
    imageUrl:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80',
  },
];

export const OPEN_SOURCE_ROBOTS: OpenSourceRobotProject[] = [
  {
    id: 'robot-420-watch',
    name: '420-Watch Yard Patrol',
    tagline: '$69 Solar-Powered Yard & Driveway Monitor',
    estimatedCost: '$69',
    buildTime: '3 hours',
    difficulty: 'Beginner',
    category: 'safety',
    partsList: [
      'Old smartphone or GoPro camera',
      'ESP32 / Raspberry Pi Zero W',
      'Solar trickle charger panel',
      '2x 12V DC gearhead motors',
      'PVC pipe frame & 4x rubber wheels',
    ],
    description:
      'A rugged, weather-resistant yard monitor that sends motion alerts and live video to your phone. Operates on solar trickle charging and requires no subscriptions.',
    imageUrl:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'robot-420-assist',
    name: '420-Assist Senior Helper',
    tagline: 'Accessible Kitchen & Shelf Assistive Arm',
    estimatedCost: '$45',
    buildTime: '2.5 hours',
    difficulty: 'Beginner',
    category: 'assistive',
    partsList: [
      'Standard servo motors (4x MG996R)',
      '3D-printed or wood-cut gripper claw',
      'Arduino Uno or ESP8266 board',
      'Voice control button or phone app Bluetooth',
    ],
    description:
      'Designed for seniors or individuals with limited mobility. Helps retrieve light items from shelves or hold utensils steady on kitchen countertops.',
    imageUrl:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'robot-420-spark',
    name: '420-Spark Youth Kit',
    tagline: '$20 Phone-Powered Starter Robot for Kids',
    estimatedCost: '$20',
    buildTime: '1 hour',
    difficulty: 'Beginner',
    category: 'education',
    partsList: [
      'Cardboard or laser-cut acrylic chassis',
      '2x TT hobby motors with wheels',
      'L298N motor driver module',
      '4x AA battery holder',
      'Any used smartphone for camera & brain',
    ],
    description:
      'The ultimate beginner robotics experience. Your phone clips onto the rover to act as the camera eyes and AI brain using our free open-source app.',
    imageUrl:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'robot-420-hub',
    name: '420-Community Bench',
    tagline: 'Open-Source Robotics Testing Bench',
    estimatedCost: '$110',
    buildTime: '4 hours',
    difficulty: 'Intermediate',
    category: 'environment',
    partsList: [
      'Recycled wood workbench frame',
      'USB oscilloscope & multimeter',
      'Solar voltage regulator testing dock',
      'Open-source soldering station',
    ],
    description:
      'A blueprint for community centers and neighborhood garages to build a shared testing and repair station for open-source AI robotics.',
    imageUrl:
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'robot-420-sentinel',
    name: '420-Sentinel AI Heavy Patrol',
    tagline: 'Dual-Track All-Terrain Autonomous Guard',
    estimatedCost: '$189',
    buildTime: '6 hours',
    difficulty: 'Advanced',
    category: 'safety',
    partsList: [
      'High-torque dual-track tank chassis',
      'Raspberry Pi 4 (4GB) with AI Coral Accelerator',
      'Dual 1080p PTZ Night-Vision cameras',
      'LiFePO4 high-capacity battery bank',
      'Long-range 900MHz telemetry module',
    ],
    description:
      'An advanced, heavy-duty autonomous patrol unit capable of traversing steep inclines, gravel, and mud while processing local object detection and acoustic alerts.',
    imageUrl:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
  },
];

export const AI_STUDIO_SUGGESTED_PROMPTS = [
  'A solar-powered yard patrol robot made from GoPro and PVC pipes in a warm sunset backyard',
  'An assistive robotic kitchen gripper helping a senior citizen pour tea safely',
  'A group of diverse teenagers in a community workshop assembling a $20 open-source rover',
  'A sleek, futuristic open-source community rover with red, white, and blue 420 Robotics triskelion emblem',
  'Technical blueprint schematic of a phone-controlled robotic rover with labeled components',
];
