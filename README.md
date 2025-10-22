# Portfolio Full Stack

Un portfolio professionnel moderne et responsive pour développeur full stack, construit avec Next.js, TypeScript et Tailwind CSS.

## 🚀 Fonctionnalités

- **Design moderne et responsive** - Interface élégante qui s'adapte à tous les écrans
- **Mode sombre/clair** - Basculement facile entre les thèmes
- **Animations fluides** - Transitions et animations avec Framer Motion
- **SEO optimisé** - Métadonnées complètes et structure sémantique
- **Performance optimisée** - Chargement rapide et score Lighthouse élevé
- **Accessibilité** - Respect des standards WCAG 2.1
- **Formulaire de contact** - Validation côté client avec React Hook Form
- **Galerie de projets** - Présentation interactive des réalisations
- **Section compétences** - Affichage dynamique des technologies maîtrisées

## 🛠️ Technologies utilisées

### Frontend
- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique pour un code robuste
- **Tailwind CSS** - Framework CSS utilitaire
- **Framer Motion** - Animations et transitions
- **React Hook Form** - Gestion des formulaires
- **Zod** - Validation des schémas
- **Lucide React** - Icônes modernes

### Outils de développement
- **ESLint** - Linting du code
- **Prettier** - Formatage automatique
- **Husky** - Git hooks
- **Lint-staged** - Linting des fichiers staged

## 📦 Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/votre-username/portfolio-fullstack.git
   cd portfolio-fullstack
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## ⚙️ Configuration

### Personnalisation du contenu

1. **Informations personnelles** - Modifiez le fichier `src/data/index.ts`
2. **Projets** - Ajoutez vos projets dans le tableau `projects`
3. **Compétences** - Mettez à jour la liste `skills`
4. **Expérience** - Personnalisez votre parcours professionnel
5. **Métadonnées SEO** - Adaptez les informations dans `src/app/layout.tsx`

### Variables d'environnement

Créez un fichier `.env.local` pour les variables sensibles :

```env
# URL de votre site
NEXT_PUBLIC_SITE_URL=https://votre-portfolio.com

# Configuration email (optionnel)
EMAIL_SERVICE_API_KEY=votre_cle_api
EMAIL_SERVICE_ENDPOINT=votre_endpoint

# Analytics (optionnel)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Images et assets

Placez vos images dans le dossier `public/images/` :
- `public/images/profile/avatar.jpg` - Photo de profil
- `public/images/projects/` - Images des projets
- `public/images/og-image.jpg` - Image pour les réseaux sociaux

## 🎨 Personnalisation

### Couleurs

Modifiez la palette de couleurs dans `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Vos couleurs primaires
      },
      secondary: {
        // Vos couleurs secondaires
      },
    },
  },
}
```

### Typographie

Changez les polices dans `tailwind.config.js` :

```javascript
fontFamily: {
  sans: ['Votre Police', 'system-ui', 'sans-serif'],
}
```

### Animations

Personnalisez les animations dans `src/lib/utils.ts` et `tailwind.config.js`.

## 📱 Responsive Design

Le portfolio est entièrement responsive avec des breakpoints optimisés :
- **Mobile** : < 640px
- **Tablet** : 640px - 1024px
- **Desktop** : > 1024px

## 🚀 Déploiement

### Vercel (Recommandé)

1. **Connecter votre repository GitHub à Vercel**
2. **Configurer les variables d'environnement**
3. **Déployer automatiquement**

### Netlify

1. **Build command** : `npm run build`
2. **Publish directory** : `.next`
3. **Déployer depuis GitHub**

### Autres plateformes

Le projet peut être déployé sur :
- **Railway**
- **Heroku**
- **DigitalOcean App Platform**
- **AWS Amplify**

## 📊 Performance

Le portfolio est optimisé pour de hautes performances :
- **Images optimisées** avec Next.js Image
- **Code splitting** automatique
- **Lazy loading** des composants
- **Compression** des assets
- **Cache** optimisé

### Score Lighthouse cible
- **Performance** : 95+
- **Accessibilité** : 100
- **Bonnes pratiques** : 100
- **SEO** : 100

## 🔧 Scripts disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm run start

# Linting
npm run lint

# Vérification TypeScript
npm run type-check

# Formatage du code
npm run format
```

## 📁 Structure du projet

```
portfolio-fullstack/
├── public/                 # Assets statiques
│   ├── images/            # Images du portfolio
│   ├── favicon.ico        # Favicon
│   └── site.webmanifest   # Manifest PWA
├── src/
│   ├── app/               # App Router Next.js
│   │   ├── globals.css    # Styles globaux
│   │   ├── layout.tsx     # Layout principal
│   │   └── page.tsx       # Page d'accueil
│   ├── components/        # Composants React
│   │   ├── Header.tsx     # Navigation
│   │   ├── Footer.tsx     # Pied de page
│   │   ├── Layout.tsx     # Layout wrapper
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   ├── data/              # Données du portfolio
│   │   └── index.ts       # Projets, compétences, etc.
│   ├── lib/               # Utilitaires
│   │   └── utils.ts       # Fonctions utilitaires
│   └── types/             # Types TypeScript
│       └── index.ts       # Définitions de types
├── .eslintrc.js          # Configuration ESLint
├── .gitignore             # Fichiers à ignorer
├── next.config.js         # Configuration Next.js
├── package.json           # Dépendances
├── tailwind.config.js     # Configuration Tailwind
├── tsconfig.json         # Configuration TypeScript
└── README.md             # Documentation
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. **Fork** le projet
2. **Créer** une branche feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** vos changements (`git commit -m 'Add some AmazingFeature'`)
4. **Push** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir** une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- **Email** : votre.email@example.com
- **GitHub Issues** : [Créer une issue](https://github.com/votre-username/portfolio-fullstack/issues)
- **LinkedIn** : [Votre profil LinkedIn](https://linkedin.com/in/votre-profil)

## 🙏 Remerciements

- **Next.js** - Framework React
- **Tailwind CSS** - Framework CSS
- **Framer Motion** - Animations
- **Lucide** - Icônes
- **Vercel** - Plateforme de déploiement

---

**Fait avec ❤️ par [Votre Nom](https://github.com/votre-username)**
