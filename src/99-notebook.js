(() => {
  'use strict';
  const KEY = 'eng-course-notebook-v1';
  const panel = document.getElementById('courseNotes');
  const button = document.getElementById('courseNotesButton');
  const editor = document.getElementById('courseNotesText');
  const select = document.getElementById('courseNotesTopic');
  const status = document.getElementById('courseNotesStatus');
  const download = document.getElementById('courseNotesDownload');
  const expand = document.getElementById('courseNotesExpand');
  const topics = new Map([['general', 'Общие заметки']]);
  Object.keys(TABDEF).filter(id => id !== 'home').forEach(id => {
    const tab = document.querySelector(`[data-tab="${id}"]`);
    topics.set(id, tab?.getAttribute('aria-label') || tab?.textContent.trim() || id);
  });
  for (const [id, label] of topics) select.add(new Option(label, id));
  let pages = Object.create(null), dirty = new Set(), views = new Map();
  let opened = false, saveTimer, closeTimer, blocked = false, storageError = false;
  let courseTab = activeTab(), current = noteTopic(courseTab);

  function activeTab() {
    return Object.keys(TABDEF).find(id => !document.getElementById(TABDEF[id].panel).hidden) || 'home';
  }
  function noteTopic(id) { return id === 'home' ? 'general' : id; }
  function decode(raw) {
    if (raw === null) return Object.create(null);
    const data = JSON.parse(raw);
    if (!data || data.version !== 1 || !data.pages || typeof data.pages !== 'object' || Array.isArray(data.pages)) throw Error('Unsupported notebook');
    const result = Object.create(null);
    for (const [id, page] of Object.entries(data.pages)) {
      if (!/^[a-z][a-z0-9-]{0,79}$/.test(id) || !page || typeof page.text !== 'string') throw Error('Invalid notebook page');
      result[id] = {text: page.text, updatedAt: typeof page.updatedAt === 'string' ? page.updatedAt : ''};
    }
    return result;
  }
  function showStatus() {
    status.dataset.state = storageError || blocked ? 'error' : dirty.size ? 'pending' : 'saved';
    status.textContent = blocked ? 'Не удалось прочитать прежние записи. Они не перезаписаны. Новые заметки можно скачать.'
      : storageError ? 'Не удалось сохранить в браузере. Скачай заметки.'
      : dirty.size ? 'Сохраняю…' : Object.keys(pages).length ? 'Сохранено в этом браузере' : 'Записи сохраняются автоматически';
    download.disabled = !Object.values(pages).some(page => page.text.trim());
  }
  try { pages = decode(localStorage.getItem(KEY)); }
  catch { blocked = true; }

  function flush() {
    clearTimeout(saveTimer);
    if (!dirty.size || blocked) { showStatus(); return; }
    try {
      // Merge only edited pages: two open tabs must not erase each other's topics.
      let latest;
      try { latest = decode(localStorage.getItem(KEY)); }
      catch { blocked = true; showStatus(); return; }
      for (const id of dirty) latest[id] = pages[id];
      localStorage.setItem(KEY, JSON.stringify({version: 1, updatedAt: new Date().toISOString(), pages: latest}));
      pages = latest; dirty.clear(); storageError = false;
    } catch { storageError = true; }
    showStatus();
  }
  function edited() {
    pages[current] = {text: editor.value, updatedAt: new Date().toISOString()};
    dirty.add(current); clearTimeout(saveTimer); saveTimer = setTimeout(flush, 300); showStatus();
  }
  function rememberView() {
    if (opened) views.set(current, {start: editor.selectionStart, end: editor.selectionEnd, scroll: editor.scrollTop});
  }
  function restoreView(focus) {
    requestAnimationFrame(() => {
      if (!opened) return;
      if (focus) editor.focus({preventScroll: true});
      const view = views.get(current);
      if (view) { editor.setSelectionRange(view.start, view.end); editor.scrollTop = view.scroll; }
    });
  }
  function loadPage(id, focus = false) {
    rememberView(); flush(); current = id; select.value = id; editor.value = pages[id]?.text || ''; editor.scrollTop = 0;
    showStatus(); restoreView(focus);
  }
  function readerAnchor() {
    const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom || 0;
    return [...document.querySelectorAll('.tabpanel:not([hidden]) h1, .tabpanel:not([hidden]) h2, .tabpanel:not([hidden]) p')]
      .find(el => { const r = el.getBoundingClientRect(); return r.height && r.top >= top && r.top < innerHeight; });
  }
  function setOpen(value, focus = true, immediate = false) {
    if (opened === value) return;
    const anchor = readerAnchor(), oldTop = anchor?.getBoundingClientRect().top;
    clearTimeout(closeTimer);
    if (value) {
      if (!document.getElementById('courseNavigator').hidden) document.getElementById('courseNavigatorClose').click();
      panel.hidden = false; panel.inert = false; panel.removeAttribute('aria-hidden');
      opened = true; document.body.classList.add('course-notes-open');
      requestAnimationFrame(() => { if (opened) panel.classList.add('is-open'); });
      restoreView(focus);
    } else {
      rememberView(); flush(); opened = false;
      document.body.classList.remove('course-notes-open'); panel.classList.remove('is-open');
      panel.inert = true; panel.setAttribute('aria-hidden', 'true');
      if (immediate || matchMedia('(prefers-reduced-motion: reduce)').matches) panel.hidden = true;
      else closeTimer = setTimeout(() => { panel.hidden = true; }, 280);
      if (focus) button.focus({preventScroll: true});
    }
    button.setAttribute('aria-expanded', String(value));
    window.dispatchEvent(new Event('course:layoutchange'));
    requestAnimationFrame(() => {
      if (anchor?.isConnected && !anchor.closest('[hidden]')) window.scrollBy({top: anchor.getBoundingClientRect().top - oldTop, behavior: 'instant'});
    });
  }
  function viewport() {
    const vv = window.visualViewport;
    panel.style.setProperty('--notes-vv-height', `${vv?.height || innerHeight}px`);
    panel.style.setProperty('--notes-vv-top', `${vv?.offsetTop || 0}px`);
    const compact = (vv?.height || innerHeight) < 560;
    panel.classList.toggle('course-notes--compact', compact);
    document.body.classList.toggle('course-notes-compact', compact);
  }
  button.addEventListener('click', () => setOpen(!opened));
  document.getElementById('courseNotesClose').addEventListener('click', () => setOpen(false));
  editor.addEventListener('input', edited);
  select.addEventListener('change', () => loadPage(select.value, true));
  document.addEventListener('keydown', event => {
    if (opened && event.key === 'Escape') { event.preventDefault(); setOpen(false); }
  });
  document.addEventListener('course:tabchange', event => {
    if (!TABDEF[event.detail.tab] || event.detail.tab === courseTab) return;
    courseTab = event.detail.tab; loadPage(noteTopic(courseTab));
  });
  document.addEventListener('course:navigator-open', () => setOpen(false, false, true));
  document.addEventListener('course:intro-open', () => setOpen(false, false, true));
  expand.addEventListener('click', () => {
    const expanded = panel.classList.toggle('course-notes--expanded');
    expand.setAttribute('aria-pressed', String(expanded)); expand.textContent = expanded ? 'Уменьшить' : 'Развернуть';
  });
  document.getElementById('courseNotesLink').addEventListener('click', () => {
    const root = document.getElementById(TABDEF[activeTab()].panel);
    const stations = [...root.querySelectorAll('.station[id]')];
    const targetY = innerHeight / 3;
    const station = stations.find(el => { const r = el.getBoundingClientRect(); return r.top <= targetY && r.bottom > targetY; });
    let target = station;
    if (!target && location.hash) {
      const hashed = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (hashed && root.contains(hashed)) target = hashed;
    }
    target ||= root.querySelector('[id$="hero"], #home-top') || root;
    const heading = target.querySelector('h1,h2,h3') || root.querySelector('h1');
    const label = heading?.textContent.replace(/\s+/g, ' ').trim() || 'Открытое правило';
    const link = `https://alex-thepilot.github.io/english-tenses-map/#${encodeURIComponent(target.id)}`;
    editor.setRangeText(`${editor.selectionStart ? '\n' : ''}${label}\n${link}\n`, editor.selectionStart, editor.selectionEnd, 'end');
    edited(); flush(); editor.focus({preventScroll: true}); rememberView();
  });
  download.addEventListener('click', () => {
    flush();
    const order = [...topics.keys(), ...Object.keys(pages).filter(id => !topics.has(id))];
    const lines = ['МОИ ЗАМЕТКИ · Карта английской грамматики', ''];
    for (const id of order) {
      if (!pages[id]?.text.trim()) continue;
      lines.push(`=== ${topics.get(id) || id} ===`, pages[id].text, '');
    }
    const url = URL.createObjectURL(new Blob(['\uFEFF', lines.join('\r\n')], {type: 'text/plain;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url;
    const now = new Date(), date = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    a.download = `english-notes-${date}.txt`; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  });
  window.addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return;
    try {
      const latest = decode(event.newValue);
      for (const id of dirty) latest[id] = pages[id];
      pages = latest;
      if (!dirty.has(current)) {
        rememberView(); editor.value = pages[current]?.text || ''; restoreView(false);
      }
      showStatus();
    } catch { blocked = true; showStatus(); }
  });
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  window.addEventListener('resize', viewport);
  window.visualViewport?.addEventListener('resize', viewport);
  window.visualViewport?.addEventListener('scroll', viewport);
  viewport(); select.value = current; editor.value = pages[current]?.text || ''; showStatus();
  document.body.classList.add('course-notes-ready'); button.hidden = false;
})();
