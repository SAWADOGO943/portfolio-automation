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
      title: 'Remplissez votre agenda médical et réduisez les <span class="gradient-text">rendez-vous manqués</span>.',
      subtitle:
        "Je suis <strong>Steven Youssouf Sawadogo</strong>. J'aide les cliniques et cabinets médicaux à automatiser la prise de rendez-vous, envoyer des rappels patients fiables et répondre instantanément aux demandes d'information 24h/24.",
      m1Val: '< 2 min',
      m1Label: 'Réponse aux demandes patients',
      m2Val: '24/7',
      m2Label: 'Orientation & pré-accueil',
      m3Val: '-40%',
      m3Label: "D'absences grâce aux rappels",
    },
    hotel: {
      title: 'Multipliez vos réservations directes et <span class="gradient-text">fidélisez vos voyageurs</span>.',
      subtitle:
        'J’aide les hôtels et résidences à répondre rapidement aux demandes de réservation, accompagner leurs clients avant et pendant leur séjour et automatiser les relances.',
      m1Val: 'Demandes',
      m1Label: 'Réponses aux demandes de réservation',
      m2Val: 'Séjour',
      m2Label: 'Accompagnement des voyageurs',
      m3Val: 'Avis',
      m3Label: 'Collecte après le départ',
    },
    immobilier: {
      title: 'Qualifiez vos prospects et organisez des <span class="gradient-text">visites plus efficaces</span>.',
      subtitle:
        'J’aide les agences et promoteurs immobiliers à qualifier les demandes, planifier les visites et relancer leurs prospects sans laisser passer d’opportunité.',
      m1Val: 'Prospects',
      m1Label: 'Qualification des demandes',
      m2Val: 'Visites',
      m2Label: 'Planification des rendez-vous',
      m3Val: 'Suivi',
      m3Label: 'Relance des demandes',
    },
    boutique: {
      title: 'Transformez vos visiteurs en clients et développez votre <span class="gradient-text">boutique en ligne</span>.',
      subtitle:
        'J’aide les boutiques e-commerce à répondre aux questions sur leurs produits, suivre les commandes et relancer les paniers abandonnés grâce à des parcours automatisés.',
      m1Val: '24/7',
      m1Label: 'Réponse aux questions clients',
      m2Val: 'Commandes',
      m2Label: 'Suivi des achats',
      m3Val: 'Paniers',
      m3Label: 'Relance des paniers abandonnés',
    },
    restauration: {
      title: 'Attirez plus de clients et simplifiez la gestion de votre <span class="gradient-text">restaurant</span>.',
      subtitle:
        'J’aide les restaurants à répondre aux demandes, gérer les réservations et partager les informations pratiques sur leur menu et leurs horaires.',
      m1Val: 'Réservations',
      m1Label: 'Demandes de tables organisées',
      m2Val: '24/7',
      m2Label: 'Réponses aux questions courantes',
      m3Val: 'Suivi',
      m3Label: 'Confirmation et rappel des réservations',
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
