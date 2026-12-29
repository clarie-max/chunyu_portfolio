/* Keep project return links tied to their actual entry page and reading position. */
(() => {
  const folder = location.pathname.slice(0, location.pathname.lastIndexOf('/') + 1);
  const isDetail = location.pathname.endsWith('/project-detail.html');
  const visitPrefix = 'portfolio-project-visit:';
  const restoreKey = 'portfolio-project-return-scroll';
  const read = key => { try { return JSON.parse(sessionStorage.getItem(key)); } catch (_) { return null; } };
  const write = (key, value) => { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (_) {} };
  const sourceURL = value => {
    if (!value) return null;
    try {
      const url = new URL(value, location.href);
      if (url.origin !== location.origin || url.pathname.slice(0, url.pathname.lastIndexOf('/') + 1) !== folder) return null;
      return ['', 'index.html', 'chunyu_portfolio.html', 'projects.html', 'about.html'].includes(url.pathname.slice(folder.length)) ? url : null;
    } catch (_) { return null; }
  };
  const relative = url => url.pathname + url.search + url.hash;
  const normalClick = event => event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;

  if (!isDetail) {
    const decorate = () => {
      document.querySelectorAll('a[href]').forEach(link => {
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin || url.pathname !== folder + 'project-detail.html') return;
        url.searchParams.set('returnTo', relative(new URL(location.href)));
        link.href = url.href;
      });
    };
    decorate();
    // Refresh hrefs after a filter updates the URL, including context-menu/new-tab entry.
    document.addEventListener('click', event => {
      if (event.target.closest('.filter-btn')) decorate();
    });
    const remember = event => {
      const link = event.target.closest('a[href]');
      if (!link) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== folder + 'project-detail.html') return;
      const key = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const from = relative(new URL(location.href));
      url.searchParams.set('returnTo', from);
      url.searchParams.set('returnKey', key);
      write(visitPrefix + key, { from, project: url.searchParams.get('project'), x: scrollX, y: scrollY, time: Date.now() });
      link.href = url.href;
    };
    document.addEventListener('click', remember, true);
    document.addEventListener('auxclick', remember, true);
    document.addEventListener('contextmenu', remember, true);
    const restore = () => {
      const saved = read(restoreKey);
      if (!saved || saved.from !== relative(new URL(location.href)) || Date.now() - saved.time > 60000) return;
      try { sessionStorage.removeItem(restoreKey); } catch (_) {}
      requestAnimationFrame(() => requestAnimationFrame(() => {
        scrollTo({ left: saved.x || 0, top: saved.y || 0, behavior: 'instant' });
        const card = [...document.querySelectorAll('.project-card')].find(item => item.dataset.project === saved.project);
        card?.querySelector('.project-title-link')?.focus({ preventScroll: true });
      }));
    };
    addEventListener('pageshow', restore);
    return;
  }

  const query = new URLSearchParams(location.search);
  const key = query.get('returnKey');
  const visit = key ? read(visitPrefix + key) : null;
  const target = sourceURL(query.get('returnTo')) || sourceURL(document.referrer);
  const matchingVisit = visit && target && visit.from === relative(target) && visit.project === query.get('project');
  const previous = history.state?.portfolioProjectReturn;
  const nativeBack = previous?.key === key && key
    ? previous.nativeBack
    : Boolean(target && history.length > 1 && sourceURL(document.referrer)?.href === target.href);
  let usedFragments = previous?.key === key && key ? previous.usedFragments : false;
  const rememberDetail = () => {
    try { history.replaceState({ ...history.state, portfolioProjectReturn: { key, nativeBack, usedFragments } }, ''); } catch (_) {}
  };
  rememberDetail();
  addEventListener('hashchange', () => { usedFragments = true; rememberDetail(); });

  document.querySelectorAll('a.back[href]').forEach(link => {
    const fallback = new URL(link.href, location.href);
    if (fallback.origin !== location.origin || fallback.pathname !== folder + 'projects.html') return;
    if (!target) return; // Standalone detail URLs keep their existing category/list fallback.
    link.href = target.href;
    const name = target.pathname.endsWith('/projects.html') ? 'projects' : target.pathname.endsWith('/about.html') ? 'About' : 'Home';
    link.textContent = `← Back to ${name}`;
    link.addEventListener('click', event => {
      if (!normalClick(event) || event.defaultPrevented || link.target || link.hasAttribute('download')) return;
      event.preventDefault();
      if (matchingVisit) write(restoreKey, { ...visit, time: Date.now() });
      // Fragment links can add history entries inside a case study. Replace in that
      // situation instead of sending the visitor back to another section of it.
      if (nativeBack && !usedFragments) history.back();
      else location.replace(target.href);
    });
  });
})();
