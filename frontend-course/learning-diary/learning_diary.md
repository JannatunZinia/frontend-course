# Learning Diary – Front-End Development Course

> This diary documents my progress, challenges, and solutions session by session.

---

## Session 1 – Environment Setup & Base HTML

**Date:** Week 1

**What I learned:**
- How to set up VS Code as a code editor with useful extensions (Live Server, Prettier)
- The basic structure of an HTML document: `<!DOCTYPE html>`, `<head>`, `<body>`
- What responsive design means: the site should look good on mobile, tablet, and desktop
- The `<meta name="viewport">` tag is essential for responsive design on mobile devices
- How semantic HTML elements like `<header>`, `<nav>`, `<section>`, `<footer>` make code cleaner and more accessible

**Problems faced:**
- My Live Server extension did not auto-refresh when I saved files.
- I was confused about when to use `<div>` vs semantic elements like `<section>`.

**How I solved them:**
- Restarting VS Code fixed the Live Server issue.
- I learned that semantic elements like `<section>` and `<article>` describe the *meaning* of content, while `<div>` is a generic container with no meaning. Using semantic HTML is better practice.

---

## Session 2 – Links and Core CSS

**What I learned:**
- How to link a CSS file to HTML using `<link rel="stylesheet" href="style.css">`
- CSS variables (custom properties): defined with `--variable-name` and used with `var(--variable-name)`
- Variables make it easy to change colours across the whole site in one place
- How CSS selectors work: element, class (`.class`), ID (`#id`), descendant (`.parent .child`)
- The CSS box model: every element has content, padding, border, and margin

**Problems faced:**
- My CSS changes were not showing in the browser — it kept loading old styles.
- I did not understand why my margins were collapsing unexpectedly.

**How I solved them:**
- Hard-refreshing the browser with Ctrl+Shift+R cleared the cache and showed updated styles.
- Margin collapsing happens between block elements. Using `padding` instead of `margin` on the parent element, or adding `overflow: hidden`, prevents this.

---

## Session 3 – Buttons & Utility Classes

**What I learned:**
- How to create reusable button styles using CSS classes
- Utility classes are small, single-purpose classes (like `.text-center`, `.btn-sm`) that can be combined
- CSS transitions: `transition: all 0.25s ease` makes hover effects smooth
- The `transform: translateY(-2px)` trick gives buttons a "lift" on hover
- `cursor: pointer` is important on buttons and links for good UX

**Problems faced:**
- My button hover effect was jumpy and not smooth.
- I had trouble creating the mobile hamburger menu button in pure CSS.

**How I solved them:**
- I forgot to add `transition` to the button. Adding `transition: all 0.25s ease` made it smooth.
- The hamburger is made of three `<span>` elements styled as lines. JavaScript toggles a class that rotates the top and bottom lines into an X shape using `transform: rotate()`.

---

## Session 4 – CSS Grid & Cards

**What I learned:**
- CSS Grid is a two-dimensional layout system for rows AND columns
- `display: grid` activates Grid on a container
- `grid-template-columns: repeat(3, 1fr)` creates 3 equal columns
- `gap` controls the space between grid items
- How to build card components: image area, body with title and description, footer with price and button
- `flex-direction: column` inside cards lets the description grow and push the button to the bottom

**Problems faced:**
- My cards were different heights depending on how much text they had.
- I could not get the price and button to always sit at the bottom of the card.

**How I solved them:**
- Setting `display: flex; flex-direction: column` on `.card-body` and `flex: 1` on the description paragraph makes the description expand to fill space, pushing the footer down consistently.

---

## Session 5 – FAQ Accordion

**What I learned:**
- An accordion is a UI pattern where clicking a heading expands hidden content below it
- `max-height: 0` with `overflow: hidden` hides content; animating `max-height` to a large value reveals it smoothly
- JavaScript `classList.toggle()` adds or removes a CSS class, which is the cleanest way to handle show/hide
- The difference between `display: none` (removes from layout) and `max-height: 0` (keeps in layout but invisible) — the latter allows CSS transitions
- How to add a footer with multiple columns of navigation links

**Problems faced:**
- Multiple accordion items could be open at the same time, which looked messy.
- My transition was not working on `height` (only `max-height` is animatable).

**How I solved them:**
- In the JavaScript function, I first close ALL accordion items before opening the clicked one. This ensures only one is open at a time.
- Switching from `height` to `max-height` with `overflow: hidden` made the animation work.

---

## Session 6 – Mobile Menu & Responsiveness

**What I learned:**
- Media queries: `@media (max-width: 620px) { ... }` applies styles only on small screens
- Mobile-first vs desktop-first approaches — I used desktop-first (writing desktop styles first, then overriding for mobile)
- `flex-wrap: wrap` allows flex items to wrap to the next line on small screens
- `grid-template-columns: 1fr` collapses a multi-column grid to a single column on mobile
- How to hide the desktop nav and show a hamburger button on mobile using `display: none` and `display: flex`
- The viewport meta tag must be present for media queries to work on real mobile devices

**Problems faced:**
- My hamburger menu appeared on desktop too.
- The mobile nav was covering content when open because it was not positioned correctly.

**How I solved them:**
- Adding `display: none` to `.menu-btn` in the base CSS hides it on desktop. The media query then sets it to `display: flex` only on small screens.
- Setting `position: absolute` on the mobile nav and `top: var(--header-h)` places it directly below the header without pushing page content down.

---

## Session 7 – Website Deployment

**What I learned:**
- GitHub Pages lets you host a static website for free directly from a GitHub repository
- The site must have an `index.html` at the root (or in a `/docs` folder) for GitHub Pages to find it
- To deploy: Settings → Pages → Source: Deploy from branch → select `main` → Save
- The live URL follows the pattern: `https://username.github.io/repository-name`
- Every time you push a new commit, GitHub Pages automatically rebuilds and updates the site

**Problems faced:**
- My site gave a 404 error after enabling GitHub Pages.
- CSS styles were not loading on the deployed site.

**How I solved them:**
- The `index.html` was inside a subfolder. Moving it to the repository root (or changing the Pages source to the correct folder) fixed the 404.
- My CSS link used an absolute path starting with `/`. On GitHub Pages the root is different, so using a relative path (`href="style.css"`) fixed the missing styles.

---

## Summary & Reflections

**What went well:**
- CSS variables made it very easy to keep colours consistent across the whole project.
- Breaking the page into clear sections (hero, features, products, FAQ, contact, footer) made the code much easier to manage.
- The accordion and cart JavaScript features made the site feel genuinely interactive.

**What I would do differently:**
- Plan the mobile layout before writing desktop CSS — mobile-first would have been cleaner.
- Commit to Git more frequently: I sometimes worked for a long time before committing.

**Key takeaways:**
1. CSS variables are essential for maintainable stylesheets.
2. Flexbox = one direction (row or column). Grid = two directions (rows AND columns).
3. Always test on mobile — things that look fine on desktop often break on small screens.
4. `transition` must be on the element itself, not just the `:hover` rule.
5. Semantic HTML matters: use the right element for the right job.
