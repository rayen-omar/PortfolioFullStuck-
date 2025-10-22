# Guide de déploiement

Ce guide vous accompagne dans le déploiement de votre portfolio sur différentes plateformes.

## 🚀 Vercel (Recommandé)

### Avantages
- Intégration native avec Next.js
- Déploiement automatique depuis GitHub
- CDN global
- Analytics intégrées
- Variables d'environnement sécurisées

### Étapes de déploiement

1. **Préparer le repository**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connecter à Vercel**
   - Aller sur [vercel.com](https://vercel.com)
   - Se connecter avec GitHub
   - Cliquer sur "New Project"
   - Sélectionner votre repository
   - Configurer les paramètres

3. **Variables d'environnement**
   ```
   NEXT_PUBLIC_SITE_URL=https://votre-portfolio.vercel.app
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

4. **Déploiement automatique**
   - Chaque push sur `main` déclenche un déploiement
   - Les branches créent des previews automatiques

### Configuration Vercel

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "installCommand": "npm install"
}
```

## 🌐 Netlify

### Avantages
- Interface simple
- Formulaires intégrés
- Fonctions serverless
- CDN global

### Étapes de déploiement

1. **Build settings**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

2. **Variables d'environnement**
   ```
   NEXT_PUBLIC_SITE_URL=https://votre-portfolio.netlify.app
   ```

3. **Configuration netlify.toml**
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [build.environment]
     NODE_VERSION = "18"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

## ☁️ Railway

### Avantages
- Déploiement simple
- Base de données intégrée
- Monitoring intégré

### Étapes de déploiement

1. **Connecter GitHub**
   - Aller sur [railway.app](https://railway.app)
   - Se connecter avec GitHub
   - Sélectionner le repository

2. **Configuration automatique**
   - Railway détecte automatiquement Next.js
   - Déploiement automatique

3. **Variables d'environnement**
   ```
   NEXT_PUBLIC_SITE_URL=https://votre-portfolio.railway.app
   ```

## 🐳 Docker

### Dockerfile
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --only=production

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  portfolio:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🏗️ Build manuel

### Prérequis
```bash
node >= 18.0.0
npm >= 8.0.0
```

### Commandes
```bash
# Installation
npm install

# Build de production
npm run build

# Test du build
npm run start

# Vérification
npm run lint
npm run type-check
```

### Structure de build
```
.next/
├── static/          # Assets statiques
├── server/          # Code serveur
└── standalone/      # Build standalone
```

## 🔧 Configuration de production

### Variables d'environnement
```env
# URL du site
NEXT_PUBLIC_SITE_URL=https://votre-portfolio.com

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Email (optionnel)
EMAIL_SERVICE_API_KEY=votre_cle_api
EMAIL_SERVICE_ENDPOINT=votre_endpoint

# Base de données (optionnel)
DATABASE_URL=postgresql://...
```

### Optimisations
```javascript
// next.config.js
const nextConfig = {
  // Compression
  compress: true,
  
  // Headers de sécurité
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

## 📊 Monitoring et analytics

### Vercel Analytics
```bash
npm install @vercel/analytics
```

```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Google Analytics
```typescript
// lib/gtag.js
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const pageview = (url) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  });
};

export const event = ({ action, category, label, value }) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
```

## 🔒 Sécurité

### Headers de sécurité
```javascript
// next.config.js
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
      ],
    },
  ];
}
```

### HTTPS
- Configuré automatiquement sur Vercel/Netlify
- Certificat SSL automatique
- Redirection HTTP → HTTPS

## 🚨 Dépannage

### Erreurs communes

1. **Build échoue**
   ```bash
   # Vérifier les erreurs TypeScript
   npm run type-check
   
   # Vérifier le linting
   npm run lint
   ```

2. **Images ne se chargent pas**
   - Vérifier les chemins dans `public/`
   - Configurer les domaines dans `next.config.js`

3. **Variables d'environnement**
   - Préfixer avec `NEXT_PUBLIC_` pour le client
   - Redémarrer le serveur après modification

### Logs de production
```bash
# Vercel
vercel logs

# Netlify
netlify logs

# Railway
railway logs
```

## 📈 Performance

### Métriques importantes
- **LCP** (Largest Contentful Paint) < 2.5s
- **FID** (First Input Delay) < 100ms
- **CLS** (Cumulative Layout Shift) < 0.1

### Optimisations
```typescript
// Images optimisées
<Image
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority={true} // Pour les images above-the-fold
  placeholder="blur"
/>

// Lazy loading des composants
const LazyComponent = dynamic(() => import('./Component'), {
  loading: () => <p>Chargement...</p>,
});
```

## ✅ Checklist de déploiement

- [ ] Code testé localement
- [ ] Build de production réussi
- [ ] Variables d'environnement configurées
- [ ] Images optimisées
- [ ] Métadonnées SEO mises à jour
- [ ] Analytics configurées
- [ ] Headers de sécurité ajoutés
- [ ] HTTPS activé
- [ ] Monitoring configuré
- [ ] Tests de performance effectués
- [ ] Backup des données
- [ ] Documentation mise à jour

---

**Bon déploiement ! 🚀**
