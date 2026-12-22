// Logique interactive sobre — Portfolio technique Edgar Ferat

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sélecteur technique du Hero (3 onglets des réalisations d'Edgar)
  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  const heroPanels = document.querySelectorAll('[data-hero-panel]');

  if (heroTabs.length > 0 && heroPanels.length > 0) {
    heroTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-hero-tab');

        heroTabs.forEach((btn) => {
          const isSelected = btn.getAttribute('data-hero-tab') === target;
          btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
          if (isSelected) {
            btn.classList.add('bg-[#1a1e28]', 'text-white', 'border-orange-500/50');
            btn.classList.remove('text-slate-400', 'border-transparent');
          } else {
            btn.classList.remove('bg-[#1a1e28]', 'text-white', 'border-orange-500/50');
            btn.classList.add('text-slate-400', 'border-transparent');
          }
        });

        heroPanels.forEach((panel) => {
          if (panel.getAttribute('data-hero-panel') === target) {
            panel.classList.remove('hidden');
          } else {
            panel.classList.add('hidden');
          }
        });
      });
    });
  }

  // 2. Défilement fluide sur les ancres internes
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // 3. Formulaire mailto éventuel (sans accent sur Edgar Ferat)
  const contactForm = document.getElementById('quick-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const subject = encodeURIComponent(
        document.getElementById('contact-subject')?.value || 'Contact Opportunité — Edgar Ferat'
      );
      const body = encodeURIComponent(document.getElementById('contact-body')?.value || '');
      window.location.href = `mailto:edgarferat@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
