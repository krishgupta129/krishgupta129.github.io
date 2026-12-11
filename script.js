(() => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const progress = document.getElementById('scrollProgress');
  const year = document.getElementById('year');
  const toast = document.getElementById('toast');
  const modal = document.getElementById('certModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalIssuer = document.getElementById('modalIssuer');
  const modalOriginal = document.getElementById('modalOriginal');
  const modalVerify = document.getElementById('modalVerify');
  const modalClose = document.getElementById('modalClose');
  let previouslyFocused = null;

  year.textContent = new Date().getFullYear();

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  }));

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  document.querySelectorAll('.filter-button').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-button').forEach(b => b.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        const categories = card.dataset.category.split(' ');
        card.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
      });
    });
  });

  document.querySelectorAll('.cert-filter').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.cert-filter').forEach(b => b.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.certFilter;
      document.querySelectorAll('.cert-card').forEach(card => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
      });
    });
  });

  const openModal = card => {
    previouslyFocused = document.activeElement;
    modalImage.src = card.dataset.image;
    modalImage.alt = card.dataset.title + ' certificate preview';
    modalTitle.textContent = card.dataset.title;
    modalIssuer.textContent = card.dataset.issuer;
    modalOriginal.href = card.dataset.original;
    if (card.dataset.verify) {
      modalVerify.href = card.dataset.verify;
      modalVerify.hidden = false;
    } else {
      modalVerify.hidden = true;
      modalVerify.removeAttribute('href');
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    modalImage.src = '';
    if (previouslyFocused) previouslyFocused.focus();
  };
  document.querySelectorAll('.cert-card, .award-certificate').forEach(card => card.addEventListener('click', () => openModal(card)));
  modalClose.addEventListener('click', closeModal);
  modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  const copyButton = document.getElementById('copyEmail');
  copyButton.addEventListener('click', async () => {
    const address = 'krishgupta.28aug@gmail.com';
    try {
      await navigator.clipboard.writeText(address);
      toast.textContent = 'Email copied to clipboard';
    } catch (_) {
      toast.textContent = address;
    }
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2200);
  });
})();
