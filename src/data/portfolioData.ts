import type {
  PersonalInfo,
  Skill,
  Experience,
  SelectedWork,
  Project,
  Education,
  Certification,
  NavItem,
} from '../types/portfolio';

export const navItems: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'selected-work', label: 'Selected Work', href: '#selected-work' },
  { id: 'skills', label: 'Tech Stack', href: '#skills' },
  // { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
  // { id: 'projects', label: 'Personal Projects', href: '#projects' }, // Commented out until personal projects are ready
];

export const personalInfo: PersonalInfo = {
  name: 'Saif', // Actual name
  role: 'Backend Developer',
  tagline: 'Building reliable, scalable, and maintainable backend systems.',
  bio: [
    'I’m a passionate Backend Developer focused on building reliable, scalable, and maintainable backend systems',
    // 'At Fancall, a fast-growing startup, I’ve worked on real-world backend challenges across payment processing, call booking, real-time communication, database performance, and asynchronous workflows. I’ve worked with technologies including Redis, RabbitMQ, Socket.IO, Docker, and AWS, while contributing to a modular backend architecture.',
    'I enjoy solving complex backend problems, improving system reliability and performance, and writing clean, maintainable code that can evolve with a growing product.',
  ],
  location: 'India (Open to Remote)',
  email: 'shaikhsaifuddin0703@gmail.com',
  githubUrl: 'https://github.com/saiff07',
  linkedinUrl: 'https://www.linkedin.com/in/saifuddin-shaikh/',
  resumeUrl: '/resume.pdf',
  availabilityStatus: 'Backend Developer @ Fancall Pvt. Ltd. · Open for Opportunities',
  capabilities: [
    {
      title: 'Backend Engineering',
      description: 'Node.js, TypeScript, REST APIs, and core backend application development.',
      technologies: ['Node.js', 'TypeScript', 'Express', 'REST APIs'],
    },
    {
      title: 'Production Systems',
      description:
        'Experience solving real-world production challenges at a fast-growing startup.',
      technologies: ['Turborepo', 'Docker', 'AWS EC2', 'Nginx'],
    },
    {
      title: 'Real-time Systems',
      description: 'Socket-based communication and call-related backend functionality.',
      technologies: ['Socket.IO', 'WebSockets', 'Node.js', 'Events'],
    },
    {
      title: 'Performance & Reliability',
      description:
        'Payment reliability, query optimization, and asynchronous queue processing.',
      technologies: ['Redis', 'RabbitMQ', 'PostgreSQL', 'MongoDB'],
    },
  ],
};

export const selectedWorkData: SelectedWork[] = [
  {
    id: 'work-1',
    title: 'Payment Gateway Webhook Reliability',
    subtitle: 'Redesigned webhook handling to prevent payment state inconsistencies',
    problem:
      'Ensuring reliable synchronization between payment events and application transaction state across different webhook scenarios and edge cases.',
    solution:
      'Redesigned payment webhook handling and state verification flow to enforce strict transaction state consistency and idempotent webhook processing.',
    impact:
      'Improved payment-state consistency and reliability across webhook-driven transaction flows.',
    technologies: ['Node.js', 'TypeScript', 'Payment Webhooks', 'REST APIs'],
  },
  {
    id: 'work-2',
    title: 'Call Booking & Queue Processing',
    subtitle: 'Asynchronous queue-based processing for call workflows',
    problem:
      'Improving the reliability of call-booking workflows required more robust handling of asynchronous background processing and queue-based operations.',
    solution:
      'Improved call-booking reliability by introducing structured asynchronous processing with RabbitMQ and P-Queue.',
    impact:
      'Decoupled synchronous request handling from background tasks, improving execution reliability for booking operations.',
    technologies: ['RabbitMQ', 'Node.js', 'Redis', 'Queues'],
  },
  {
    id: 'work-3',
    title: 'Database Query Optimization',
    subtitle: 'Refactoring complex queries to improve response performance',
    problem:
      'Optimizing complex database queries and reducing unnecessary processing overhead to improve backend API performance.',
    solution:
      'Refactored complex database queries, optimized indexing strategies, and reduced unnecessary data fetching across high-volume endpoints.',
    impact:
      'Reduced processing overhead and improved backend response performance across critical endpoints.',
    technologies: ['PostgreSQL', 'MongoDB', 'SQL', 'Database Indexing'],
  },
  {
    id: 'work-4',
    title: 'Real-time Socket Layer Rebuild',
    subtitle: 'Rebuilding real-time communication for call stability',
    problem:
      'Ensuring reliable real-time call communication across connectivity and event synchronization scenarios.',
    solution:
      'Rebuilt the Socket.IO communication layer to improve connection handling, event synchronization, and real-time interaction reliability.',
    impact:
      'Improved the stability and responsiveness of real-time interactions during user calls.',
    technologies: ['Socket.IO', 'Node.js', 'WebSockets', 'Real-time'],
  },
  {
    id: 'work-5',
    title: 'Authentication & OAuth 2.0 Integration',
    subtitle: 'User registration, login, token auth, and OAuth 2.0',
    problem:
      'Required secure, extensible user registration, login, and third-party identity verification.',
    solution:
      'Implemented authentication flows including registration, login, token-based authentication (JWT), and OAuth 2.0 integration.',
    impact:
      'Provided secure user onboarding and identity authorization across application services.',
    technologies: ['Node.js', 'JWT', 'OAuth 2.0', 'Security'],
  },
  {
    id: 'work-6',
    title: 'Modular Monorepo Architecture',
    subtitle: 'Organizing backend services with Turborepo',
    problem:
      'Managing growing backend services required clean separation of concerns and shared module modularity.',
    solution:
      'Worked within a modular backend architecture organized as a Turborepo monorepo for maintainable code structure.',
    impact:
      'Streamlined shared package dependencies and improved code maintainability across backend modules.',
    technologies: ['Turborepo', 'TypeScript', 'Node.js', 'Monorepo'],
  },
];

export const experienceData: Experience[] = [
  {
    id: 'exp-1',
    role: 'Backend Developer',
    company: 'Fancall Pvt. Ltd.',
    companyType: 'Product-based Startup',
    location: 'India',
    period: '2024 - 2025',
    type: 'Full-time',
    description:
      'Building and maintaining core backend services, APIs, payment integrations, real-time communications, and background processing systems for a fast-growing startup product.',
    highlights: [
      'Developed and maintained production backend APIs using Node.js and TypeScript within a Turborepo modular monorepo architecture.',
      'Redesigned payment gateway webhook handling to improve payment-state consistency and reliability across transaction flows..',
      'Improved the call-booking workflow by implementing reliable queue-based processing using RabbitMQ and Redis for asynchronous operations.',
      'Rebuilt the real-time socket communication layer using Socket.IO to address call-related issues and improve real-time interaction reliability.',
      'Refactored complex database queries in PostgreSQL and MongoDB to reduce unnecessary processing overhead and improve backend response performance.',
      'Implemented authentication and authorization flows, including user registration, login, JWT token-based authentication, and OAuth 2.0 integration.',
      'Deployed and maintained cloud services and server infrastructure using Docker, Nginx, AWS S3, AWS EC2, AWS CloudTrail, AWS Athena, and PuTTY.',
    ],
    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'RabbitMQ',
      'Socket.IO',
      'Docker',
      'Nginx',
      'AWS',
      'Turborepo',
    ],
  },
  {
    id: 'exp-2',
    role: 'Backend Developer',
    company: 'Infoware India',
    companyType: 'Internship',
    location: 'Ahmedabad, India',
    period: '2023 - 2024',
    type: 'Internship',
    description:
      'Developed backend features for alumni networking and parking lot management applications.',
    highlights: [
      'Developed backend features for alumni networking and parking lot management applications using Node.js and Sequelize ORM.',
      'Implemented a billing system to manage payments and generate invoices efficiently.',
      'Integrated TypeScript to improve code quality and enforce type safety.',
      'Ensured code reliability by writing unit tests with Mocha and Chai.',
    ],
    technologies: [
      'Node.js',
      'TypeScript',
      'Sequelize',
      'MySQL',
      'Mocha',
      'Chai',
    ],
  },
];

export const skillsData: Skill[] = [
  // BACKEND
  { name: 'Node.js', category: 'backend', highlighted: true },
  { name: 'TypeScript', category: 'backend', highlighted: true },
  { name: 'Express', category: 'backend', highlighted: true },
  { name: 'REST APIs', category: 'backend', highlighted: true },
  { name: 'Socket.IO', category: 'backend', highlighted: true },

  // DATABASES / DATA
  { name: 'PostgreSQL', category: 'databases', highlighted: true },
  { name: 'MongoDB', category: 'databases', highlighted: true },
  { name: 'MySQL', category: 'databases', highlighted: true },
  { name: 'Redis', category: 'databases', highlighted: true },

  // MESSAGING / BACKGROUND PROCESSING
  { name: 'RabbitMQ', category: 'messaging', highlighted: true },
  { name: 'Redis (Queues/Caching)', category: 'messaging', highlighted: true },
  { name: 'Cron Jobs', category: 'messaging', highlighted: true },

  // AUTHENTICATION
  { name: 'OAuth 2.0', category: 'auth', highlighted: true },
  { name: 'Authentication & Authorization', category: 'auth', highlighted: true },
  { name: 'JWT (JSON Web Tokens)', category: 'auth', highlighted: true },

  // AWS / CLOUD
  { name: 'AWS S3', category: 'cloud', highlighted: true },
  { name: 'AWS EC2', category: 'cloud', highlighted: true },
  { name: 'AWS CloudTrail', category: 'cloud' },
  { name: 'AWS Athena', category: 'cloud' },

  // DEVOPS / INFRASTRUCTURE
  { name: 'Docker', category: 'devops', highlighted: true },
  { name: 'Nginx', category: 'devops', highlighted: true },
  { name: 'PuTTY / SSH', category: 'devops' },

  // DEVELOPMENT TOOLS
  { name: 'Git', category: 'tools', highlighted: true },
  { name: 'GitHub', category: 'tools', highlighted: true },
  { name: 'Turborepo', category: 'tools', highlighted: true },
];

export const educationData: Education[] = [
  {
    id: 'edu-1',
    degree: 'B.E in Information and Communication Technology',
    field: 'Information and Communication Technology',
    institution: 'L.J Institute of Engineering and Technology',
    period: '2020 - 2024',
    location: 'India',
    coursesOrHighlights: [
      'Data Structures & Algorithms',
      'Database Management Systems (DBMS)',
      'Computer Networks & Web Engineering',
      'Operating Systems & System Architecture',
      'Microprocessor & Microcontroller',
      'Object Oriented Programming(OOP)'
    ],
  },
];

export const certificationsData: Certification[] = [];

// KEPT PRESERVED FOR FUTURE PERSONAL PROJECTS WHEN READY
export const projectsData: Project[] = [];
