// script.js – Bloom & Co. Plant Shop
// Handles: mobile menu, accordion, cart, contact form

// ===== MOBILE MENU =====
const menuBtn = document.getElementById('menuBtn');
const nav     = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  nav.classList.toggle('open');
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('open');
    nav.classList.remove('open');
  });
});

// ===== ACCORDION =====
function toggleAccordion(btn) {
  const content = btn.nextElementSibling;
  const isOpen  = btn.classList.contains('active');

  // Close all open items first
  document.querySelectorAll('.accordion-btn').forEach(b => {
    b.classList.remove('active');
    b.nextElementSibling.classList.remove('open');
  });

  // If it wasn't open, open it now
  if (!isOpen) {
    btn.classList.add('active');
    content.classList.add('open');
  }
}

// ===== SHOPPING CART =====
let cartCount = 0;
let cartTotal = 0;

// Prices stored in data attributes via JS — we read from the card
function addToCart(btn) {
  // Find price text in the same card
  const card      = btn.closest('.card');
  const priceText = card.querySelector('.price').textContent; // e.g. "€24.90"
  const price     = parseFloat(priceText.replace('€', ''));
  const name      = card.querySelector('.card-title').textContent;

  cartCount++;
  cartTotal += price;

  document.getElementById('cartCount').textContent = cartCount;
  document.getElementById('cartTotal').textContent = '€' + cartTotal.toFixed(2);

  // Show cart bar
  document.getElementById('cartBar').classList.add('visible');

  // Button feedback
  btn.textContent = 'Added ✓';
  btn.style.background = '#388e3c';
  setTimeout(() => {
    btn.textContent = 'Add to Cart';
    btn.style.background = '';
  }, 1500);
}

function clearCart() {
  cartCount = 0;
  cartTotal = 0;
  document.getElementById('cartCount').textContent = '0';
  document.getElementById('cartTotal').textContent = '€0.00';
  document.getElementById('cartBar').classList.remove('visible');

  // Reset all add buttons
  document.querySelectorAll('.btn-sm.btn-primary').forEach(btn => {
    btn.textContent = 'Add to Cart';
    btn.style.background = '';
  });
}

// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault(); // Prevent real submission
  const success = document.getElementById('formSuccess');
  success.classList.add('visible');
  e.target.reset();
  setTimeout(() => success.classList.remove('visible'), 5000);
}

// ===== SMOOTH ACTIVE NAV HIGHLIGHT =====
// Highlights the nav link matching the current visible section
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.style.background = '';
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.background = '#e8f5e9';
      link.style.color = '#1b5e20';
    }
  });
});
