// JavaScript for animation, navigation, and interactivity

document.addEventListener('DOMContentLoaded', () => {
  const landingPage = document.getElementById('landing-page');
  const mainWebsite = document.getElementById('main-website');
  const skipBtn = document.getElementById('skip-intro');

  // Automatically hide landing page after 3 seconds
  setTimeout(() => {
    landingPage.style.display = 'none';
    mainWebsite.classList.remove('hidden');
  }, 3000);

  // Skip animation button event
  skipBtn.addEventListener('click', () => {
    landingPage.style.display = 'none';
    mainWebsite.classList.remove('hidden');
  });

  // Simple Navigation to show sections
  const navLinks = document.querySelectorAll('.nav-link');
  const contentSections = document.querySelectorAll('.content-section');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);

      contentSections.forEach(section => {
        section.classList.add('hidden');
      });

      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.remove('hidden');
      }

      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Contact form submission handling
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
  });
});
