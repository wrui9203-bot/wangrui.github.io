(() => {
  document.documentElement.classList.add('js');

  const EMAIL = '17678027831@163.com';
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const progressBar = document.querySelector('.progress');
  const toastEl = document.getElementById('toast');
  const toastMsg = toastEl ? toastEl.querySelector('span') : null;
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('is-show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-show');
    }, 2600);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`已复制邮箱：${EMAIL}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`已复制邮箱：${EMAIL}`);
    }
  }

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 12);
    }
    if (progressBar) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    if (navLinks) {
      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          nav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target)) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      copyEmail();
    });
  });

  document.querySelectorAll('[data-print]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.print();
    });
  });

  // Reveal animations (re-callable after dynamic DOM injection)
  function initReveals() {
    const revealEls = document.querySelectorAll('.reveal:not(.is-in), .diagram:not(.is-in)');
    if ('IntersectionObserver' in window && revealEls.length > 0) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-in'));
    }
  }
  window.initReveals = initReveals;
  initReveals();

  // TOC Scrollspy (re-callable after dynamic article TOC generation)
  let tocSpyListener = null;
  function initTocSpy() {
    if (tocSpyListener) {
      window.removeEventListener('scroll', tocSpyListener);
      tocSpyListener = null;
    }
    const tocLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
    if (tocLinks.length === 0) return;

    const sections = tocLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (sections.length === 0) return;

    const setActive = (activeLink) => {
      tocLinks.forEach((l) => l.classList.toggle('is-active', l === activeLink));
    };

    tocSpyListener = () => {
      const offset = 120;
      let current = sections[0];
      for (const item of sections) {
        const rect = item.target.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item;
        }
      }
      if (current) setActive(current.link);
    };

    window.addEventListener('scroll', tocSpyListener, { passive: true });
    tocSpyListener();
  }
  window.initTocSpy = initTocSpy;
  initTocSpy();

  // ==========================================================
  // Content Auto-Loader (content/index.json)
  // 规则：
  //  - 首页精选：featuredOnHome=true > pinned=true 最新 > 日期最新 > 空状态
  //  - 栏目列表：pinned=true 置顶优先，其余按 date 倒序
  // ==========================================================
  function sortPosts(posts) {
    return [...(posts || [])].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) {
        return a.pinned ? -1 : 1;
      }
      return String(b.date || '').localeCompare(String(a.date || ''));
    });
  }

  function pickHomePost(posts) {
    if (!posts || posts.length === 0) return null;
    const featured = posts.find((p) => p.featuredOnHome === true);
    if (featured) return featured;
    return sortPosts(posts)[0];
  }

  function getHomeLabel(post, noun) {
    if (post.featuredOnHome) return `精选${noun}`;
    if (post.pinned) return `置顶${noun}`;
    return `最新${noun}`;
  }

  async function initContentAutoLoad() {
    const homeNoteEl = document.querySelector('[data-home-note]');
    const homeEssayEl = document.querySelector('[data-home-essay]');
    const listEls = document.querySelectorAll('[data-content-list]');
    if (!homeNoteEl && !homeEssayEl && listEls.length === 0) return;

    let manifest = null;
    try {
      const res = await fetch('./content/index.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      manifest = await res.json();
    } catch (err) {
      console.warn('content/index.json load failed:', err);
      return;
    }

    const notes = manifest.notes || [];
    const essays = manifest.essays || [];

    // 1. 首页「研究」卡片
    if (homeNoteEl) {
      const post = pickHomePost(notes);
      if (post) {
        const kickerEn = post.featuredOnHome ? 'FEATURED NOTE' : 'LATEST NOTE';
        const kickerZh = getHomeLabel(post, '研究');
        const titleHtml = escapeHtml(post.homeTitle || post.title).replace(/\n/g, '<br>');
        const coverSrc = post.cover ? `./${post.cover}` : '';
        homeNoteEl.setAttribute('href', `./article.html?type=notes&id=${encodeURIComponent(post.id)}`);
        homeNoteEl.innerHTML = `
          <div>
            <div class="db-note-kicker">${kickerEn} · ${kickerZh}</div>
            <h2 class="db-note-title">${titleHtml}</h2>
          </div>
          ${coverSrc ? `<div class="db-note-thumb"><img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(post.title)}" /></div>` : ''}
        `;
      } else {
        homeNoteEl.setAttribute('href', './notes.html');
        homeNoteEl.innerHTML = `
          <div>
            <div class="db-note-kicker">NOTES · 研究</div>
            <h2 class="db-note-title" style="color:var(--ink-2);font-weight:500;">第一篇研究正在整理中</h2>
          </div>
        `;
      }
    }

    // 2. 首页「随笔」卡片
    if (homeEssayEl) {
      const post = pickHomePost(essays);
      if (post) {
        const kickerEn = post.featuredOnHome ? 'FEATURED ESSAY' : 'LATEST ESSAY';
        const kickerZh = getHomeLabel(post, '随笔');
        const shortSub = escapeHtml(post.homeSummary || post.summary || '');
        homeEssayEl.classList.remove('is-empty');
        homeEssayEl.setAttribute('href', `./article.html?type=essays&id=${encodeURIComponent(post.id)}`);
        homeEssayEl.innerHTML = `
          <div class="db-card-head">
            <span>${kickerEn} · ${kickerZh}</span>
            <span class="db-arrow">↗</span>
          </div>
          <h2 class="db-essay-title">${escapeHtml(post.homeTitle || post.title)}</h2>
          <p class="db-essay-sub">${shortSub}</p>
        `;
      } else {
        homeEssayEl.classList.add('is-empty');
        homeEssayEl.setAttribute('href', './essays.html');
        homeEssayEl.innerHTML = `
          <div class="db-card-head">
            <span>ESSAY · 随笔</span>
            <span class="db-arrow">↗</span>
          </div>
          <h2 class="db-essay-title">第一篇随笔正在路上</h2>
          <p class="db-essay-sub">用来记录零散想法与日常观察。</p>
        `;
      }
    }

    // 3. 研究 / 随笔栏目页列表
    listEls.forEach((container) => {
      const type = container.getAttribute('data-content-list');
      const rawPosts = type === 'essays' ? essays : notes;
      const sorted = sortPosts(rawPosts);

      if (sorted.length === 0) {
        const emptyTitle = type === 'essays' ? '暂未发布随笔' : '暂未发布研究文章';
        const emptyDesc = type === 'essays'
          ? '这里专门留给零散想法与日常观察，写完第一篇后会自动出现在这里，并同步更新至首页。'
          : '新的产品研究与竞品拆解定稿后会自动出现在这里，并同步更新至首页。';
        container.innerHTML = `
          <div class="empty-state-card reveal is-in">
            <h2>${emptyTitle}</h2>
            <p>${emptyDesc}</p>
          </div>
        `;
        return;
      }

      const cardsHtml = sorted.map((post, idx) => {
        const url = `./article.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(post.id)}`;
        const pinHtml = post.pinned ? '<span class="pin-badge">置顶</span>' : '';
        const tagsHtml = (post.tags || []).map((t, i) => (
          `<span class="tag${i === 0 && !post.pinned ? '' : ' tag-plain'}">${escapeHtml(t)}</span>`
        )).join('');
        const displayDate = escapeHtml(String(post.date || '').replace(/-/g, '.'));
        const metaLeft = [displayDate, post.readTime].filter(Boolean).join(' · ');

        const thumbHtml = post.cover
          ? `<div class="note-thumb"><img src="./${escapeHtml(post.cover)}" alt="${escapeHtml(post.title)}" /></div>`
          : `<div class="note-thumb note-thumb--essay">
              <div>
                <div class="essay-thumb-no">${type === 'essays' ? 'ESSAY' : 'NOTE'} ${String(idx + 1).padStart(2, '0')}</div>
                <div class="essay-thumb-line"></div>
              </div>
              <div class="essay-thumb-meta">${displayDate}</div>
            </div>`;

        return `
          <a class="note-card reveal is-in" href="${url}">
            ${thumbHtml}
            <div class="note-body">
              <div class="tags">${pinHtml}${tagsHtml}</div>
              <h2 class="note-title">${escapeHtml(post.title)}</h2>
              <p class="note-excerpt">${escapeHtml(post.summary || '')}</p>
              <div class="note-meta">
                <span>${metaLeft}</span>
                <span class="link-arrow">
                  <span>阅读全文</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                </span>
              </div>
            </div>
          </a>
        `;
      }).join('');

      const soonHtml = type === 'notes'
        ? `<div class="notes-soon reveal is-in">
            <div>
              <h3>后续研究排期 · 星野 / 豆包等 AI 陪伴产品拆解</h3>
              <p>草稿润色定稿后归档至 content/notes/ 并登记清单，栏目页与首页将自动同步更新。</p>
            </div>
            <span class="mono" style="font-size:.74rem;color:var(--muted);">COMING NEXT</span>
          </div>`
        : '';

      container.innerHTML = cardsHtml + soonHtml;
    });
  }
  initContentAutoLoad();
})();
