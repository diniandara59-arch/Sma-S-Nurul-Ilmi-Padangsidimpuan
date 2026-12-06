document.addEventListener('DOMContentLoaded', () => {
  const data = window.NURUL_ILMI_DATA || { articles: [], school: {} };

  // 1. Mobile Navigation Drawer
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // 2. Principal Welcome Expandable / Modal Toggle
  const toggleSpeechBtn = document.getElementById('togglePrincipalSpeech');
  const speechMore = document.getElementById('principalSpeechMore');
  if (toggleSpeechBtn && speechMore) {
    toggleSpeechBtn.addEventListener('click', () => {
      const isOpen = speechMore.classList.toggle('is-open');
      toggleSpeechBtn.textContent = isOpen ? 'Tutup Sambutan' : 'Baca Selengkapnya';
      toggleSpeechBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 3. Animated Stat Counters
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = Number(el.getAttribute('data-counter')) || 0;
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString('id-ID');
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      counters.forEach((c) => io.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  // 4. News Rendering, Category Filtering, Search & Modal
  const newsGrid = document.getElementById('newsGrid');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const newsSearch = document.getElementById('newsSearch');
  const newsEmpty = document.getElementById('newsEmpty');

  const modalBackdrop = document.getElementById('articleModal');
  const modalClose = document.getElementById('modalClose');
  const modalCategory = document.getElementById('modalCategory');
  const modalDate = document.getElementById('modalDate');
  const modalTitle = document.getElementById('modalTitle');
  const modalAuthor = document.getElementById('modalAuthor');
  const modalImage = document.getElementById('modalImage');
  const modalBody = document.getElementById('modalBody');

  let activeCategory = 'Semua';
  let searchQuery = '';

  const openArticleModal = (articleId) => {
    const item = data.articles.find((a) => a.id === articleId);
    if (!item || !modalBackdrop) return;
    modalCategory.textContent = item.category;
    modalDate.textContent = item.date;
    modalTitle.textContent = item.title;
    modalAuthor.textContent = `Oleh ${item.author}`;
    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalBody.innerHTML = item.paragraphs.map((p) => `<p>${p}</p>`).join('');
    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeArticleModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (modalClose && modalBackdrop) {
    modalClose.addEventListener('click', closeArticleModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeArticleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
        closeArticleModal();
      }
    });
  }

  const renderNews = () => {
    if (!newsGrid) return;
    const limit = Number(newsGrid.getAttribute('data-limit')) || 0;
    const q = searchQuery.trim().toLowerCase();

    let filtered = data.articles.filter((art) => {
      const catMatch = activeCategory === 'Semua' || art.category.toLowerCase() === activeCategory.toLowerCase();
      const textMatch = !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (limit > 0 && !q && activeCategory === 'Semua') {
      filtered = filtered.slice(0, limit);
    }

    if (filtered.length === 0) {
      newsGrid.innerHTML = '';
      if (newsEmpty) newsEmpty.classList.add('is-visible');
      return;
    }

    if (newsEmpty) newsEmpty.classList.remove('is-visible');
    newsGrid.innerHTML = filtered.map((art) => {
      const badgeClass = art.category === 'Prestasi' ? 'badge badge--emerald' : 'badge';
      return `
        <article class="news-card">
          <div class="news-card__media">
            <img src="${art.image}" alt="${art.title}" loading="lazy" />
          </div>
          <div class="news-card__body">
            <div class="news-card__meta">
              <span class="${badgeClass}">${art.category}</span>
              <span>${art.date}</span>
            </div>
            <h3>${art.title}</h3>
            <p>${art.excerpt}</p>
            <button type="button" class="news-card__link" data-article-id="${art.id}">
              Baca Selengkapnya &rarr;
            </button>
          </div>
        </article>
      `;
    }).join('');

    newsGrid.querySelectorAll('[data-article-id]').forEach((btn) => {
      btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-article-id')));
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeCategory = btn.getAttribute('data-filter') || 'Semua';
      renderNews();
    });
  });

  if (newsSearch) {
    newsSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderNews();
    });
  }

  renderNews();

  // 5. Contact & PPDB Form Interactive Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const fields = {
      fullName: {
        el: document.getElementById('fullName'),
        err: document.getElementById('fullNameError'),
        validate: (v) => v.trim().length >= 3 ? '' : 'Nama lengkap minimal 3 karakter.'
      },
      phone: {
        el: document.getElementById('phone'),
        err: document.getElementById('phoneError'),
        validate: (v) => /^[0-9+\s-]{9,16}$/.test(v.trim()) ? '' : 'Masukkan nomor WhatsApp/telepon yang valid.'
      },
      email: {
        el: document.getElementById('email'),
        err: document.getElementById('emailError'),
        validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Format email tidak valid.'
      },
      program: {
        el: document.getElementById('program'),
        err: document.getElementById('programError'),
        validate: (v) => v ? '' : 'Silakan pilih program pendidikan atau topik pesan.'
      },
      message: {
        el: document.getElementById('message'),
        err: document.getElementById('messageError'),
        validate: (v) => v.trim().length >= 10 ? '' : 'Pesan minimal 10 karakter agar panitia dapat merespons dengan tepat.'
      },
      consent: {
        el: document.getElementById('consent'),
        err: document.getElementById('consentError'),
        validate: (_, el) => el.checked ? '' : 'Mohon centang persetujuan data untuk melanjutkan.'
      }
    };

    const formSuccess = document.getElementById('formSuccess');
    const waDirectLink = document.getElementById('waDirectLink');

    const validateField = (key) => {
      const f = fields[key];
      if (!f || !f.el) return true;
      const msg = f.validate(f.el.value || '', f.el);
      if (msg) {
        f.el.classList.add('is-error');
        if (f.err) {
          f.err.textContent = msg;
          f.err.classList.add('is-visible');
        }
        return false;
      } else {
        f.el.classList.remove('is-error');
        if (f.err) f.err.classList.remove('is-visible');
        return true;
      }
    };

    Object.keys(fields).forEach((key) => {
      const f = fields[key];
      if (!f.el) return;
      const evt = f.el.type === 'checkbox' || f.el.tagName === 'SELECT' ? 'change' : 'input';
      f.el.addEventListener(evt, () => validateField(key));
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;
      Object.keys(fields).forEach((key) => {
        if (!validateField(key)) allValid = false;
      });
      if (!allValid) return;

      const nama = fields.fullName.el.value.trim();
      const prog = fields.program.el.value;
      const pesan = fields.message.el.value.trim();
      const waText = encodeURIComponent(`Assalamu'alaikum Panitia PPDB SMAS Nurul Ilmi Padangsidimpuan.\nNama: ${nama}\nProgram: ${prog}\nPesan: ${pesan}`);
      if (waDirectLink) {
        waDirectLink.href = `https://wa.me/${data.school.whatsappIntl || '6282173657939'}?text=${waText}`;
      }
      if (formSuccess) {
        formSuccess.classList.add('is-visible');
      }
      contactForm.reset();
    });
  }
});
