document.addEventListener('DOMContentLoaded', () => {
  // 1. Smooth scrolling for navigation links with sticky header offset
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });

  // 2. Highlight active navigation link while scrolling
  const sections = document.querySelectorAll('section[id]');

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 0) + 80;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const navLink = document.querySelector(`nav a[href="#${id}"]`);

      if (navLink) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // 3. Smooth scroll-reveal animations using IntersectionObserver
  const revealTargets = document.querySelectorAll(
    'section, .project-card, .experience-container .container, .skill'
  );

  revealTargets.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));

  // 4. Smooth contact form feedback
  const contactForm = document.querySelector('.flip-card__form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      const action = contactForm.getAttribute('action') || '';
      if (action.includes('your-form-id')) {
        e.preventDefault();
        const btn = contactForm.querySelector('.flip-card__btn');
        if (btn) {
          const originalText = btn.textContent;
          btn.textContent = 'Sent!';
          btn.disabled = true;
          contactForm.reset();
          setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
          }, 2500);
        }
      }
    });
  }
});
