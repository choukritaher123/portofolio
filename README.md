# 📁 Portfolio Personnel — Structure du Projet

## Arborescence des fichiers

```
portfolio/
│
├── index.html        → Page HTML structure
├── style.css         → Custom CSS styles
├── script.js         → JavaScript interactions
├── README.md         → This explanation file
│
└── assets/           → (to create)
    └── photo.jpg     → Your profile photo
```

---

## 📄 Fichiers & rôles

| File        | Role                                                                 |
|-------------|----------------------------------------------------------------------|
| `index.html`| HTML skeleton: navbar, sections, form, footer                        |
| `style.css` | All design: colors, typography, cards, animations                    |
| `script.js` | Behavior: filters, form, scroll animations, active navigation        |

---

## 🌐 Ressources externes (CDN — aucune installation requise)

| Ressource         | URL                                                        |
|-------------------|------------------------------------------------------------|
| Bootstrap 5 CSS   | `https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/...`         |
| Bootstrap Icons   | `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/...`  |
| Bootstrap 5 JS    | `https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/...` |
| Google Fonts      | `https://fonts.googleapis.com/...`                         |

---

## ✏️ How to Customize

### 1. Your Name & Description (index.html)
Search for `Alexandre Dupont` and replace it with your name.  
Modify the description in the `.hero-desc` paragraph.

### 2. Your Photo (index.html)
Replace the block `<div class="photo-placeholder">...</div>` with:
```html
<img src="assets/photo.jpg" alt="Your Name" class="photo-img"/>
```

### 3. Your Skills (index.html + style.css)
In each `.skill-card`, modify:
- The title `<h5>`
- The description `<p>`
- The value `data-width="75"` (skill percentage)

### 4. Your Projects (index.html)
Modify the `.project-card`: title, description, badges, and link `href`.  
The `data-tags` are used for filtering: `"html-css"`, `"js"`, `"bootstrap"`.

### 5. Your Contact Information (index.html)
Update your email, phone number, city, and social media links.

### 6. Colors (style.css)
Everything is controlled via CSS variables in `:root` (line 14):
```css
--accent: #e8c87a;   /* Main color (soft gold) */
--dark:   #0e0e14;   /* Main background */
--mid:    #1a1a26;   /* Alternative background */

---
## 🚀 Launch the Portfolio

Simply open `index.html` in your browser.  
No server or installation required!

---

## 🧠 JavaScript Features (script.js)

| Feature                              | Description                                      |
|--------------------------------------|--------------------------------------------------|
| Navbar scrolled                      | Adds shadow to navbar on scroll                  |
| Active navbar link                   | Highlights the visible section                   |
| Auto-close mobile menu               | Closes hamburger menu after clicking             |
| `.fade-up` animations                | Elements appear on scroll                        |
| Progress bars                        | Animate when cards enter the viewport            |
| Project filters                      | Show/hide projects by technology                 |
| Form validation                      | Check + simulated confirmation message           |
| Smooth scrolling                     | Smooth scroll to anchors                         |
| Dynamic footer year                  | Automatically updates the year                   |