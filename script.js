// Dropdown functionality
const productsDropdown = document.getElementById('productsDropdown');
const productsMenu = document.getElementById('productsMenu');
const accountDropdown = document.getElementById('accountDropdown');
const accountMenu = document.getElementById('accountMenu');

// Products dropdown
productsDropdown.addEventListener('mouseenter', () => {
  productsMenu.classList.add('active');
});

productsDropdown.addEventListener('mouseleave', () => {
  productsMenu.classList.remove('active');
});

// Account dropdown
accountDropdown.addEventListener('mouseenter', () => {
  accountMenu.classList.add('active');
});

accountDropdown.addEventListener('mouseleave', () => {
  accountMenu.classList.remove('active');
});

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
  if (!productsDropdown.contains(e.target)) {
    productsMenu.classList.remove('active');
  }
  if (!accountDropdown.contains(e.target)) {
    accountMenu.classList.remove('active');
  }
});

// Mobile menu functionality
const mobileMenuButton = document.getElementById('mobileMenuButton');
mobileMenuButton.addEventListener('click', () => {
  alert('Mobile menu functionality can be implemented here');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
