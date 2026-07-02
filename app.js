(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  // Loading screen
  window.addEventListener('load', () => {
    const loading = $('#loading');
    if (!loading) return;
    loading.style.opacity = '0';
    loading.style.transition = 'opacity .45s ease';
    setTimeout(() => loading.remove(), 520);
  });

  // Cursor effects
  const cursor = $('#cursor');
  const cursorRing = $('#cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  if (cursor && cursorRing && !window.matchMedia('(pointer: coarse)').matches) {
    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    }, { passive: true });

    const animate = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    };
    animate();

    const hoverables = $$('a, button, input, textarea, iframe');
    const setHover = (on) => {
      cursorRing.style.opacity = on ? '1' : '.85';
      cursorRing.style.width = on ? '54px' : '42px';
      cursorRing.style.height = on ? '54px' : '42px';
    };

    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => setHover(true));
      el.addEventListener('mouseleave', () => setHover(false));
    });
  } else {
    cursor?.remove();
    cursorRing?.remove();
  }

  // Reveal animations
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach(el => io.observe(el));

  // Floating nav subtle border
  const nav = $('#nav');
  if (nav) {
    const onScroll = () => {
      nav.style.borderColor = window.scrollY > 12 ? 'rgba(215,180,106,.28)' : 'rgba(255,255,255,.14)';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile drawer
  const mobileBtn = $('#mobileMenuBtn');
  const drawer = $('#mobileDrawer');
  if (mobileBtn && drawer) {
    mobileBtn.addEventListener('click', () => {
      const hidden = drawer.hasAttribute('hidden');
      if (hidden) drawer.removeAttribute('hidden');
      else drawer.setAttribute('hidden', '');
    });

    drawer.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a) drawer.setAttribute('hidden', '');
    });
  }

  // Theme toggle
  const themeToggle = $('#themeToggle');
  const root = document.documentElement;
  const THEME_KEY = 'luxenest_theme';

  const applyTheme = (t) => {
    if (t === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    localStorage.setItem(THEME_KEY, t);
  };

  const saved = localStorage.getItem(THEME_KEY);
  if (saved) applyTheme(saved);
  else if (window.matchMedia('(prefers-color-scheme: light)').matches) applyTheme('light');

  themeToggle?.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    applyTheme(isLight ? 'dark' : 'light');
  });

  // Gallery lightbox
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const closeBtn = $('#lightboxClose');

  if (lightbox && lightboxImg) {
    $$('.shot').forEach(btn => {
      btn.addEventListener('click', () => {
        const full = btn.getAttribute('data-full');
        if (!full) return;
        lightboxImg.src = full;
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    const close = () => {
      lightbox.hidden = true;
      document.body.style.overflow = '';
    };

    closeBtn?.addEventListener('click', close);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  // Menu rendering
  const menu = [
    { category: 'mains', name: 'Truffle Risotto', price: 48, desc: 'Creamy arborio, black truffle, aged parmesan, and white wine.', img: 'https://images.unsplash.com/photo-1541542684-4d7b8c6a8f6b?auto=format&fit=crop&w=1200&q=80' },
    { category: 'mains', name: 'Golden Seabass', price: 62, desc: 'Crisp skin, citrus butter, and a delicate herb emulsion.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80' },
    { category: 'mains', name: 'Aged Prime Steak', price: 78, desc: 'Charcoal crust, rosemary jus, truffle salt.', img: 'https://images.unsplash.com/photo-1604908176997-702f74ddc52a?auto=format&fit=crop&w=1200&q=80' },
    { category: 'starters', name: 'Silk Salmon Tartare', price: 34, desc: 'Chilled salmon, citrus pearls, micro herbs.', img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80' },
    { category: 'starters', name: 'Lobster Velvet Bisque', price: 38, desc: 'Slow-simmered with warm spices and cream foam.', img: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=80' },
    { category: 'starters', name: 'Garden Glass Salad', price: 26, desc: 'Seasonal greens, champagne vinaigrette, candied petals.', img: 'https://images.unsplash.com/photo-1526328828353-4b4c0a6c8f8e?auto=format&fit=crop&w=1200&q=80' },
    { category: 'desserts', name: 'Velvet Chocolate Mousse', price: 22, desc: 'Silky dark chocolate, sea salt caramel, and edible gold dust.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80' },
    { category: 'desserts', name: 'Vanilla Orchid Tart', price: 24, desc: 'Butter crust, vanilla cream, pistachio shimmer.', img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1200&q=80' },
    { category: 'desserts', name: 'Lemon Sorbet Noir', price: 18, desc: 'Bright lemon, black sesame crunch.', img: 'https://images.unsplash.com/photo-1541745537411-b8e36b8dfc9a?auto=format&fit=crop&w=1200&q=80' },
    { category: 'drinks', name: 'Sommelier Selection', price: 55, desc: 'A curated wine flight with tasting notes.', img: 'https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1200&q=80' },
    { category: 'drinks', name: 'Champagne Aurora Mocktail', price: 19, desc: 'Sparkling botanicals, citrus, and rose mist.', img: 'https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1200&q=80' },
    { category: 'drinks', name: 'Velvet Espresso Tonic', price: 16, desc: 'Double shot, tonic lift, caramel aroma.', img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80' },
  ];

  const grid = $('#menuGrid');
  const searchInput = $('#menuSearch');
  const categoryButtons = $$('.segmented__btn');
  let currentCategory = 'all';

  const renderMenu = () => {
    if (!grid) return;
    const q = (searchInput?.value || '').trim().toLowerCase();

    const filtered = menu.filter(item => {
      const catOk = currentCategory === 'all' ? true : item.category === currentCategory;
      const textOk = !q ? true : (item.name + ' ' + item.desc).toLowerCase().includes(q);
      return catOk && textOk;
    });

    const formatPrice = (p) => `$${p}`;
    grid.innerHTML = filtered.map(item => `
      <article class="card reveal">
        <div class="card__media" style="background-image:url('${item.img}');"></div>
        <div class="card__body">
          <div class="card__top">
            <h3 class="card__title">${item.name}</h3>
            <div class="pill">${formatPrice(item.price)}</div>
          </div>
          <p class="card__text">${item.desc}</p>
          <div class="card__meta"><span>✦ Luxury</span><span>${item.category.toUpperCase()}</span></div>
        </div>
      </article>
    `).join('');

    $$('.reveal', grid).forEach(el => io.observe(el));
  };

  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentCategory = btn.getAttribute('data-category') || 'all';
      renderMenu();
    });
  });

  searchInput?.addEventListener('input', renderMenu);
  renderMenu();

  // Reservation form
  const form = $('#reservationForm');
  const confirmBox = $('#reservationConfirm');
  const details = $('#reservationDetails');

  const dateEl = $('#resDate');
  const timeEl = $('#resTime');
  const guestsEl = $('#resGuests');

  if (dateEl) {
    const now = new Date();
    const addDays = (d) => {
      const x = new Date(now);
      x.setDate(x.getDate() + d);
      return x;
    };
    const pad = (n) => String(n).padStart(2, '0');
    const toISO = (dt) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    dateEl.value = toISO(addDays(1));
  }
  if (timeEl) timeEl.value = '19:30';

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.stepper__btn');
    if (!btn || !guestsEl) return;
    const step = Number(btn.getAttribute('data-step') || '0');
    const v = Number(guestsEl.value || 1);
    const next = Math.min(20, Math.max(1, v + step));
    guestsEl.value = String(next);
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const payload = {
      date: dateEl?.value,
      guests: guestsEl?.value,
      time: timeEl?.value,
      name: $('#resName')?.value,
      contact: $('#resContact')?.value,
      notes: $('#resNotes')?.value,
    };

    const ok = payload.date && payload.guests && payload.time && payload.name && payload.contact;
    if (!ok) return;

    const pretty = `
      <div><b>Date:</b> ${payload.date}</div>
      <div><b>Time:</b> ${payload.time}</div>
      <div><b>Guests:</b> ${payload.guests}</div>
      <div><b>Booked for:</b> ${payload.name}</div>
    `;

    details.innerHTML = pretty;
    confirmBox.hidden = false;
    confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    confirmBox.animate([
      { transform: 'scale(.98)', opacity: 0.7 },
      { transform: 'scale(1)', opacity: 1 },
    ], { duration: 380, easing: 'ease-out' });

    form.reset();
  });

  // Newsletter
  $('#newsBtn')?.addEventListener('click', () => {
    const email = $('#newsEmail')?.value?.trim();
    const msg = $('#newsMsg');
    if (!msg) return;

    if (!email || !email.includes('@')) {
      msg.textContent = 'Please enter a valid email.';
      return;
    }

    msg.textContent = 'Subscribed. Welcome to LuxeNest ✦';
    $('#newsEmail').value = '';
  });

  // Footer year
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Music toggle (audio is placeholder by default)
  const music = $('#music');
  const musicToggle = $('#musicToggle');
  let musicOn = false;

  musicToggle?.addEventListener('click', async () => {
    if (!music) return;
    try {
      if (!musicOn) {
        await music.play();
        musicOn = true;
        musicToggle.style.borderColor = 'rgba(215,180,106,.42)';
      } else {
        music.pause();
        musicOn = false;
        musicToggle.style.borderColor = 'rgba(255,255,255,.14)';
      }
    } catch {
      musicToggle.title = 'Add an audio src to enable music.';
    }
  });
})();

