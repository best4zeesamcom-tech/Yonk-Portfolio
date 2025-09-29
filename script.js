
// Simple filter functionality for portfolio
document.addEventListener('DOMContentLoaded', function() {
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
button.addEventListener('click', () => {
// Remove active class from all buttons
filterButtons.forEach(btn => btn.classList.remove('active'));

// Add active class to clicked button
button.classList.add('active');

const filterValue = button.getAttribute('data-filter');

// Show/hide portfolio items based on filter
portfolioItems.forEach(item => {
if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
item.style.display = 'block';
} else {
item.style.display = 'none';
}
});
});
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
contactForm.addEventListener('submit', function(e) {
e.preventDefault();
alert('Thank you for your message! I will get back to you soon.');
contactForm.reset();
});
}
});
// Newsletter form submission
document.addEventListener('DOMContentLoaded', function() {
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
newsletterForm.addEventListener('submit', function(e) {
e.preventDefault();
const emailInput = this.querySelector('input[type="email"]');
alert('Thank you for subscribing with: ' + emailInput.value);
emailInput.value = '';
});
}
});
// Reveal elements on scroll
document.addEventListener("scroll", function () {
  const elements = document.querySelectorAll(".fade-up");
  const triggerBottom = window.innerHeight * 0.85;

  elements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add("show");
    }
  });
});

// Add fade-up to all sections automatically
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("section, .footer, .service-card, .portfolio-item, .blog-card")
    .forEach(el => el.classList.add("fade-up"));
});