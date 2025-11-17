# DigiSpace BF - Site Web Vitrine

Site web moderne et responsive pour digispacebf.tech - Entreprise de transformation digitale au Burkina Faso.

## Fonctionnalités

- Design moderne et épuré inspiré des standards professionnels
- Responsive - Compatible mobile, tablette et desktop
- 4 pages principales : Accueil, Services, Produits, Contact
- Formulaire de contact fonctionnel avec validation
- Navigation fixe avec effet au scroll
- Animations subtiles pour une meilleure expérience utilisateur
- Filtrage des produits par catégorie

## Installation

### Prérequis
- Node.js (version 14 ou supérieure)
- npm (inclus avec Node.js)

### Étapes d'installation

1. Créer la structure des dossiers :

mkdir digispacebf-website
cd digispacebf-website
mkdir pages frontend

2. Gestion des fichiers :
- Créer `server.js` et `package.json` à la racine
- Créer les fichiers HTML dans le dossier `pages/`
- Créer `style.css` dans `fronten`
- Créer `main.js` et `contact.js` dans `frontend/`

3. Installer les dépendances :

npm install

## Lancement du site

### Mode production

npm start


### Mode développement (avec auto-reload)

npm run dev

Le site sera accessible sur : **http://localhost:3000**

## Pages disponibles

- Page d'accueil
- services - Liste détaillée des services
- produits - Catalogue des produits et solutions
- contact - Formulaire de contact

## Personnalisation

### Couleurs principales (dans `style.css`)

--primary-color: #0066cc;     Bleu principal
--secondary-color: #00a3e0;   Bleu secondaire
--dark-color: #1a1a2e;        Couleur sombre
--light-color: #f8f9fa;       Couleur blanc

### Modifier le contenu
- Éditer les fichiers HTML dans le dossier `pages/`
- Les textes, images et informations peuvent être modifiés directement

### Ajouter des images
1. Créer un dossier `frontend/images/`
2. Ajouter vos images
3. Référencer dans le HTML : `<img src="/images/nom-image.jpg">`

## Formulaire de contact

Le formulaire envoie les données en POST vers `/contact`. Les messages sont :
- Affichés dans la console du serveur
- Confirmés à l'utilisateur via un message de succès

Pour envoyer les emails réellement, intégrer un service comme :
- Nodemailer (SMTP)
- SendGrid
- Mailgun

## Technologies utilisées

- Frontend : HTML5, CSS3, JavaScript (ES6+)
- Backend : Node.js, Express
- Icônes : Font Awesome 6.4.0
- Design : CSS Grid, Flexbox, Animations CSS

## Responsive Design

Le site s'adapte automatiquement aux différentes tailles d'écran :
- Mobile : < 480px
- Tablette : 481px - 768px
- Desktop : > 768px

## Fonctionnalités avancées

- Navigation sticky avec effet au scroll
- Animations d'apparition des éléments (Intersection Observer)
- Filtrage dynamique des produits
- Validation des formulaires côté client
- Messages de confirmation/erreur

## Support

Pour toute question ou assistance :
- Téléphone : +226 76 45 10 70 / +226 63 78 95 99
- Email : contact@digispacebf.tech
- Localisation : Ouaga2000, Ouagadougou, Burkina Faso

## Licence

© 2025 DigiSpace BF. Tous droits réservés.

Site web développé avec une pinçée de passion pour DigiSpace BF - NOUS IMAGINONS LE FUTUR !