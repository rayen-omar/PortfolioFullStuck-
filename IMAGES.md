# Images nécessaires pour le portfolio

## Structure des dossiers
```
public/
├── images/
│   ├── profile/
│   │   └── avatar.jpg          # Photo de profil (400x400px)
│   ├── projects/
│   │   ├── ecommerce.jpg       # Image projet e-commerce
│   │   ├── task-management.jpg # Image projet gestion de tâches
│   │   ├── weather-app.jpg     # Image app météo
│   │   ├── portfolio-cms.jpg   # Image CMS portfolio
│   │   ├── chat-app.jpg        # Image app chat
│   │   └── expense-tracker.jpg # Image gestionnaire dépenses
│   └── og-image.jpg            # Image pour réseaux sociaux (1200x630px)
├── documents/
│   └── cv-alexandre-dubois.pdf # CV téléchargeable
└── favicon.ico                 # Favicon
```

## Images d'exemple à créer

### Photo de profil
- **Taille** : 400x400px
- **Format** : JPG ou PNG
- **Style** : Professionnel, souriant, fond neutre
- **Nom** : `avatar.jpg`

### Images de projets
- **Taille** : 800x600px (ratio 4:3)
- **Format** : JPG
- **Style** : Capture d'écran ou mockup du projet
- **Noms** :
  - `ecommerce.jpg` - Interface e-commerce
  - `task-management.jpg` - Dashboard de gestion
  - `weather-app.jpg` - Interface mobile météo
  - `portfolio-cms.jpg` - Interface CMS
  - `chat-app.jpg` - Interface de chat
  - `expense-tracker.jpg` - Dashboard financier

### Image Open Graph
- **Taille** : 1200x630px
- **Format** : JPG
- **Style** : Design du portfolio avec nom et titre
- **Nom** : `og-image.jpg`

## Sources d'images gratuites

### Photos de profil
- [Unsplash](https://unsplash.com/s/photos/portrait-professional)
- [Pexels](https://www.pexels.com/search/portrait/)
- [Pixabay](https://pixabay.com/images/search/portrait/)

### Images de projets
- [Unsplash](https://unsplash.com/s/photos/website-mockup)
- [Pexels](https://www.pexels.com/search/website/)
- [Freepik](https://www.freepik.com/search?query=website%20mockup)

### Icônes
- [Lucide](https://lucide.dev/) - Déjà inclus dans le projet
- [Heroicons](https://heroicons.com/)
- [Feather Icons](https://feathericons.com/)

## Outils recommandés

### Création d'images
- **Figma** - Design et mockups
- **Canva** - Création rapide
- **Photoshop** - Retouche avancée
- **GIMP** - Alternative gratuite

### Optimisation
- **TinyPNG** - Compression d'images
- **Squoosh** - Optimisation Google
- **ImageOptim** - Compression macOS

## Formats recommandés

### WebP (recommandé)
- Meilleure compression
- Support moderne
- Fallback JPG nécessaire

### JPG
- Photos et images complexes
- Compression avec perte acceptable
- Support universel

### PNG
- Images avec transparence
- Logos et icônes
- Compression sans perte

### SVG
- Icônes et logos
- Scalable
- Petit poids

## Optimisation des performances

### Lazy loading
```typescript
<Image
  src="/images/projects/projet.jpg"
  alt="Description"
  width={800}
  height={600}
  loading="lazy"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### Responsive images
```typescript
<Image
  src="/images/projects/projet.jpg"
  alt="Description"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  fill
  className="object-cover"
/>
```

### Preload des images critiques
```html
<link rel="preload" as="image" href="/images/profile/avatar.jpg">
```

## Checklist des images

- [ ] Photo de profil ajoutée
- [ ] Images de tous les projets
- [ ] Image Open Graph créée
- [ ] Favicon configuré
- [ ] Images optimisées
- [ ] Formats WebP générés
- [ ] Alt text ajouté
- [ ] Lazy loading configuré
- [ ] Responsive images implémentées
- [ ] Preload des images critiques
