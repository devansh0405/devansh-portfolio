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
}

export const projects: Project[] = [
  {
    slug: 'sp-gpt',
    title: 'SP-GPT – AI Academic Assistant',
    subtitle: 'Empowering students with AI-driven academic support',
    shortDescription:
      'AI-powered academic platform helping students with study materials, YouTube recommendations, quizzes, and chatbot support.',
    description:
      'SP-GPT is an innovative academic platform designed to revolutionize how students learn. It leverages artificial intelligence to provide personalized study materials, curated YouTube learning resources, interactive quizzes, and an intelligent chatbot that answers academic questions in real-time. The platform aims to make quality education more accessible and engaging for students of all levels.',
    imageUrl: '/projects/sp-gpt-preview.jpg',
    overview: [
      'SP-GPT addresses the challenge of information overload and scattered learning resources by providing a centralized, AI-powered platform. Students often struggle to find quality study materials and personalized learning paths. Our solution aggregates multiple resources and uses AI to recommend the most relevant content for each student\'s learning goals.',
      'The platform integrates Google\'s Gemini API to power intelligent responses and recommendations. Users can upload study materials, ask questions, receive YouTube video recommendations, take interactive quizzes, and get instant feedback. The chatbot learns from user interactions to provide increasingly personalized assistance.',
      'Built with a modern tech stack using React for the frontend and Node.js for the backend, SP-GPT provides a seamless, responsive experience across all devices. The platform prioritizes user engagement through intuitive interfaces and real-time feedback mechanisms.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'Gemini API', 'MongoDB', 'TailwindCSS', 'JavaScript'],
    features: [
      'AI-powered chatbot for academic questions',
      'YouTube resource recommendations based on topics',
      'Interactive quiz generation and grading',
      'Study material upload and organization',
      'Personalized learning paths',
      'Real-time feedback and progress tracking',
      'Responsive design for mobile and desktop',
    ],
    challenges: [
      'Integrating multiple APIs with different rate limits and authentication mechanisms',
      'Implementing an intelligent chatbot that understands academic context accurately',
      'Optimizing performance with large volumes of educational content',
      'Ensuring data privacy and security for student information',
    ],
    learnings: [
      'Deep understanding of AI/ML integration and API orchestration',
      'Best practices for building scalable backend systems',
      'User-centric design principles for educational platforms',
      'Managing complex state in React applications for real-time features',
      'Importance of user feedback loops in product development',
    ],
    liveUrl: 'https://sp-gpt.example.com',
    githubUrl: 'https://github.com/devansh/sp-gpt',
  },
  {
    slug: 'mcdelivery-redesign',
    title: 'McDelivery App UI/UX Redesign',
    subtitle: 'Modern redesign focused on user experience and accessibility',
    shortDescription:
      'Redesigned McDelivery mobile app using Material Design with improved navigation and accessibility.',
    description:
      'This project involved a comprehensive UI/UX redesign of the McDelivery mobile application. The goal was to modernize the interface, improve user navigation, and enhance accessibility for all users. The redesign leverages Material Design principles and modern UI/UX best practices to create an intuitive and visually appealing experience.',
    overview: [
      'The original McDelivery app had navigational challenges and inconsistent design patterns that hindered user experience. Through extensive user research and competitive analysis, we identified key pain points in the ordering flow, menu browsing, and payment process.',
      'Our redesign focused on simplifying the navigation structure, implementing a cleaner visual hierarchy, and introducing micro-interactions that provide better feedback. The new design uses Material Design 3 principles with a modern color palette and improved typography.',
      'We created high-fidelity mockups and interactive prototypes in Figma, tested them with user groups, and iterated based on feedback. The redesign emphasizes accessibility, ensuring the app is usable by everyone, including those with visual or motor impairments.',
    ],
    tech: ['Figma', 'Material Design 3', 'Prototyping', 'User Research', 'Adobe XD'],
    features: [
      'Streamlined ordering flow with reduced steps',
      'Improved menu browsing with better categorization',
      'Enhanced search and filtering capabilities',
      'Dark mode support',
      'Accessibility features (WCAG compliant)',
      'Micro-interactions and smooth animations',
      'Redesigned payment interface',
    ],
    challenges: [
      'Balancing modernization with brand consistency',
      'Conducting effective user research and usability testing',
      'Implementing accessibility features while maintaining aesthetics',
      'Designing for various device sizes and orientations',
    ],
    learnings: [
      'User research methodologies and conducting effective interviews',
      'Prototyping and interactive design techniques',
      'Accessibility standards and inclusive design principles',
      'Stakeholder management and presenting design recommendations',
      'Importance of iterative design and user feedback',
    ],
    imageUrl: '/projects/mcdelivery-preview.jpg',
  },
  {
    slug: 'food-delivery-system',
    title: 'Food Delivery System (MERN)',
    subtitle: 'Full-stack platform with real-time order tracking',
    shortDescription:
      'Full-stack food delivery platform with authentication, Stripe payments, and real-time order tracking.',
    description:
      'This is a complete full-stack food delivery application built using the MERN stack. The platform allows users to browse restaurants, place orders, make secure payments through Stripe, and track orders in real-time. Restaurant owners can manage their menu and view incoming orders, while admins oversee the entire platform.',
    overview: [
      'The Food Delivery System is designed to connect customers with restaurants seamlessly. It addresses the need for a reliable, user-friendly food delivery platform that handles complex interactions between multiple user types (customers, restaurant owners, delivery partners, and admins).',
      'The platform features a robust backend built with Node.js and Express, a responsive React frontend, and MongoDB for data persistence. Real-time updates are powered by Socket.io, allowing customers to track their orders and restaurants to receive new orders instantly.',
      'Security is a top priority, with JWT-based authentication, encrypted passwords, and secure payment processing through Stripe. The application is fully responsive and optimized for both desktop and mobile devices.',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Stripe API', 'Socket.io', 'JWT', 'TailwindCSS'],
    features: [
      'User authentication and authorization',
      'Restaurant browsing and filtering',
      'Shopping cart and order management',
      'Secure Stripe payment integration',
      'Real-time order tracking with Socket.io',
      'Order history and reviews',
      'Restaurant dashboard for order management',
      'Admin panel for platform management',
      'Delivery partner tracking',
      'Push notifications',
    ],
    challenges: [
      'Implementing real-time features with Socket.io across multiple user types',
      'Secure payment processing and handling transactions',
      'Optimizing database queries for performance with large datasets',
      'Managing complex state across different user roles',
      'Handling concurrent orders and order status updates',
    ],
    learnings: [
      'Full-stack development and integrating multiple technologies',
      'Real-time communication patterns and Socket.io implementation',
      'Payment gateway integration and security best practices',
      'Database design and optimization for scalability',
      'Handling complex business logic across user roles',
      'Deployment strategies and production considerations',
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
