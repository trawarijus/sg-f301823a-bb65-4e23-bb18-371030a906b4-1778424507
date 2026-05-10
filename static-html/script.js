// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobileMenuButton');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuButton.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });
});

// Accordion
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {
  const trigger = item.querySelector('.accordion-trigger');
  
  trigger.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    
    // Close all items
    accordionItems.forEach(otherItem => {
      otherItem.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    childAge: document.getElementById('childAge').value,
    phone: document.getElementById('phone').value,
    visitDate: document.getElementById('visitDate').value,
    message: document.getElementById('message').value
  };
  
  console.log('Form submitted:', formData);
  
  // Create success message
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message show';
  successDiv.textContent = 'Hvala! Vaš zahtev je uspešno poslat. Kontaktiraćemo vas uskoro.';
  
  // Insert before form
  contactForm.parentNode.insertBefore(successDiv, contactForm);
  
  // Reset form
  contactForm.reset();
  
  // Remove success message after 5 seconds
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
  
  // In production, you would send this data to a server
  // fetch('/api/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(formData)
  // });
});

// Smooth scroll for anchor links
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

// Header background on scroll
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.7)';
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// Set minimum date for visit date picker (today)
const visitDateInput = document.getElementById('visitDate');
const today = new Date().toISOString().split('T')[0];
visitDateInput.setAttribute('min', today);

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe talent cards and timeline items
document.querySelectorAll('.talent-card, .timeline-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(el);
});