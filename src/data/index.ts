import { Project, Skill, Experience, Certification, SocialLink } from '@/types';

// Données des projets
export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'Plateforme E-commerce Full Stack',
    description: 'Application e-commerce complète avec panier, paiement et gestion admin',
    longDescription: 'Développement d\'une plateforme e-commerce moderne avec toutes les fonctionnalités essentielles : catalogue produits, panier d\'achat, système de paiement sécurisé, gestion des commandes, et interface d\'administration complète.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    image: '/images/projects/ecommerce.jpg',
    githubUrl: 'https://github.com/votre-username/ecommerce-platform',
    liveUrl: 'https://ecommerce-demo.vercel.app',
    featured: true,
    category: 'web',
    createdAt: '2024-01-15'
  },
  {
    id: 'task-management',
    title: 'Application de Gestion de Tâches',
    description: 'Outil de collaboration en équipe avec gestion des projets',
    longDescription: 'Application web de gestion de projets avec fonctionnalités avancées : création de tâches, assignation d\'équipe, suivi du temps, rapports de productivité, et notifications en temps réel.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Material-UI'],
    image: '/images/projects/task-management.jpg',
    githubUrl: 'https://github.com/votre-username/task-management',
    liveUrl: 'https://taskmanager-demo.netlify.app',
    featured: true,
    category: 'web',
    createdAt: '2023-11-20'
  },
  {
    id: 'weather-app',
    title: 'Application Météo Mobile',
    description: 'App mobile avec prévisions météo et géolocalisation',
    longDescription: 'Application mobile développée avec React Native offrant des prévisions météo précises, géolocalisation automatique, alertes météo, et interface intuitive.',
    technologies: ['React Native', 'TypeScript', 'OpenWeather API', 'Redux Toolkit'],
    image: '/images/projects/weather-app.jpg',
    githubUrl: 'https://github.com/votre-username/weather-app',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.weatherapp',
    featured: false,
    category: 'mobile',
    createdAt: '2023-09-10'
  },
  {
    id: 'portfolio-cms',
    title: 'CMS Portfolio Personnalisé',
    description: 'Système de gestion de contenu pour portfolios créatifs',
    longDescription: 'CMS développé sur mesure pour les créatifs, permettant la gestion facile de portfolios avec galerie d\'images, blog intégré, et interface d\'administration intuitive.',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Cloudinary', 'NextAuth.js'],
    image: '/images/projects/portfolio-cms.jpg',
    githubUrl: 'https://github.com/votre-username/portfolio-cms',
    liveUrl: 'https://portfolio-cms-demo.vercel.app',
    featured: true,
    category: 'web',
    createdAt: '2023-12-05'
  },
  {
    id: 'chat-app',
    title: 'Application de Chat en Temps Réel',
    description: 'Chat moderne avec fonctionnalités avancées',
    longDescription: 'Application de messagerie instantanée avec salons de chat, partage de fichiers, messages vocaux, et chiffrement end-to-end.',
    technologies: ['React', 'Node.js', 'Socket.io', 'Express', 'JWT'],
    image: '/images/projects/chat-app.jpg',
    githubUrl: 'https://github.com/votre-username/chat-app',
    liveUrl: 'https://chat-demo.herokuapp.com',
    featured: false,
    category: 'web',
    createdAt: '2023-08-15'
  },
  {
    id: 'expense-tracker',
    title: 'Gestionnaire de Dépenses',
    description: 'App de suivi des finances personnelles',
    longDescription: 'Application web pour la gestion des finances personnelles avec catégorisation automatique, graphiques de dépenses, et rapports détaillés.',
    technologies: ['Vue.js', 'Node.js', 'MySQL', 'Chart.js', 'Bootstrap'],
    image: '/images/projects/expense-tracker.jpg',
    githubUrl: 'https://github.com/votre-username/expense-tracker',
    liveUrl: 'https://expense-tracker-demo.vercel.app',
    featured: false,
    category: 'web',
    createdAt: '2023-07-22'
  }
];

// Compétences techniques
export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 'expert', category: 'frontend', icon: 'react' },
  { name: 'Next.js', level: 'expert', category: 'frontend', icon: 'nextjs' },
  { name: 'TypeScript', level: 'advanced', category: 'frontend', icon: 'typescript' },
  { name: 'JavaScript', level: 'expert', category: 'frontend', icon: 'javascript' },
  { name: 'HTML5', level: 'expert', category: 'frontend', icon: 'html5' },
  { name: 'CSS3', level: 'expert', category: 'frontend', icon: 'css3' },
  { name: 'Tailwind CSS', level: 'advanced', category: 'frontend', icon: 'tailwind' },
  { name: 'Sass/SCSS', level: 'advanced', category: 'frontend', icon: 'sass' },
  { name: 'Vue.js', level: 'intermediate', category: 'frontend', icon: 'vue' },
  { name: 'React Native', level: 'intermediate', category: 'frontend', icon: 'react' },
  
  // Backend
  { name: 'Node.js', level: 'advanced', category: 'backend', icon: 'nodejs' },
  { name: 'Express.js', level: 'advanced', category: 'backend', icon: 'express' },
  { name: 'Python', level: 'intermediate', category: 'backend', icon: 'python' },
  { name: 'PHP', level: 'intermediate', category: 'backend', icon: 'php' },
  { name: 'REST APIs', level: 'expert', category: 'backend', icon: 'api' },
  { name: 'GraphQL', level: 'intermediate', category: 'backend', icon: 'graphql' },
  
  // Bases de données
  { name: 'PostgreSQL', level: 'advanced', category: 'backend', icon: 'postgresql' },
  { name: 'MongoDB', level: 'advanced', category: 'backend', icon: 'mongodb' },
  { name: 'MySQL', level: 'intermediate', category: 'backend', icon: 'mysql' },
  { name: 'Redis', level: 'intermediate', category: 'backend', icon: 'redis' },
  
  // DevOps & Outils
  { name: 'Docker', level: 'intermediate', category: 'devops', icon: 'docker' },
  { name: 'AWS', level: 'intermediate', category: 'devops', icon: 'aws' },
  { name: 'Vercel', level: 'advanced', category: 'devops', icon: 'vercel' },
  { name: 'Netlify', level: 'advanced', category: 'devops', icon: 'netlify' },
  { name: 'Git', level: 'expert', category: 'tools', icon: 'git' },
  { name: 'GitHub', level: 'expert', category: 'tools', icon: 'github' },
  { name: 'VS Code', level: 'expert', category: 'tools', icon: 'vscode' },
  { name: 'Figma', level: 'intermediate', category: 'tools', icon: 'figma' }
];

// Expérience professionnelle
export const experiences: Experience[] = [
  {
    id: 'senior-dev-2023',
    company: 'TechCorp Solutions',
    position: 'Développeur Full Stack Senior',
    duration: '2022 - Présent',
    description: 'Développement d\'applications web complexes et leadership technique d\'une équipe de 5 développeurs.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    achievements: [
      'Amélioration des performances de 40% sur l\'application principale',
      'Mise en place d\'une architecture microservices',
      'Formation et mentorat de 3 développeurs juniors'
    ]
  },
  {
    id: 'fullstack-dev-2021',
    company: 'Digital Innovations',
    position: 'Développeur Full Stack',
    duration: '2020 - 2022',
    description: 'Développement d\'applications web et mobile pour des clients variés.',
    technologies: ['Vue.js', 'Express.js', 'MongoDB', 'React Native'],
    achievements: [
      'Développement de 15+ applications web',
      'Création d\'une API REST utilisée par 10,000+ utilisateurs',
      'Réduction des bugs de production de 60%'
    ]
  },
  {
    id: 'frontend-dev-2019',
    company: 'WebStudio Pro',
    position: 'Développeur Frontend',
    duration: '2019 - 2020',
    description: 'Spécialisation dans le développement d\'interfaces utilisateur modernes et responsives.',
    technologies: ['React', 'TypeScript', 'Sass', 'Webpack'],
    achievements: [
      'Création de composants réutilisables utilisés dans 20+ projets',
      'Amélioration de l\'accessibilité web (WCAG 2.1 AA)',
      'Optimisation des performances frontend'
    ]
  }
];

// Certifications
export const certifications: Certification[] = [
  {
    id: 'aws-certified',
    name: 'AWS Certified Developer - Associate',
    issuer: 'Amazon Web Services',
    date: '2023-06-15',
    credentialId: 'AWS-DEV-123456',
    url: 'https://aws.amazon.com/verification'
  },
  {
    id: 'react-certified',
    name: 'React Developer Certification',
    issuer: 'Meta',
    date: '2023-03-20',
    credentialId: 'META-REACT-789012',
    url: 'https://www.meta.com/certifications'
  },
  {
    id: 'typescript-certified',
    name: 'TypeScript Fundamentals',
    issuer: 'Microsoft',
    date: '2022-11-10',
    url: 'https://learn.microsoft.com/certifications'
  }
];

// Liens sociaux
export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/votre-username',
    icon: 'github'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/votre-profil',
    icon: 'linkedin'
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/votre-handle',
    icon: 'twitter'
  },
  {
    name: 'Email',
    url: 'mailto:votre.email@example.com',
    icon: 'mail'
  }
];

// Informations personnelles
export const personalInfo = {
  name: 'Alexandre Dubois',
  title: 'Développeur Full Stack',
  subtitle: 'Passionné par la création d\'expériences web exceptionnelles',
  bio: 'Développeur full stack avec 5+ années d\'expérience dans la création d\'applications web modernes et performantes. Passionné par les nouvelles technologies et toujours en quête d\'apprentissage continu.',
  location: 'Paris, France',
  email: 'alexandre.dubois@example.com',
  phone: '+33 6 12 34 56 78',
  resumeUrl: '/documents/cv-alexandre-dubois.pdf',
  avatar: '/images/profile/avatar.jpg'
};
