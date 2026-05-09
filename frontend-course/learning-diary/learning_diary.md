Lappeenranta-Lahti University of Technology LUT
Software Development Skills Front-End, Online course
Jannatun Nur Zinia,  002682031


LEARNING DIARY – FRONT-END MODULE


Date: Week 1 – Environment Setup
Activity: Video lecture: Introduction and Base HTML [0:00]. Set up VS Code editor, installed Live Server extension, created base HTML file with correct document structure and viewport meta tag.
Learning outcome: I learned how to set up a professional coding environment and understood the importance of the viewport meta tag for responsive design. Semantic HTML elements like <header>, <nav>, <section> and <footer> make code more readable and accessible than using <div> for everything.

Date: Week 1 – Core CSS and Variables
Activity: Video lecture: Links and Core CSS [19:20]. Created the homepage HTML markup and linked a CSS stylesheet. Learned about CSS custom properties (variables) and how to use them for consistent colours across the project.
Learning outcome: CSS variables defined in :root (e.g. --color-primary: #2e7d32) allow me to change a colour in one place and have it update everywhere on the site. This is much more maintainable than repeating the same hex code throughout the stylesheet. I also learned about the CSS box model and why box-sizing: border-box is set globally.

Date: Week 2 – Buttons and Utility Classes
Activity: Video lecture: Buttons & Utility Classes [31:00]. Created reusable button styles using CSS classes. Built a pure CSS hamburger menu button using three <span> elements and CSS transforms.
Learning outcome: Utility classes are small, single-purpose CSS classes that can be combined on one element (e.g. .btn .btn-primary .btn-sm). The transition property makes hover effects smooth — I learned it must be placed on the element itself, not only on the :hover rule. The transform: translateY(-2px) trick gives buttons a lift effect on hover.

Date: Week 2 – CSS Grid and Cards
Activity: Video lecture: CSS Grid & Cards [56:00]. Built product cards and used CSS Grid to display them in a uniform 3-column layout. Added shop elements including prices and buttons.
Learning outcome: CSS Grid is a two-dimensional layout system. grid-template-columns: repeat(3, 1fr) creates three equal columns. I learned the difference between Flexbox (one direction: row OR column) and Grid (two directions: rows AND columns). Using display: flex with flex-direction: column inside cards lets the description grow to push the footer button to the bottom consistently.

Date: Week 3 – FAQ Accordion
Activity: Video lecture: FAQ Elements [1:12:20]. Added a FAQ section with an interactive accordion that expands and collapses answers. Built a footer with four-column navigation links.
Learning outcome: An accordion is built using max-height: 0 with overflow: hidden. Animating max-height (not height) allows CSS transitions to work smoothly. JavaScript classList.toggle() adds or removes a CSS class to show/hide content. I also learned that only one accordion item should be open at a time — achieved by closing all items first before opening the clicked one.

Date: Week 3 – Mobile Menu and Responsiveness
Activity: Video lecture: Mobile Menu & Responsiveness [1:47:05]. Added media queries for mobile and tablet screens. Made the navigation collapse into a hamburger menu on small screens using JavaScript to toggle a CSS class.
Learning outcome: Media queries apply styles only at certain screen widths: @media (max-width: 620px) targets mobile screens. On mobile, the desktop nav is hidden with display: none and the hamburger button appears with display: flex. The grid changes from 3 columns to 1 column: grid-template-columns: 1fr. I also understood the difference between mobile-first and desktop-first CSS approaches.

Date: Week 4 – Website Deployment
Activity: Video lecture: Website Deployment [Part 7]. Deployed the finished website using GitHub Pages directly from the GitHub repository. Configured the Pages settings and verified the live URL.
Learning outcome: GitHub Pages hosts static websites for free from a public repository. The index.html must be at the root of the selected folder. After enabling Pages (Settings → Pages → Deploy from branch → main), the site is live at https://username.github.io/repository-name within a few minutes. I learned to always use relative paths in HTML (href='style.css' not href='/style.css') to avoid broken links on the hosted version.


Summary and Reflections
Throughout this course I built a complete responsive plant shop website from scratch using HTML, CSS, and JavaScript. The most valuable skills I gained were CSS Grid and Flexbox for layout, CSS variables for maintainable styles, media queries for responsiveness, and deploying a live website with GitHub Pages.
The biggest challenge was understanding when to use Flexbox versus Grid. I learned that Flexbox is best for one-dimensional layouts (a row of buttons, a column of form fields) while Grid is best for two-dimensional layouts (a product grid, a multi-column footer). Another key lesson was that CSS transitions must be on the element itself, not only on the :hover state.
Going forward I would apply a mobile-first approach from the start, which means writing base styles for mobile and using min-width media queries to add desktop styles. This tends to produce cleaner, more maintainable CSS than the desktop-first approach I used here.
