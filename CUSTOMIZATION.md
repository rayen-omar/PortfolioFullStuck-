# Instructions de personnalisation

Ce fichier contient toutes les informations nécessaires pour personnaliser votre portfolio.

## 🎯 Personnalisation rapide

### 1. Informations personnelles
Modifiez le fichier `src/data/index.ts` :

```typescript
export const personalInfo = {
  name: 'Votre Nom',                    // Votre nom complet
  title: 'Votre Titre',                 // Ex: "Développeur Full Stack"
  subtitle: 'Votre sous-titre',         // Ex: "Passionné par..."
  bio: 'Votre biographie...',           // Description de vous
  location: 'Votre Ville, Pays',        // Ex: "Paris, France"
  email: 'votre.email@example.com',     // Votre email
  phone: '+33 6 12 34 56 78',          // Votre téléphone
  resumeUrl: '/documents/cv.pdf',      // Chemin vers votre CV
  avatar: '/images/profile/avatar.jpg'  // Chemin vers votre photo
};
```

### 2. Projets
Ajoutez vos projets dans le tableau `projects` :

```typescript
{
  id: 'mon-projet',
  title: 'Nom du Projet',
  description: 'Description courte',
  longDescription: 'Description détaillée...',
  technologies: ['React', 'Node.js', 'MongoDB'],
  image: '/images/projects/mon-projet.jpg',
  githubUrl: 'https://github.com/votre-username/mon-projet',
  liveUrl: 'https://mon-projet.vercel.app',
  featured: true,  // Projet mis en avant
  category: 'web', // 'web', 'mobile', 'desktop', 'other'
  createdAt: '2024-01-15'
}
```

### 3. Compétences
Mettez à jour vos compétences :

```typescript
{
  name: 'React',
  level: 'expert',        // 'beginner', 'intermediate', 'advanced', 'expert'
  category: 'frontend',   // 'frontend', 'backend', 'devops', 'tools'
  icon: 'react'
}
```

### 4. Expérience professionnelle
Ajoutez votre parcours :

```typescript
{
  id: 'mon-poste',
  company: 'Nom de l\'entreprise',
  position: 'Mon poste',
  duration: '2020 - Présent',
  description: 'Description du poste...',
  technologies: ['React', 'TypeScript'],
  achievements: [
    'Réalisation 1',
    'Réalisation 2'
  ]
}
```

## 🎨 Personnalisation avancée

### Couleurs
Modifiez `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        // ... vos couleurs
      }
    }
  }
}
```

### Polices
Changez les polices dans `tailwind.config.js` :

```javascript
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'monospace'],
}
```

### Animations
Personnalisez dans `tailwind.config.js` :

```javascript
animation: {
  'fade-in': 'fadeIn 0.5s ease-in-out',
  'slide-up': 'slideUp 0.5s ease-out',
  // ... vos animations
}
```

## 📱 Images et assets

### Structure des dossiers
```
public/
├── images/
│   ├── profile/
│   │   └── avatar.jpg          # Votre photo de profil
│   ├── projects/
│   │   ├── projet1.jpg         # Images de vos projets
│   │   └── projet2.jpg
│   └── og-image.jpg            # Image pour les réseaux sociaux
├── documents/
│   └── cv.pdf                  # Votre CV
└── favicon.ico                 # Favicon
```

### Formats recommandés
- **Photo de profil** : 400x400px, format carré
- **Images de projets** : 800x600px, format paysage
- **Image OG** : 1200x630px, format paysage
- **Favicon** : 32x32px, format ICO

## 🔗 Liens sociaux

Mettez à jour dans `src/data/index.ts` :

```typescript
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
  // ... autres réseaux
];
```

## 🌐 SEO et métadonnées

### URL du site
Modifiez dans `src/app/layout.tsx` :

```typescript
metadataBase: new URL('https://votre-portfolio.com'),
```

### Métadonnées Open Graph
```typescript
openGraph: {
  title: 'Votre Nom - Votre Titre',
  description: 'Votre description...',
  url: 'https://votre-portfolio.com',
  siteName: 'Votre Portfolio',
  images: [
    {
      url: '/images/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Votre Portfolio',
    },
  ],
}
```

## 📧 Formulaire de contact

### Intégration EmailJS (optionnel)
1. Créez un compte sur [EmailJS](https://www.emailjs.com/)
2. Configurez votre service email
3. Ajoutez vos clés dans `.env.local` :

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=votre_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=votre_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=votre_public_key
```

### Intégration Resend (optionnel)
1. Créez un compte sur [Resend](https://resend.com/)
2. Ajoutez votre clé API :

```env
RESEND_API_KEY=votre_api_key
```

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connectez votre repository GitHub
2. Configurez les variables d'environnement
3. Déployez automatiquement

### Variables d'environnement pour la production
```env
NEXT_PUBLIC_SITE_URL=https://votre-portfolio.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## 📊 Analytics

### Google Analytics
Ajoutez votre ID dans `.env.local` :

```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Vercel Analytics
Activez dans votre dashboard Vercel.

## 🔧 Scripts utiles

```bash
# Développement
npm run dev

# Build
npm run build

# Linting
npm run lint

# Formatage
npm run format

# Vérification TypeScript
npm run type-check
```

## 📝 Checklist de personnalisation

- [ ] Informations personnelles mises à jour
- [ ] Projets ajoutés avec images
- [ ] Compétences personnalisées
- [ ] Expérience professionnelle ajoutée
- [ ] Liens sociaux configurés
- [ ] Images et assets ajoutés
- [ ] Couleurs personnalisées
- [ ] Métadonnées SEO mises à jour
- [ ] Formulaire de contact configuré
- [ ] Variables d'environnement définies
- [ ] Site déployé et testé

## 🆘 Support

Pour toute question :
- Consultez la documentation Next.js
- Vérifiez les issues GitHub
- Contactez le support

---

**Bon développement ! 🚀**
