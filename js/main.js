// Nav scroll effect
const navbar = document.getElementById('navbar');
if (navbar) window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

// Carousel functionality
(function() {
  const images = document.querySelectorAll('.carousel-image');
  const dots = document.querySelectorAll('.carousel-dot');
  const labels = document.querySelectorAll('.carousel-label');
  let currentIndex = 0;
  let autoplayInterval;

  function showImage(index) {
    // Remove active class from all
    images.forEach(img => img.classList.remove('carousel-active'));
    dots.forEach(dot => dot.classList.remove('carousel-dot-active'));
    labels.forEach(label => label.classList.remove('carousel-label-active'));
    
    // Add active class to current
    images[index].classList.add('carousel-active');
    dots[index].classList.add('carousel-dot-active');
    labels[index].classList.add('carousel-label-active');
    
    currentIndex = index;
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }

  function startAutoplay() {
    autoplayInterval = setInterval(nextImage, 4000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  // Dot click handlers
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showImage(index);
      resetAutoplay();
    });
  });

  // Start autoplay
  startAutoplay();
})();


// EmailJS initialization and form submission
(function() {
  function initEmailJS() {
    if (window.emailjs && !window.emailjs.__ypascent_initialized) {
      emailjs.init("1bDA6vW1zOjHQYXeL");
      window.emailjs.__ypascent_initialized = true;
    }
  }

  if (window.emailjs) {
    initEmailJS();
  }

  document.addEventListener('DOMContentLoaded', initEmailJS);
  window.addEventListener('load', initEmailJS);

  const emailJsCheck = setInterval(() => {
    if (window.emailjs) {
      initEmailJS();
      clearInterval(emailJsCheck);
    }
  }, 200);
})();

function setFormStatus(msg) {
  var el = document.getElementById('form-status');
  if (el) { el.textContent = msg; } else { alert(msg); }
}
function sendEmail(event) {
  event.preventDefault();
  if (!window.emailjs || !window.emailjs.__ypascent_initialized) {
    setFormStatus('Email service is not loaded yet. Please wait a moment and try again, or email hr@ypascent.com directly.');
    return;
  }
  emailjs.sendForm('service_ilp7779', 'template_kkr3z12', event.target)
    .then(function() {
      setFormStatus('Application submitted successfully! We will get back to you soon.');
      document.getElementById('contactForm').reset();
    }, function(error) {
      setFormStatus('Failed to send. Please email hr@ypascent.com directly.');
    });
}

// Mobile menu + auto year (2026-12-17)
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  var toggle = document.querySelector('.menu-toggle');
  var links = document.getElementById('primary-nav');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }
  // Reveal fallback: if IntersectionObserver unavailable, show everything
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }
});
