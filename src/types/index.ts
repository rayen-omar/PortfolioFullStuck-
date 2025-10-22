// Types pour les projets
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: 'web' | 'mobile' | 'desktop' | 'other';
  createdAt: string;
}

// Types pour les compétences
export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: 'frontend' | 'backend' | 'devops' | 'tools' | 'other';
  icon?: string;
}

// Types pour l'expérience professionnelle
export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

// Types pour les certifications
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

// Types pour les données de contact
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Types pour les liens sociaux
export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// Types pour les métadonnées SEO
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
}
