export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  tech: string[];
  features: string[];
  overview: string[];
  challenges: string[];
  learnings: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  screenshots?: string[]; // ✅ added
}

export const projects: Project[] = [
  {
    slug: 'sp-gpt',
    title: 'SP-GPT – AI Academic Assistant',
    subtitle: 'Empowering students with AI-driven academic support',
    shortDescription:
      'AI-powered academic platform helping students with study materials, YouTube recommendations, quizzes, and chatbot support.',
    description:
      'SP-GPT is an innovative academic platform designed to revolutionize how students learn. It leverages artificial intelligence to provide personalized study materials, curated YouTube learning resources, interactive quizzes, and an intelligent chatbot that answers academic questions in real-time.',
    
    imageUrl: '/projects/sp-gpt-preview.jpg',

    overview: [
      'SP-GPT addresses the challenge of information overload...',
      'The platform integrates Google\'s Gemini API...',
      'Built with a modern tech stack using React...',
    ],

    tech: ['React', 'Node.js', 'Express.js', 'Gemini API', 'MongoDB', 'TailwindCSS', 'JavaScript'],

    features: [
      'AI-powered chatbot for academic questions',
      'YouTube recommendations',
      'Interactive quizzes',
      'Study material upload',
      'Personalized learning',
      'Real-time feedback',
    ],

    challenges: [
      'Integrating multiple APIs',
      'Accurate chatbot responses',
      'Performance optimization',
      'Data security',
    ],

    learnings: [
      'AI/ML integration',
      'Scalable backend design',
      'User-centric UI',
      'React state management',
    ],

    liveUrl: 'https://sp-gpt.example.com',
    githubUrl: 'https://github.com/devansh/sp-gpt',
  },

  {
    slug: 'keepmefit-app',
    title: 'KeepMeFit Fitness Web App',
    subtitle: 'Interactive fitness platform with real-time tracking and social engagement',

    shortDescription:
      'Designed and developed a fitness web app with activity tracking, workouts, challenges, and a functional community system.',

    description:
      'KeepMeFit is a modern fitness web application focused on usability, real-time feedback, and interactive user engagement using HMI principles.',

    overview: [
      'Designed to solve poor navigation and low engagement in fitness apps.',
      'Includes Dashboard, Workouts, Challenges, Community, Profile, and Analytics.',
      'Implements real-time interactions like posts, likes, and comments.',
    ],

    tech: [
      'Figma',
      'UI/UX Design',
      'Color Theory',
      'Visual Design',
    ],

    features: [
      'Real-time fitness dashboard',
      'Workout tracking with progress',
      'Challenges and streak system',
      'Functional community (post, like, comment)',
      'User profile system',
      'Health analytics visualization',
    ],

    challenges: [
      'UI consistency across pages',
      'Frontend-only interactivity without backend',
      'Efficient state handling',
      'Responsiveness issues',
    ],

    learnings: [
      'HMI principles in real apps',
      'React state handling',
      'UI consistency',
      'Dynamic UI updates',
    ],

    imageUrl: '/projects/keepmefit-1.png',

    // ✅ YOUR 5 IMAGES HERE
    screenshots: [
      '/projects/keepmefit-1.png',
      '/projects/keepmefit-2.png',
      '/projects/keepmefit-3.png',
      '/projects/keepmefit-4.png',
      '/projects/keepmefit-5.png',
    ],
  },

  {
    slug: 'food-delivery-system',
    title: 'Food Delivery System (MERN)',
    subtitle: 'Full-stack platform with real-time order tracking',

    shortDescription:
      'Full-stack food delivery platform with authentication, Stripe payments, and real-time tracking.',

    description:
      'A complete MERN stack application for ordering food with real-time updates and secure payments.',

    overview: [
      'Connects customers with restaurants.',
      'Uses Socket.io for real-time tracking.',
      'Includes authentication and payment system.',
    ],

    tech: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'Stripe API',
      'Socket.io',
    ],

    features: [
      'Authentication system',
      'Order tracking',
      'Payment integration',
      'Restaurant dashboard',
    ],

    challenges: [
      'Real-time system handling',
      'Payment security',
      'Database optimization',
    ],

    learnings: [
      'Full-stack integration',
      'Real-time architecture',
      'Payment workflows',
    ],

    liveUrl: 'https://food-delivery.example.com',
    githubUrl: 'https://github.com/devansh/food-delivery-system',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}