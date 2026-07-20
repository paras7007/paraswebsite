/* =========================================================
   PARAS FURNITURE HOUSE — MAIN SCRIPT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Search panel toggle ---------- */
/* =========================================================
   PARAS FURNITURE HOUSE — MAIN SCRIPT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Search panel toggle ---------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');

  searchToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAccountDropdown();
    closeCartDrawer();
    searchPanel.classList.toggle('open');
    if (searchPanel.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 300);
    }
  });
  closeSearch.addEventListener('click', () => searchPanel.classList.remove('open'));

  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      showToast(`Searching for "${query}"...`);
      searchInput.value = '';
      searchPanel.classList.remove('open');
    }
  });

  /* ---------- Account dropdown ---------- */
  const accountToggle = document.getElementById('accountToggle');
  const accountDropdown = document.getElementById('accountDropdown');

  function closeAccountDropdown() {
    if (!accountToggle || !accountDropdown) return;
    accountDropdown.classList.remove('open');
    accountToggle.setAttribute('aria-expanded', 'false');
  }

  if (accountToggle && accountDropdown) {
    accountToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = accountDropdown.classList.contains('open');
      closeCartDrawer();
      searchPanel.classList.remove('open');
      accountDropdown.classList.toggle('open', !isOpen);
      accountToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    accountDropdown.querySelectorAll('.account-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const toastMsg = link.dataset.toast;
        if (toastMsg) {
          e.preventDefault();
          showToast(toastMsg);
        }
        closeAccountDropdown();
      });
    });
  }

  /* ---------- Cart drawer ---------- */
  const cartToggle = document.getElementById('cartToggle');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCart = document.getElementById('closeCart');
  const cartOverlay = document.getElementById('cartOverlay');

  function openCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.classList.add('open');
    cartOverlay && cartOverlay.classList.add('open');
    cartToggle && cartToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('open');
    cartOverlay && cartOverlay.classList.remove('open');
    cartToggle && cartToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (cartToggle && cartDrawer) {
    cartToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = cartDrawer.classList.contains('open');
      closeAccountDropdown();
      searchPanel.classList.remove('open');
      isOpen ? closeCartDrawer() : openCartDrawer();
    });
    closeCart && closeCart.addEventListener('click', closeCartDrawer);
    cartOverlay && cartOverlay.addEventListener('click', closeCartDrawer);
  }

  /* ---------- Close panels on outside click / Escape ---------- */
  document.addEventListener('click', (e) => {
    if (accountDropdown && accountDropdown.classList.contains('open') &&
        !accountDropdown.contains(e.target) && e.target !== accountToggle) {
      closeAccountDropdown();
    }
    if (searchPanel.classList.contains('open') &&
        !searchPanel.contains(e.target) && e.target !== searchToggle && !searchToggle.contains(e.target)) {
      searchPanel.classList.remove('open');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAccountDropdown();
      closeCartDrawer();
      searchPanel.classList.remove('open');
    }
  });

  /* ---------- Category filter (visual filter on the grid) ---------- */
  const filterButtons = document.querySelectorAll('.cat-filter');
  const filterNote = document.getElementById('filterNote');
  let activeFilter = null;

  filterButtons.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;

      if (activeFilter === filter) {
        // toggle off
        activeFilter = null;
        filterButtons.forEach(c => c.style.opacity = '1');
        filterNote.textContent = '';
        return;
      }

      activeFilter = filter;
      filterButtons.forEach(c => {
        c.style.opacity = c.dataset.filter === filter ? '1' : '.35';
      });
      const label = filter.charAt(0).toUpperCase() + filter.slice(1);
      filterNote.textContent = `Showing category: ${label} — click again to reset`;
    });
  });

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    {
      stars: '★★★★★',
      title: 'Good Quality! Highly recommended!',
      text: "Every piece feels solid and well finished — comfortable, sturdy, and exactly as pictured. It's rare to find furniture that looks this good and holds up this well every day.",
      img: 'profile-1.jpg',
      name: 'Eliza Evans',
      role: 'Interior Manager'
    },
    {
      stars: '★★★★★',
      title: 'Exceeded every expectation!',
      text: "From ordering to delivery, the whole experience felt premium. The finish on the wood is beautiful and it fit perfectly into our living room.",
      img: 'profile-3.jpg',
      name: 'Marcus Lee',
      role: 'Homeowner'
    },
    {
      stars: '★★★★★',
      title: 'Worth every penny.',
      text: "We furnished our entire lounge with pieces from here. Great craftsmanship, fast delivery, and the customer service team was genuinely helpful.",
      img: 'profile-4.jpg',
      name: 'Sara Malik',
      role: 'Design Consultant'
    }
  ];

  const testimonialStars = document.getElementById('testimonialStars');
  const testimonialTitle = document.getElementById('testimonialTitle');
  const testimonialText = document.getElementById('testimonialText');
  const testimonialImg = document.getElementById('testimonialImg');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const dotsWrap = document.getElementById('testimonialDots');

  let currentTestimonial = 0;

  if (testimonialStars && testimonialTitle && testimonialText && testimonialImg && testimonialName && testimonialRole && dotsWrap) {

  function renderTestimonial(index) {
    const t = testimonials[index];
    testimonialStars.textContent = t.stars;
    testimonialTitle.textContent = t.title;
    testimonialText.textContent = t.text;
    testimonialImg.src = t.img;
    testimonialImg.alt = t.name;
    testimonialName.textContent = t.name;
    testimonialRole.textContent = t.role;

    dotsWrap.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      renderTestimonial(currentTestimonial);
      resetAutoRotate();
    });
    dotsWrap.appendChild(dot);
  });

  let autoRotateInterval;
  function resetAutoRotate() {
    clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    }, 5000);
  }
  resetAutoRotate();

  } // end testimonial guard

  /* ---------- Newsletter form validation ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      showFormMessage('Please enter your email address.', true);
      return;
    }
    if (!emailRegex.test(value)) {
      showFormMessage('Please enter a valid email address.', true);
      return;
    }

    showFormMessage("Thanks for subscribing! Check your inbox soon.", false);
    showToast('Subscribed successfully!');
    newsletterForm.reset();
  });

  function showFormMessage(msg, isError) {
    newsletterMessage.textContent = msg;
    newsletterMessage.classList.toggle('error', isError);
  }

  /* ---------- Back to top button ---------- */
  const topButton = document.getElementById('topButton');
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Support search (Customer Service page) ---------- */
  const supportSearchForm = document.getElementById('supportSearchForm');
  if (supportSearchForm) {
    const supportSearchInput = document.getElementById('supportSearchInput');
    supportSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = supportSearchInput.value.trim();
      if (q) {
        showToast(`Searching help articles for "${q}"...`);
        document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ---------- Contact form validation (Contact page) ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const contactMessage = document.getElementById('contactFormMessage');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessageText').value.trim();

      const showContactMessage = (msg, isError) => {
        contactMessage.textContent = msg;
        contactMessage.classList.toggle('error', isError);
      };

      if (!name || !email || !message) {
        showContactMessage('Please fill in all required fields.', true);
        return;
      }
      if (!emailRegex.test(email)) {
        showContactMessage('Please enter a valid email address.', true);
        return;
      }

      showContactMessage("Thanks! We've received your message and will reply soon.", false);
      showToast('Message sent successfully!');
      contactForm.reset();
    });
  }

  /* ---------- Portfolio filter (Projects page) ---------- */
  const portfolioButtons = document.querySelectorAll('.portfolio-filter-bar button');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  if (portfolioButtons.length && portfolioCards.length) {
    portfolioButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        portfolioButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        portfolioCards.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});

  /* ---------- Category filter (visual filter on the grid) ---------- */
  const filterButtons = document.querySelectorAll('.cat-filter');
  const filterNote = document.getElementById('filterNote');
  let activeFilter = null;

  filterButtons.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;

      if (activeFilter === filter) {
        // toggle off
        activeFilter = null;
        filterButtons.forEach(c => c.style.opacity = '1');
        filterNote.textContent = '';
        return;
      }

      activeFilter = filter;
      filterButtons.forEach(c => {
        c.style.opacity = c.dataset.filter === filter ? '1' : '.35';
      });
      const label = filter.charAt(0).toUpperCase() + filter.slice(1);
      filterNote.textContent = `Showing category: ${label} — click again to reset`;
    });
  });

  /* ---------- Cart counter (demo) ---------- */
  const cartCount = document.getElementById('cartCount');
  let cartTotal = 0;
  document.querySelectorAll('.category-card, .btn-primary, .btn-dark').forEach(el => {
    // Only the "Shop Collection" / promo buttons act as quick-add demo triggers
  });

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    {
      stars: '★★★★★',
      title: 'Good Quality! Highly recommended!',
      text: "Every piece feels solid and well finished — comfortable, sturdy, and exactly as pictured. It's rare to find furniture that looks this good and holds up this well every day.",
      img: 'profile-1.jpg',
      name: 'Eliza Evans',
      role: 'Interior Manager'
    },
    {
      stars: '★★★★★',
      title: 'Exceeded every expectation!',
      text: "From ordering to delivery, the whole experience felt premium. The finish on the wood is beautiful and it fit perfectly into our living room.",
      img: 'profile-3.jpg',
      name: 'Marcus Lee',
      role: 'Homeowner'
    },
    {
      stars: '★★★★★',
      title: 'Worth every penny.',
      text: "We furnished our entire lounge with pieces from here. Great craftsmanship, fast delivery, and the customer service team was genuinely helpful.",
      img: 'profile-4.jpg',
      name: 'Sara Malik',
      role: 'Design Consultant'
    }
  ];

  const testimonialStars = document.getElementById('testimonialStars');
  const testimonialTitle = document.getElementById('testimonialTitle');
  const testimonialText = document.getElementById('testimonialText');
  const testimonialImg = document.getElementById('testimonialImg');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const dotsWrap = document.getElementById('testimonialDots');

  let currentTestimonial = 0;

  function renderTestimonial(index) {
    const t = testimonials[index];
    testimonialStars.textContent = t.stars;
    testimonialTitle.textContent = t.title;
    testimonialText.textContent = t.text;
    testimonialImg.src = t.img;
    testimonialImg.alt = t.name;
    testimonialName.textContent = t.name;
    testimonialRole.textContent = t.role;

    dotsWrap.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      renderTestimonial(currentTestimonial);
      resetAutoRotate();
    });
    dotsWrap.appendChild(dot);
  });

  let autoRotateInterval;
  function resetAutoRotate() {
    clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    }, 5000);
  }
  resetAutoRotate();

  /* ---------- Newsletter form validation ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      showFormMessage('Please enter your email address.', true);
      return;
    }
    if (!emailRegex.test(value)) {
      showFormMessage('Please enter a valid email address.', true);
      return;
    }

    showFormMessage("Thanks for subscribing! Check your inbox soon.", false);
    showToast('Subscribed successfully!');
    newsletterForm.reset();
  });

  function showFormMessage(msg, isError) {
    newsletterMessage.textContent = msg;
    newsletterMessage.classList.toggle('error', isError);
  }

  /* ---------- Back to top button ---------- */
  const topButton = document.getElementById('topButton');
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});


/* =========================================================
   PARAS FURNITURE HOUSE — MAIN SCRIPT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Search panel toggle ---------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');

  searchToggle.addEventListener('click', () => {
    searchPanel.classList.toggle('open');
    if (searchPanel.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 300);
    }
  });
  closeSearch.addEventListener('click', () => searchPanel.classList.remove('open'));

  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      showToast(`Searching for "${query}"...`);
      searchInput.value = '';
      searchPanel.classList.remove('open');
    }
  });

  /* ---------- Category filter (visual filter on the grid) ---------- */
  const filterButtons = document.querySelectorAll('.cat-filter');
  const filterNote = document.getElementById('filterNote');
  let activeFilter = null;

  filterButtons.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;

      if (activeFilter === filter) {
        // toggle off
        activeFilter = null;
        filterButtons.forEach(c => c.style.opacity = '1');
        filterNote.textContent = '';
        return;
      }

      activeFilter = filter;
      filterButtons.forEach(c => {
        c.style.opacity = c.dataset.filter === filter ? '1' : '.35';
      });
      const label = filter.charAt(0).toUpperCase() + filter.slice(1);
      filterNote.textContent = `Showing category: ${label} — click again to reset`;
    });
  });

  /* ---------- Cart counter (demo) ---------- */
  const cartCount = document.getElementById('cartCount');
  let cartTotal = 0;
  document.querySelectorAll('.category-card, .btn-primary, .btn-dark').forEach(el => {
    // Only the "Shop Collection" / promo buttons act as quick-add demo triggers
  });

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    {
      stars: '★★★★★',
      title: 'Good Quality! Highly recommended!',
      text: "Every piece feels solid and well finished — comfortable, sturdy, and exactly as pictured. It's rare to find furniture that looks this good and holds up this well every day.",
      img: 'profile-1.jpg',
      name: 'Eliza Evans',
      role: 'Interior Manager'
    },
    {
      stars: '★★★★★',
      title: 'Exceeded every expectation!',
      text: "From ordering to delivery, the whole experience felt premium. The finish on the wood is beautiful and it fit perfectly into our living room.",
      img: 'profile-3.jpg',
      name: 'Marcus Lee',
      role: 'Homeowner'
    },
    {
      stars: '★★★★★',
      title: 'Worth every penny.',
      text: "We furnished our entire lounge with pieces from here. Great craftsmanship, fast delivery, and the customer service team was genuinely helpful.",
      img: 'profile-4.jpg',
      name: 'Sara Malik',
      role: 'Design Consultant'
    }
  ];

  const testimonialStars = document.getElementById('testimonialStars');
  const testimonialTitle = document.getElementById('testimonialTitle');
  const testimonialText = document.getElementById('testimonialText');
  const testimonialImg = document.getElementById('testimonialImg');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const dotsWrap = document.getElementById('testimonialDots');

  let currentTestimonial = 0;

  if (testimonialStars && testimonialTitle && testimonialText && testimonialImg && testimonialName && testimonialRole && dotsWrap) {

  function renderTestimonial(index) {
    const t = testimonials[index];
    testimonialStars.textContent = t.stars;
    testimonialTitle.textContent = t.title;
    testimonialText.textContent = t.text;
    testimonialImg.src = t.img;
    testimonialImg.alt = t.name;
    testimonialName.textContent = t.name;
    testimonialRole.textContent = t.role;

    dotsWrap.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      renderTestimonial(currentTestimonial);
      resetAutoRotate();
    });
    dotsWrap.appendChild(dot);
  });

  let autoRotateInterval;
  function resetAutoRotate() {
    clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    }, 5000);
  }
  resetAutoRotate();

  } // end testimonial guard

  /* ---------- Newsletter form validation ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      showFormMessage('Please enter your email address.', true);
      return;
    }
    if (!emailRegex.test(value)) {
      showFormMessage('Please enter a valid email address.', true);
      return;
    }

    showFormMessage("Thanks for subscribing! Check your inbox soon.", false);
    showToast('Subscribed successfully!');
    newsletterForm.reset();
  });

  function showFormMessage(msg, isError) {
    newsletterMessage.textContent = msg;
    newsletterMessage.classList.toggle('error', isError);
  }

  /* ---------- Back to top button ---------- */
  const topButton = document.getElementById('topButton');
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});

/* =========================================================
   PARAS FURNITURE HOUSE — MAIN SCRIPT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Search panel toggle ---------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');

  searchToggle.addEventListener('click', () => {
    searchPanel.classList.toggle('open');
    if (searchPanel.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 300);
    }
  });
  closeSearch.addEventListener('click', () => searchPanel.classList.remove('open'));

  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      showToast(`Searching for "${query}"...`);
      searchInput.value = '';
      searchPanel.classList.remove('open');
    }
  });

  /* ---------- Category filter (visual filter on the grid) ---------- */
  const filterButtons = document.querySelectorAll('.cat-filter');
  const filterNote = document.getElementById('filterNote');
  let activeFilter = null;

  filterButtons.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;

      if (activeFilter === filter) {
        // toggle off
        activeFilter = null;
        filterButtons.forEach(c => c.style.opacity = '1');
        filterNote.textContent = '';
        return;
      }

      activeFilter = filter;
      filterButtons.forEach(c => {
        c.style.opacity = c.dataset.filter === filter ? '1' : '.35';
      });
      const label = filter.charAt(0).toUpperCase() + filter.slice(1);
      filterNote.textContent = `Showing category: ${label} — click again to reset`;
    });
  });

  /* ---------- Cart counter (demo) ---------- */
  const cartCount = document.getElementById('cartCount');
  let cartTotal = 0;
  document.querySelectorAll('.category-card, .btn-primary, .btn-dark').forEach(el => {
    // Only the "Shop Collection" / promo buttons act as quick-add demo triggers
  });

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    {
      stars: '★★★★★',
      title: 'Good Quality! Highly recommended!',
      text: "Every piece feels solid and well finished — comfortable, sturdy, and exactly as pictured. It's rare to find furniture that looks this good and holds up this well every day.",
      img: 'profile-1.jpg',
      name: 'Eliza Evans',
      role: 'Interior Manager'
    },
    {
      stars: '★★★★★',
      title: 'Exceeded every expectation!',
      text: "From ordering to delivery, the whole experience felt premium. The finish on the wood is beautiful and it fit perfectly into our living room.",
      img: 'profile-3.jpg',
      name: 'Marcus Lee',
      role: 'Homeowner'
    },
    {
      stars: '★★★★★',
      title: 'Worth every penny.',
      text: "We furnished our entire lounge with pieces from here. Great craftsmanship, fast delivery, and the customer service team was genuinely helpful.",
      img: 'profile-4.jpg',
      name: 'Sara Malik',
      role: 'Design Consultant'
    }
  ];

  const testimonialStars = document.getElementById('testimonialStars');
  const testimonialTitle = document.getElementById('testimonialTitle');
  const testimonialText = document.getElementById('testimonialText');
  const testimonialImg = document.getElementById('testimonialImg');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const dotsWrap = document.getElementById('testimonialDots');

  let currentTestimonial = 0;

  if (testimonialStars && testimonialTitle && testimonialText && testimonialImg && testimonialName && testimonialRole && dotsWrap) {

  function renderTestimonial(index) {
    const t = testimonials[index];
    testimonialStars.textContent = t.stars;
    testimonialTitle.textContent = t.title;
    testimonialText.textContent = t.text;
    testimonialImg.src = t.img;
    testimonialImg.alt = t.name;
    testimonialName.textContent = t.name;
    testimonialRole.textContent = t.role;

    dotsWrap.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      renderTestimonial(currentTestimonial);
      resetAutoRotate();
    });
    dotsWrap.appendChild(dot);
  });

  let autoRotateInterval;
  function resetAutoRotate() {
    clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    }, 5000);
  }
  resetAutoRotate();

  } // end testimonial guard

  /* ---------- Newsletter form validation ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      showFormMessage('Please enter your email address.', true);
      return;
    }
    if (!emailRegex.test(value)) {
      showFormMessage('Please enter a valid email address.', true);
      return;
    }

    showFormMessage("Thanks for subscribing! Check your inbox soon.", false);
    showToast('Subscribed successfully!');
    newsletterForm.reset();
  });

  function showFormMessage(msg, isError) {
    newsletterMessage.textContent = msg;
    newsletterMessage.classList.toggle('error', isError);
  }

  /* ---------- Back to top button ---------- */
  const topButton = document.getElementById('topButton');
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});

/* =========================================================
   PARAS FURNITURE HOUSE — MAIN SCRIPT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Search panel toggle ---------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');

  searchToggle.addEventListener('click', () => {
    searchPanel.classList.toggle('open');
    if (searchPanel.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 300);
    }
  });
  closeSearch.addEventListener('click', () => searchPanel.classList.remove('open'));

  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      showToast(`Searching for "${query}"...`);
      searchInput.value = '';
      searchPanel.classList.remove('open');
    }
  });

  /* ---------- Category filter (visual filter on the grid) ---------- */
  const filterButtons = document.querySelectorAll('.cat-filter');
  const filterNote = document.getElementById('filterNote');
  let activeFilter = null;

  filterButtons.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;

      if (activeFilter === filter) {
        // toggle off
        activeFilter = null;
        filterButtons.forEach(c => c.style.opacity = '1');
        filterNote.textContent = '';
        return;
      }

      activeFilter = filter;
      filterButtons.forEach(c => {
        c.style.opacity = c.dataset.filter === filter ? '1' : '.35';
      });
      const label = filter.charAt(0).toUpperCase() + filter.slice(1);
      filterNote.textContent = `Showing category: ${label} — click again to reset`;
    });
  });

  /* ---------- Cart counter (demo) ---------- */
  const cartCount = document.getElementById('cartCount');
  let cartTotal = 0;
  document.querySelectorAll('.category-card, .btn-primary, .btn-dark').forEach(el => {
    // Only the "Shop Collection" / promo buttons act as quick-add demo triggers
  });

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    {
      stars: '★★★★★',
      title: 'Good Quality! Highly recommended!',
      text: "Every piece feels solid and well finished — comfortable, sturdy, and exactly as pictured. It's rare to find furniture that looks this good and holds up this well every day.",
      img: 'profile-1.jpg',
      name: 'Eliza Evans',
      role: 'Interior Manager'
    },
    {
      stars: '★★★★★',
      title: 'Exceeded every expectation!',
      text: "From ordering to delivery, the whole experience felt premium. The finish on the wood is beautiful and it fit perfectly into our living room.",
      img: 'profile-3.jpg',
      name: 'Marcus Lee',
      role: 'Homeowner'
    },
    {
      stars: '★★★★★',
      title: 'Worth every penny.',
      text: "We furnished our entire lounge with pieces from here. Great craftsmanship, fast delivery, and the customer service team was genuinely helpful.",
      img: 'profile-4.jpg',
      name: 'Sara Malik',
      role: 'Design Consultant'
    }
  ];

  const testimonialStars = document.getElementById('testimonialStars');
  const testimonialTitle = document.getElementById('testimonialTitle');
  const testimonialText = document.getElementById('testimonialText');
  const testimonialImg = document.getElementById('testimonialImg');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const dotsWrap = document.getElementById('testimonialDots');

  let currentTestimonial = 0;

  if (testimonialStars && testimonialTitle && testimonialText && testimonialImg && testimonialName && testimonialRole && dotsWrap) {

  function renderTestimonial(index) {
    const t = testimonials[index];
    testimonialStars.textContent = t.stars;
    testimonialTitle.textContent = t.title;
    testimonialText.textContent = t.text;
    testimonialImg.src = t.img;
    testimonialImg.alt = t.name;
    testimonialName.textContent = t.name;
    testimonialRole.textContent = t.role;

    dotsWrap.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      renderTestimonial(currentTestimonial);
      resetAutoRotate();
    });
    dotsWrap.appendChild(dot);
  });

  let autoRotateInterval;
  function resetAutoRotate() {
    clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    }, 5000);
  }
  resetAutoRotate();

  } // end testimonial guard

  /* ---------- Newsletter form validation ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      showFormMessage('Please enter your email address.', true);
      return;
    }
    if (!emailRegex.test(value)) {
      showFormMessage('Please enter a valid email address.', true);
      return;
    }

    showFormMessage("Thanks for subscribing! Check your inbox soon.", false);
    showToast('Subscribed successfully!');
    newsletterForm.reset();
  });

  function showFormMessage(msg, isError) {
    newsletterMessage.textContent = msg;
    newsletterMessage.classList.toggle('error', isError);
  }

  /* ---------- Back to top button ---------- */
  const topButton = document.getElementById('topButton');
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Portfolio filter (Projects page) ---------- */
  const portfolioButtons = document.querySelectorAll('.portfolio-filter-bar button');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  if (portfolioButtons.length && portfolioCards.length) {
    portfolioButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        portfolioButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        portfolioCards.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});

/* =========================================================
   PARAS FURNITURE HOUSE — MAIN SCRIPT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Search panel toggle ---------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');

  searchToggle.addEventListener('click', () => {
    searchPanel.classList.toggle('open');
    if (searchPanel.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 300);
    }
  });
  closeSearch.addEventListener('click', () => searchPanel.classList.remove('open'));

  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      showToast(`Searching for "${query}"...`);
      searchInput.value = '';
      searchPanel.classList.remove('open');
    }
  });

  /* ---------- Category filter (visual filter on the grid) ---------- */
  const filterButtons = document.querySelectorAll('.cat-filter');
  const filterNote = document.getElementById('filterNote');
  let activeFilter = null;

  filterButtons.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;

      if (activeFilter === filter) {
        // toggle off
        activeFilter = null;
        filterButtons.forEach(c => c.style.opacity = '1');
        filterNote.textContent = '';
        return;
      }

      activeFilter = filter;
      filterButtons.forEach(c => {
        c.style.opacity = c.dataset.filter === filter ? '1' : '.35';
      });
      const label = filter.charAt(0).toUpperCase() + filter.slice(1);
      filterNote.textContent = `Showing category: ${label} — click again to reset`;
    });
  });

  /* ---------- Cart counter (demo) ---------- */
  const cartCount = document.getElementById('cartCount');
  let cartTotal = 0;
  document.querySelectorAll('.category-card, .btn-primary, .btn-dark').forEach(el => {
    // Only the "Shop Collection" / promo buttons act as quick-add demo triggers
  });

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    {
      stars: '★★★★★',
      title: 'Good Quality! Highly recommended!',
      text: "Every piece feels solid and well finished — comfortable, sturdy, and exactly as pictured. It's rare to find furniture that looks this good and holds up this well every day.",
      img: 'profile-1.jpg',
      name: 'Eliza Evans',
      role: 'Interior Manager'
    },
    {
      stars: '★★★★★',
      title: 'Exceeded every expectation!',
      text: "From ordering to delivery, the whole experience felt premium. The finish on the wood is beautiful and it fit perfectly into our living room.",
      img: 'profile-3.jpg',
      name: 'Marcus Lee',
      role: 'Homeowner'
    },
    {
      stars: '★★★★★',
      title: 'Worth every penny.',
      text: "We furnished our entire lounge with pieces from here. Great craftsmanship, fast delivery, and the customer service team was genuinely helpful.",
      img: 'profile-4.jpg',
      name: 'Sara Malik',
      role: 'Design Consultant'
    }
  ];

  const testimonialStars = document.getElementById('testimonialStars');
  const testimonialTitle = document.getElementById('testimonialTitle');
  const testimonialText = document.getElementById('testimonialText');
  const testimonialImg = document.getElementById('testimonialImg');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const dotsWrap = document.getElementById('testimonialDots');

  let currentTestimonial = 0;

  if (testimonialStars && testimonialTitle && testimonialText && testimonialImg && testimonialName && testimonialRole && dotsWrap) {

  function renderTestimonial(index) {
    const t = testimonials[index];
    testimonialStars.textContent = t.stars;
    testimonialTitle.textContent = t.title;
    testimonialText.textContent = t.text;
    testimonialImg.src = t.img;
    testimonialImg.alt = t.name;
    testimonialName.textContent = t.name;
    testimonialRole.textContent = t.role;

    dotsWrap.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      renderTestimonial(currentTestimonial);
      resetAutoRotate();
    });
    dotsWrap.appendChild(dot);
  });

  let autoRotateInterval;
  function resetAutoRotate() {
    clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    }, 5000);
  }
  resetAutoRotate();

  } // end testimonial guard

  /* ---------- Newsletter form validation ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      showFormMessage('Please enter your email address.', true);
      return;
    }
    if (!emailRegex.test(value)) {
      showFormMessage('Please enter a valid email address.', true);
      return;
    }

    showFormMessage("Thanks for subscribing! Check your inbox soon.", false);
    showToast('Subscribed successfully!');
    newsletterForm.reset();
  });

  function showFormMessage(msg, isError) {
    newsletterMessage.textContent = msg;
    newsletterMessage.classList.toggle('error', isError);
  }

  /* ---------- Back to top button ---------- */
  const topButton = document.getElementById('topButton');
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Contact form validation (Contact page) ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const contactMessage = document.getElementById('contactFormMessage');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessageText').value.trim();

      const showContactMessage = (msg, isError) => {
        contactMessage.textContent = msg;
        contactMessage.classList.toggle('error', isError);
      };

      if (!name || !email || !message) {
        showContactMessage('Please fill in all required fields.', true);
        return;
      }
      if (!emailRegex.test(email)) {
        showContactMessage('Please enter a valid email address.', true);
        return;
      }

      showContactMessage("Thanks! We've received your message and will reply soon.", false);
      showToast('Message sent successfully!');
      contactForm.reset();
    });
  }

  /* ---------- Portfolio filter (Projects page) ---------- */
  const portfolioButtons = document.querySelectorAll('.portfolio-filter-bar button');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  if (portfolioButtons.length && portfolioCards.length) {
    portfolioButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        portfolioButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        portfolioCards.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});

/* =========================================================
   PARAS FURNITURE HOUSE — MAIN SCRIPT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1200);

  /* ---------- Sticky header shrink ---------- */
  const header = document.getElementById('header');
  const onScrollHeader = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Search panel toggle ---------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');

  searchToggle.addEventListener('click', () => {
    searchPanel.classList.toggle('open');
    if (searchPanel.classList.contains('open')) {
      setTimeout(() => searchInput.focus(), 300);
    }
  });
  closeSearch.addEventListener('click', () => searchPanel.classList.remove('open'));

  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      showToast(`Searching for "${query}"...`);
      searchInput.value = '';
      searchPanel.classList.remove('open');
    }
  });

  /* ---------- Category filter (visual filter on the grid) ---------- */
  const filterButtons = document.querySelectorAll('.cat-filter');
  const filterNote = document.getElementById('filterNote');
  let activeFilter = null;

  filterButtons.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;

      if (activeFilter === filter) {
        // toggle off
        activeFilter = null;
        filterButtons.forEach(c => c.style.opacity = '1');
        filterNote.textContent = '';
        return;
      }

      activeFilter = filter;
      filterButtons.forEach(c => {
        c.style.opacity = c.dataset.filter === filter ? '1' : '.35';
      });
      const label = filter.charAt(0).toUpperCase() + filter.slice(1);
      filterNote.textContent = `Showing category: ${label} — click again to reset`;
    });
  });

  /* ---------- Cart counter (demo) ---------- */
  const cartCount = document.getElementById('cartCount');
  let cartTotal = 0;
  document.querySelectorAll('.category-card, .btn-primary, .btn-dark').forEach(el => {
    // Only the "Shop Collection" / promo buttons act as quick-add demo triggers
  });

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    {
      stars: '★★★★★',
      title: 'Good Quality! Highly recommended!',
      text: "Every piece feels solid and well finished — comfortable, sturdy, and exactly as pictured. It's rare to find furniture that looks this good and holds up this well every day.",
      img: 'profile-1.jpg',
      name: 'Eliza Evans',
      role: 'Interior Manager'
    },
    {
      stars: '★★★★★',
      title: 'Exceeded every expectation!',
      text: "From ordering to delivery, the whole experience felt premium. The finish on the wood is beautiful and it fit perfectly into our living room.",
      img: 'profile-3.jpg',
      name: 'Marcus Lee',
      role: 'Homeowner'
    },
    {
      stars: '★★★★★',
      title: 'Worth every penny.',
      text: "We furnished our entire lounge with pieces from here. Great craftsmanship, fast delivery, and the customer service team was genuinely helpful.",
      img: 'profile-4.jpg',
      name: 'Sara Malik',
      role: 'Design Consultant'
    }
  ];

  const testimonialStars = document.getElementById('testimonialStars');
  const testimonialTitle = document.getElementById('testimonialTitle');
  const testimonialText = document.getElementById('testimonialText');
  const testimonialImg = document.getElementById('testimonialImg');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const dotsWrap = document.getElementById('testimonialDots');

  let currentTestimonial = 0;

  if (testimonialStars && testimonialTitle && testimonialText && testimonialImg && testimonialName && testimonialRole && dotsWrap) {

  function renderTestimonial(index) {
    const t = testimonials[index];
    testimonialStars.textContent = t.stars;
    testimonialTitle.textContent = t.title;
    testimonialText.textContent = t.text;
    testimonialImg.src = t.img;
    testimonialImg.alt = t.name;
    testimonialName.textContent = t.name;
    testimonialRole.textContent = t.role;

    dotsWrap.querySelectorAll('button').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      renderTestimonial(currentTestimonial);
      resetAutoRotate();
    });
    dotsWrap.appendChild(dot);
  });

  let autoRotateInterval;
  function resetAutoRotate() {
    clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    }, 5000);
  }
  resetAutoRotate();

  } // end testimonial guard

  /* ---------- Newsletter form validation ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMessage = document.getElementById('newsletterMessage');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = newsletterEmail.value.trim();

    if (!value) {
      showFormMessage('Please enter your email address.', true);
      return;
    }
    if (!emailRegex.test(value)) {
      showFormMessage('Please enter a valid email address.', true);
      return;
    }

    showFormMessage("Thanks for subscribing! Check your inbox soon.", false);
    showToast('Subscribed successfully!');
    newsletterForm.reset();
  });

  function showFormMessage(msg, isError) {
    newsletterMessage.textContent = msg;
    newsletterMessage.classList.toggle('error', isError);
  }

  /* ---------- Back to top button ---------- */
  const topButton = document.getElementById('topButton');
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- Support search (Customer Service page) ---------- */
  const supportSearchForm = document.getElementById('supportSearchForm');
  if (supportSearchForm) {
    const supportSearchInput = document.getElementById('supportSearchInput');
    supportSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = supportSearchInput.value.trim();
      if (q) {
        showToast(`Searching help articles for "${q}"...`);
        document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ---------- Contact form validation (Contact page) ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const contactMessage = document.getElementById('contactFormMessage');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessageText').value.trim();

      const showContactMessage = (msg, isError) => {
        contactMessage.textContent = msg;
        contactMessage.classList.toggle('error', isError);
      };

      if (!name || !email || !message) {
        showContactMessage('Please fill in all required fields.', true);
        return;
      }
      if (!emailRegex.test(email)) {
        showContactMessage('Please enter a valid email address.', true);
        return;
      }

      showContactMessage("Thanks! We've received your message and will reply soon.", false);
      showToast('Message sent successfully!');
      contactForm.reset();
    });
  }

  /* ---------- Portfolio filter (Projects page) ---------- */
  const portfolioButtons = document.querySelectorAll('.portfolio-filter-bar button');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  if (portfolioButtons.length && portfolioCards.length) {
    portfolioButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        portfolioButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        portfolioCards.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !show);
        });
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});