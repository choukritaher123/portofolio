/* 1. WAIT FOR THE DOM TO LOAD*/
document.addEventListener('DOMContentLoaded', function () {

/* 2. YEAR UPDATE IN THE FOOTER */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
/* 3.NAVBAR — scroll effect (scrolled) */
  const navbar = document.getElementById('mainNav');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* 4. ACTIVE LINK IN THE NAVBAR ON SCROLL */
  const navLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');

  function highlightActiveNav() {
    let currentId = '';

    sections.forEach(function (section) {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNav, { passive: true });


  /*5. CLOSE THE MOBILE MENU AFTER A CLICK*/
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const navMenu   = document.getElementById('navMenu');
      const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
      if (bsCollapse && navMenu.classList.contains('show')) {
        bsCollapse.hide();
      }
    });
  });


  /*6. SCROLL ANIMATIONS (IntersectionObserver)
Triggers the .visible class on .fade-up elements*/
  const fadeElements = document.querySelectorAll('.fade-up');

  const fadeObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          //We stop observing once visible (one-shot animation)
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeElements.forEach(function (el) {
    fadeObserver.observe(el);
  });


  /*7.SKILL PROGRESS BARS
      Animated when the card comes into view*/
  const progressFills = document.querySelectorAll('.skill-progress-fill');

  const progressObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const fill  = entry.target;
          const width = fill.getAttribute('data-width') || '0';
          // Small delay for the CSS transition to be visible
          setTimeout(function () {
            fill.style.width = width + '%';
          }, 200);
          progressObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  progressFills.forEach(function (fill) {
    progressObserver.observe(fill);
  });


  /* 8. PROJECT FILTERS
        Show / hide maps according to the selected tag */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {

      // Update the active button
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      // Show / hide projects
      projectItems.forEach(function (item) {
        const tags = item.getAttribute('data-tags') || '';

        if (filter === 'all' || tags.includes(filter)) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });


  /* 9. FORM SUBMISSION & VALIDATION
      Client-side validation before simulated submission */
  const contactForm = document.getElementById('contactForm');
  const sendBtn     = document.getElementById('sendBtn');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); // Prevent actual sending (demo)

      // Native HTML validation
      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
        return;
      }

      // sending simulation
      sendBtn.disabled    = true;
      sendBtn.innerHTML   = '<i class="bi bi-hourglass-split me-2"></i>Envoi en cours…';

      setTimeout(function () {
        // Reset the form
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // Display the success message
        const firstName = document.getElementById('firstName');
        const prenom = firstName ? firstName.value || 'vous' : 'vous';
        formSuccess.textContent = '✅ Merci ' + prenom + ' ! Votre message a bien été envoyé.';
        formSuccess.classList.add('visible');

        // Reactivate the button
        sendBtn.disabled  = false;
        sendBtn.innerHTML = 'Envoyer <i class="bi bi-send ms-2"></i>';

        // Hide the message after 5 seconds
        setTimeout(function () {
          formSuccess.classList.remove('visible');
        }, 5000);

      }, 1500);
    });
  }

  /* 10. SMOOTH SCROLLING — anchor link
(Supplement to CSS scroll-behavior) */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = navbar ? navbar.offsetHeight : 70;
        const top  = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


}); // end DOMContentLoaded