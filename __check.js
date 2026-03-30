
  // ── Navigation ──
  const siteHeader = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNavMedia = window.matchMedia('(max-width: 860px)');

  function setMobileNav(open) {
    if (!siteHeader) return;

    siteHeader.classList.toggle('nav-open', open);
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    siteHeader.classList.remove('is-hidden');
  }

  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
    const target = document.getElementById('page-' + pageId);
    if (target) { target.classList.add('active'); window.scrollTo(0,0); }
    const link = document.querySelector('.nav-link[data-page="' + pageId + '"]');
    if (link) link.classList.add('active');
    setMobileNav(false);
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteHeader ? siteHeader.classList.contains('nav-open') : false;
      setMobileNav(!isOpen);
    });
  }

  function syncNavigationLayout() {
    if (!mobileNavMedia.matches) {
      setMobileNav(false);
    }
  }

  if (typeof mobileNavMedia.addEventListener === 'function') {
    mobileNavMedia.addEventListener('change', syncNavigationLayout);
  } else if (typeof mobileNavMedia.addListener === 'function') {
    mobileNavMedia.addListener(syncNavigationLayout);
  }

  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); showPage(a.dataset.page); });
  });
  document.querySelectorAll('.nav-card').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); showPage(a.dataset.page); });
  });

  document.addEventListener('click', e => {
    if (!mobileNavMedia.matches || !siteHeader || !siteHeader.classList.contains('nav-open')) return;
    if (!siteHeader.contains(e.target)) setMobileNav(false);
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMobileNav(false);
  });

  let lastScrollY = window.scrollY;
  let headerTicking = false;

  function updateHeaderVisibility() {
    if (!siteHeader) {
      headerTicking = false;
      return;
    }

    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - lastScrollY;

    if (siteHeader.classList.contains('nav-open')) {
      siteHeader.classList.remove('is-hidden');
      lastScrollY = currentScrollY;
      headerTicking = false;
      return;
    }

    if (currentScrollY < 88 || scrollDelta < 0) {
      siteHeader.classList.remove('is-hidden');
    } else if (currentScrollY > 140 && scrollDelta > 6) {
      siteHeader.classList.add('is-hidden');
    }

    lastScrollY = currentScrollY;
    headerTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (headerTicking) return;
    headerTicking = true;
    window.requestAnimationFrame(updateHeaderVisibility);
  }, { passive: true });

  ['page-quiz', 'page-references', 'page-gallery'].forEach(id => {
    const page = document.getElementById(id);
    if (page) page.remove();
  });

  document.querySelectorAll('.diagram').forEach(el => el.remove());

  // ── Quiz ──
  function submitQuiz() {
    const qs = document.querySelectorAll('.quiz-q');
    let score = 0;
    qs.forEach(q => {
      const name = q.querySelector('input').name;
      const selected = q.querySelector('input:checked');
      const resultEl = q.querySelector('.quiz-result');
      resultEl.style.display = 'block';
      if (selected && selected.value === q.dataset.correct) {
        score++;
        resultEl.className = 'quiz-result correct';
        resultEl.textContent = '✅ Correct!';
      } else {
        resultEl.className = 'quiz-result wrong';
        const correctLabel = q.querySelector('input[value="' + q.dataset.correct + '"]').parentElement.textContent.trim();
        resultEl.textContent = '❌ Wrong. Correct answer: ' + correctLabel;
      }
    });
    document.getElementById('quiz-score').textContent = 'Score: ' + score + ' / ' + qs.length;
  }

  function resetQuiz() {
    document.querySelectorAll('.quiz-q input').forEach(i => i.checked = false);
    document.querySelectorAll('.quiz-result').forEach(r => { r.style.display='none'; r.textContent=''; });
    document.getElementById('quiz-score').textContent = '';
  }

  const footer = document.querySelector('footer.site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="container footer-minimal">
        <strong>AI &amp; Microcontrollers</strong>
        <span>ES209 - Digital Electronics and Micro Processors</span>
        <span>BCA 3rd Year, Sem II, Section B</span>
        <span>ICFAI University, Tripura</span>
      </div>`;
  }

  const aboutPanel = document.querySelector('#page-home .about-panel');
  if (aboutPanel) {
    const aboutCopy = aboutPanel.querySelector('p');
    if (aboutCopy) {
      aboutCopy.removeAttribute('style');
      aboutCopy.innerHTML = 'This static website is a coursework submission for <strong>ES209 - Digital Electronics and Micro Processors</strong> at ICFAI University, Tripura. It covers 12 content sections exploring the integration of Artificial Intelligence with Microcontroller technology, including architecture, programming platforms, embedded AI (TinyML), and real-world use cases.';
    }

    if (!aboutPanel.querySelector('.about-meta')) {
      const meta = document.createElement('div');
      meta.className = 'about-meta';
      meta.innerHTML = `
        <span>ICFAI University, Tripura</span>
        <span>BCA 3rd Year &middot; Semester II</span>
        <span>Digital Electronics and Micro Processors</span>`;
      aboutPanel.appendChild(meta);
    }
  }
