document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const glow = document.querySelector('.cursor-glow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (event) => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    });
  }

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sectorContent = {
    clinique: {
      title: 'Accueillez chaque patient plus facilement et réduisez les <span class="gradient-text">rendez-vous manqués</span>.',
      subtitle:
        "Automatisez l'accueil des demandes, les rappels et le suivi pour libérer du temps à votre équipe tout en accompagnant mieux vos patients.",
      m1Val: 'Patients',
      m1Label: 'mieux accompagnés',
      m2Val: 'Rappels',
      m2Label: 'avant chaque rendez-vous',
      m3Val: 'Suivi',
      m3Label: 'après chaque consultation',
    },
    hotel: {
      title: 'Offrez un séjour plus fluide et transformez les demandes en <span class="gradient-text">réservations</span>.',
      subtitle:
        'Répondez aux voyageurs, partagez les informations pratiques et gardez le contact avant, pendant et après leur séjour.',
      m1Val: 'Réservations',
      m1Label: 'demandes mieux suivies',
      m2Val: 'Séjour',
      m2Label: 'informations utiles accessibles',
      m3Val: 'Fidélité',
      m3Label: 'messages après le départ',
    },
    immobilier: {
      title: 'Suivez mieux vos prospects et organisez des <span class="gradient-text">visites plus utiles</span>.',
      subtitle:
        'Centralisez les demandes, comprenez les besoins de chaque acheteur ou locataire et assurez un suivi régulier jusqu’à la visite.',
      m1Val: 'Prospects',
      m1Label: 'demandes mieux qualifiées',
      m2Val: 'Visites',
      m2Label: 'organisées plus simplement',
      m3Val: 'Relances',
      m3Label: 'sans oublier les contacts',
    },
    boutique: {
      title: 'Répondez plus vite et faites revenir vos clients dans votre <span class="gradient-text">boutique en ligne</span>.',
      subtitle:
        'Accompagnez les clients dans leurs achats, donnez des nouvelles de leurs commandes et relancez les paniers au bon moment.',
      m1Val: 'Clients',
      m1Label: 'mieux accompagnés',
      m2Val: 'Commandes',
      m2Label: 'suivies plus simplement',
      m3Val: 'Paniers',
      m3Label: 'relancés au bon moment',
    },
    restauration: {
      title: 'Attirez plus de clients et simplifiez la gestion de votre <span class="gradient-text">restaurant</span>.',
      subtitle:
        'Répondez aux questions sur vos horaires et votre menu, facilitez les réservations et gardez le lien avec vos clients.',
      m1Val: 'Réservations',
      m1Label: 'demandes de tables organisées',
      m2Val: 'Questions',
      m2Label: 'horaires et menus accessibles',
      m3Val: 'Fidélité',
      m3Label: 'encourager les clients à revenir',
    },
  };

  const sectorButtons = document.querySelectorAll('.sector-pill');

  sectorButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const content = sectorContent[button.dataset.sector];
      if (!content) {
        return;
      }

      document.getElementById('heroTitle').innerHTML = content.title;
      document.getElementById('heroSubtitle').innerHTML = content.subtitle;
      document.getElementById('metric1Val').textContent = content.m1Val;
      document.getElementById('metric1Label').textContent = content.m1Label;
      document.getElementById('metric2Val').textContent = content.m2Val;
      document.getElementById('metric2Label').textContent = content.m2Label;
      document.getElementById('metric3Val').textContent = content.m3Val;
      document.getElementById('metric3Label').textContent = content.m3Label;

      sectorButtons.forEach((sectorButton) => {
        sectorButton.classList.toggle('active', sectorButton === button);
      });
    });
  });

  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        filterButton.classList.toggle('active', filterButton === button);
      });

      projectCards.forEach((card) => {
        card.hidden =
          filter !== 'all' && card.dataset.category !== filter;
      });
    });
  });

  const leadsRange = document.getElementById('leadsRange');
  const leadsOutput = document.getElementById('leadsOutput');
  const hoursSaved = document.getElementById('hoursSaved');
  const autoMessages = document.getElementById('autoMessages');

  if (leadsRange && leadsOutput && hoursSaved && autoMessages) {
    const updateSimulator = () => {
      const leads = Number(leadsRange.value);
      leadsOutput.textContent = `${leads} demandes`;
      hoursSaved.textContent = `${Math.round(leads / 4)} h`;
      autoMessages.textContent = String(leads * 5);
    };

    leadsRange.addEventListener('input', updateSimulator);
    updateSimulator();
  }

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('visible'));
  }
});
