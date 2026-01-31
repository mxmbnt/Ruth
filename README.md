# Rituel Beauté - Site Vitrine Institut de Beauté

Site vitrine moderne pour un institut de beauté, développé avec Next.js 14, TypeScript et Tailwind CSS.

## 🚀 Technologies

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling utilitaire
- **Google Fonts** - Great Vibes + Montserrat

## 📦 Installation

```bash
# Cloner le projet
git clone <repository-url>
cd rituel-beaute

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du projet

```
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   ├── globals.css         # Styles globaux
│   ├── quisuisje/          # Page Qui suis-je
│   ├── prestations/        # Page Prestations & Tarifs
│   ├── galerie/            # Page Galerie photos
│   └── contact/            # Page Contact
├── components/
│   ├── ui/                 # Composants UI réutilisables
│   │   ├── Button.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── Card.tsx
│   │   └── PricingItem.tsx
│   ├── layout/             # Composants de structure
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Section.tsx
│   ├── home/               # Composants page d'accueil
│   ├── gallery/            # Composants galerie
│   └── contact/            # Composants contact
└── public/
    └── images/             # Assets images
```

## 🎨 Charte graphique

### Couleurs
- **Cream** : `#F8F5F1` - Fond principal
- **Taupe** : `#BCAAA4` - Accent rosé/beige
- **Gold** : `#D4AF37` - Doré subtil
- **Charcoal** : `#4A4A4A` - Texte principal

### Polices
- **Great Vibes** - Titres script élégants
- **Montserrat** - Texte principal

## 📄 Pages

1. **Accueil** (`/`) - Hero, présentation, aperçu services, témoignages
2. **Qui suis-je** (`/quisuisje`) - Portrait, parcours, valeurs
3. **Prestations** (`/prestations`) - Tarifs détaillés par catégorie
4. **Galerie** (`/galerie`) - Photos de l'institut
5. **Contact** (`/contact`) - Coordonnées, horaires, carte

## 🔗 Intégration Planity

Le site inclut des boutons de réservation qui redirigent vers Planity (service de prise de RDV externe). Pour personnaliser le lien, modifier la constante `PLANITY_URL` dans les composants concernés.

## 🚀 Déploiement

Le projet est prêt pour être déployé sur Vercel :

```bash
# Build de production
npm run build

# Tester le build en local
npm start
```

## 📝 Personnalisation

### Modifier les informations de contact
Éditer les fichiers :
- `components/layout/Footer.tsx`
- `components/contact/ContactInfo.tsx`
- `app/contact/page.tsx`

### Modifier les tarifs
Éditer le fichier `app/prestations/page.tsx`

### Modifier les images
Remplacer les URLs Unsplash par vos propres images dans les différents composants.

## 📱 Responsive

Le site est entièrement responsive avec des breakpoints :
- Mobile : < 768px
- Tablette : 768px - 1024px
- Desktop : > 1024px

## License

MIT
