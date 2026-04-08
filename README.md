# 📁 Portfolio Personnel — Structure du Projet

## Arborescence des fichiers

```
portfolio/
│
├── index.html        → Structure HTML de la page
├── style.css         → Styles CSS personnalisés
├── script.js         → Interactions JavaScript
├── README.md         → Ce fichier d'explication
│
└── assets/           → (à créer)
    └── photo.jpg     → Votre photo de profil
```

---

## 📄 Fichiers & rôles

| Fichier       | Rôle                                                                 |
|---------------|----------------------------------------------------------------------|
| `index.html`  | Squelette HTML : navbar, sections, formulaire, footer                |
| `style.css`   | Tout le design : couleurs, typographie, cartes, animations           |
| `script.js`   | Comportement : filtres, formulaire, animations au scroll, nav active |

---

## 🌐 Ressources externes (CDN — aucune installation requise)

| Ressource         | URL                                                        |
|-------------------|------------------------------------------------------------|
| Bootstrap 5 CSS   | `https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/...`         |
| Bootstrap Icons   | `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/...`  |
| Bootstrap 5 JS    | `https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/...` |
| Google Fonts      | `https://fonts.googleapis.com/...`                         |

---

## ✏️ Comment personnaliser

### 1. Votre nom & description (index.html)
Recherchez `Alexandre Dupont` et remplacez par votre nom.
Modifiez la description dans le paragraphe `.hero-desc`.

### 2. Votre photo (index.html)
Remplacez le bloc `<div class="photo-placeholder">...</div>` par :
```html
<img src="assets/photo.jpg" alt="Votre Nom" class="photo-img"/>
```

### 3. Vos compétences (index.html + style.css)
Dans chaque `.skill-card`, modifiez :
- Le titre `<h5>`
- La description `<p>`
- La valeur `data-width="75"` (pourcentage de maîtrise)

### 4. Vos projets (index.html)
Modifiez les `.project-card` : titre, description, badges et lien `href`.
Les `data-tags` servent au filtre : `"html-css"`, `"js"`, `"bootstrap"`.

### 5. Vos coordonnées (index.html)
Mettez à jour votre email, téléphone, ville et liens réseaux sociaux.

### 6. Les couleurs (style.css)
Tout se contrôle via les variables CSS dans `:root` (ligne 14) :
```css
--accent: #e8c87a;   /* Couleur principale (or doux) */
--dark:   #0e0e14;   /* Fond général */
--mid:    #1a1a26;   /* Fond alternatif */
```

---

## 🚀 Lancer le portfolio

Ouvrez simplement `index.html` dans votre navigateur.
Aucun serveur ni installation nécessaire !

---

## 🧠 Fonctionnalités JavaScript (script.js)

| Fonctionnalité                        | Description                                      |
|---------------------------------------|--------------------------------------------------|
| Navbar scrolled                       | Ombre sur la navbar au défilement                |
| Lien actif navbar                     | Met en surbrillance la section visible           |
| Fermeture menu mobile auto            | Ferme le menu hamburger après un clic            |
| Animations `.fade-up`                 | Apparition des éléments au scroll                |
| Barres de progression                 | Animées quand les cartes entrent dans la vue     |
| Filtres projets                       | Affiche/masque les projets par technologie       |
| Validation formulaire                 | Vérification + message de confirmation simulé    |
| Défilement fluide                     | Scroll smooth vers les ancres                    |
| Année dynamique footer                | Mise à jour automatique de l'année               |
