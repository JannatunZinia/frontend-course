# Coursework Notes – Front-End Development

Notes and exercises completed while following the tutorial series.

---

## Part 1 – Introduction & Base HTML

### HTML Document Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Page Title</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- Content here -->
  <script src="script.js"></script>
</body>
</html>
```

### Semantic Elements
- `<header>` – top of page / section
- `<nav>` – navigation links
- `<main>` – main content
- `<section>` – thematic grouping
- `<article>` – self-contained content
- `<footer>` – bottom of page / section

### Responsive Design
- Designs that work on any screen size
- Uses flexible units (`%`, `em`, `rem`, `vw`), media queries, Flexbox, Grid

---

## Part 2 – Links and Core CSS

### CSS Variables
```css
:root {
  --color-primary: #2e7d32;
  --font-size-base: 16px;
}

.button {
  background: var(--color-primary);
  font-size: var(--font-size-base);
}
```

### Box Model
Every element = content + padding + border + margin
```css
* { box-sizing: border-box; } /* padding and border included in width */
```

### Useful CSS Selectors
| Selector | Meaning |
|---|---|
| `div` | all div elements |
| `.class` | elements with this class |
| `#id` | element with this ID |
| `.parent .child` | child inside parent |
| `element:hover` | on mouse over |
| `element::before` | pseudo-element before content |

---

## Part 3 – Buttons & Utility Classes

### Button Pattern
```css
.btn {
  display: inline-block;
  padding: 12px 28px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 2px solid transparent;
}
.btn-primary {
  background: var(--color-primary);
  color: white;
}
.btn-primary:hover {
  background: var(--color-primary-dark);
  transform: translateY(-2px);   /* lift effect */
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
}
```

### Hamburger Menu (Pure CSS + JS)
```html
<button class="menu-btn" id="menuBtn">
  <span></span>
  <span></span>
  <span></span>
</button>
```
```css
.menu-btn span {
  display: block;
  width: 24px; height: 2px;
  background: black;
  transition: all 0.25s ease;
}
.menu-btn.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.menu-btn.open span:nth-child(2) { opacity: 0; }
.menu-btn.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
```

---

## Part 4 – CSS Grid & Cards

### CSS Grid
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
  gap: 24px;
}

/* Responsive: 2 columns on tablet */
@media (max-width: 900px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Responsive: 1 column on mobile */
@media (max-width: 600px) {
  .grid { grid-template-columns: 1fr; }
}
```

### Card Component
```html
<div class="card">
  <div class="card-img"></div>
  <div class="card-body">
    <h3>Title</h3>
    <p>Description</p>
    <div class="card-footer">
      <span class="price">€19.99</span>
      <button class="btn btn-primary">Buy</button>
    </div>
  </div>
</div>
```

---

## Part 5 – FAQ Accordion

### Accordion Pattern
```html
<div class="accordion-item">
  <button class="accordion-btn" onclick="toggleAccordion(this)">
    Question text <span class="icon">+</span>
  </button>
  <div class="accordion-content">
    <p>Answer text</p>
  </div>
</div>
```
```css
.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease;
}
.accordion-content.open {
  max-height: 300px;
}
```
```javascript
function toggleAccordion(btn) {
  const content = btn.nextElementSibling;
  // Close all first
  document.querySelectorAll('.accordion-btn').forEach(b => {
    b.classList.remove('active');
    b.nextElementSibling.classList.remove('open');
  });
  // Open this one
  btn.classList.add('active');
  content.classList.add('open');
}
```

---

## Part 6 – Media Queries & Responsiveness

### Media Query Syntax
```css
/* Applies ONLY when screen is 620px or smaller */
@media (max-width: 620px) {
  .nav { display: none; }
  .menu-btn { display: flex; }
  .grid { grid-template-columns: 1fr; }
}
```

### Common Breakpoints
| Name | Width |
|---|---|
| Mobile | ≤ 620px |
| Tablet | 621px – 900px |
| Desktop | > 900px |

### Flexbox Quick Reference
```css
.flex { display: flex; }
.flex-center { justify-content: center; align-items: center; }
.flex-wrap { flex-wrap: wrap; }
.flex-col { flex-direction: column; }
.flex-1 { flex: 1; } /* grow to fill space */
```

---

## Part 7 – GitHub Pages Deployment

### Steps to Deploy
1. Push project to GitHub repository
2. Go to repository → Settings → Pages
3. Source: Deploy from branch → `main` → `/ (root)` → Save
4. Wait ~1 minute → site is live at `https://username.github.io/repo-name`

### Common Deployment Issues
- **404 error**: `index.html` must be in the root folder (or the folder you selected)
- **CSS not loading**: use relative paths (`./style.css`) not absolute paths (`/style.css`)
- **Old version showing**: GitHub Pages has a cache delay of ~1 minute after pushing
