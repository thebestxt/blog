/**
 * 站内搜索：Cmd/Ctrl + K 打开，输入关键词在本地匹配。
 * 索引 /search-index.json 在构建时生成，第一次打开时才加载。
 */

interface SearchDoc {
  url: string;
  title: string;
  section: string;
  text: string;
  date?: string;
}

interface IndexedDoc extends SearchDoc {
  lowerTitle: string;
  lowerText: string;
}

const MAX_RESULTS = 12;
const RECENT_COUNT = 6;

const trigger = document.querySelector<HTMLButtonElement>('[data-search-open]');
const modal = document.querySelector<HTMLElement>('[data-search-modal]');

if (trigger && modal) {
  const input = modal.querySelector<HTMLInputElement>('[data-search-input]');
  const list = modal.querySelector<HTMLElement>('[data-search-results]');
  const status = modal.querySelector<HTMLElement>('[data-search-status]');
  const kbd = document.querySelector<HTMLElement>('[data-search-kbd]');

  if (input && list && status) {
    setup(trigger, modal, input, list, status, kbd);
  }
}

function setup(
  trigger: HTMLButtonElement,
  modal: HTMLElement,
  input: HTMLInputElement,
  list: HTMLElement,
  status: HTMLElement,
  kbd: HTMLElement | null,
) {
  let index: IndexedDoc[] | null = null;
  let indexError = false;
  let indexPromise: Promise<void> | null = null;

  let results: IndexedDoc[] = [];
  let active = -1;
  let isOpen = false;
  let timer = 0;

  // Mac 上显示 ⌘K，其他平台显示 Ctrl K
  if (kbd) {
    const mac = /mac|iphone|ipad|ipod/i.test(navigator.userAgent);
    kbd.textContent = mac ? '⌘K' : 'Ctrl K';
    trigger.title = `搜索（${mac ? '⌘K' : 'Ctrl K'}）`;
  }

  const ensureIndex = (): Promise<void> => {
    if (index || indexError) return Promise.resolve();
    if (indexPromise) return indexPromise;

    indexPromise = fetch('/search-index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ docs?: SearchDoc[] } | SearchDoc[]>;
      })
      .then((data) => {
        const docs = Array.isArray(data) ? data : (data.docs ?? []);
        index = docs.map((doc) => ({
          ...doc,
          lowerTitle: doc.title.toLowerCase(),
          lowerText: doc.text.toLowerCase(),
        }));
      })
      .catch(() => {
        indexError = true;
        indexPromise = null;
      });

    return indexPromise;
  };

  const setStatus = (text: string | null) => {
    status.hidden = text === null;
    status.textContent = text ?? '';
  };

  const recent = (): IndexedDoc[] =>
    (index ?? [])
      .filter((doc) => doc.date)
      .sort((a, b) => (a.date! < b.date! ? 1 : -1))
      .slice(0, RECENT_COUNT);

  const search = (query: string): IndexedDoc[] => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length || !index) return [];

    const scored: { doc: IndexedDoc; score: number }[] = [];

    for (const doc of index) {
      let score = 0;
      let matched = true;

      for (const term of terms) {
        const titleHits = countHits(doc.lowerTitle, term);
        const textHits = countHits(doc.lowerText, term);
        if (!titleHits && !textHits) {
          matched = false;
          break;
        }
        if (titleHits) score += 100 + Math.min(titleHits, 3) * 25;
        if (textHits) score += 10 + Math.min(textHits, 10);
      }

      if (!matched) continue;

      const whole = query.trim().toLowerCase();
      if (doc.lowerTitle === whole) score += 300;
      else if (doc.lowerTitle.startsWith(whole)) score += 90;

      scored.push({ doc, score });
    }

    scored.sort((a, b) => b.score - a.score || a.doc.title.length - b.doc.title.length);
    return scored.slice(0, MAX_RESULTS).map((entry) => entry.doc);
  };

  const render = () => {
    const query = input.value.trim();

    if (!index) {
      list.replaceChildren();
      results = [];
      active = -1;
      setStatus(indexError ? '搜索索引加载失败，请刷新页面重试。' : '正在加载搜索索引…');
      return;
    }

    const items = query ? search(query) : recent();
    results = items;

    if (!items.length) {
      list.replaceChildren();
      active = -1;
      setStatus(query ? `没有找到与「${query}」相关的内容` : '输入关键词开始搜索');
      return;
    }

    active = items.length ? 0 : -1;
    setStatus(null);

    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const fragment = document.createDocumentFragment();

    if (!query) {
      const label = document.createElement('li');
      label.className = 'search-group';
      label.setAttribute('role', 'presentation');
      label.textContent = '最近更新';
      fragment.append(label);
    }

    items.forEach((doc, i) => fragment.append(resultItem(doc, i, terms)));

    list.replaceChildren(fragment);
    syncActive();
  };

  const resultItem = (doc: IndexedDoc, i: number, terms: string[]): HTMLElement => {
    const item = document.createElement('li');
    item.className = 'search-result-item';
    item.id = `search-result-${i}`;
    item.setAttribute('role', 'option');

    const link = document.createElement('a');
    link.className = 'search-result';
    link.href = doc.url;

    const section = document.createElement('span');
    section.className = 'search-result__section';
    section.textContent = doc.section;

    const title = document.createElement('span');
    title.className = 'search-result__title';
    title.innerHTML = highlight(doc.title, terms);

    link.append(section, title);

    const snippetText = makeSnippet(doc, terms);
    if (snippetText) {
      const snippet = document.createElement('span');
      snippet.className = 'search-result__snippet';
      snippet.innerHTML = highlight(snippetText, terms);
      link.append(snippet);
    }

    item.append(link);
    return item;
  };

  const syncActive = () => {
    const items = list.querySelectorAll<HTMLElement>('.search-result-item');
    items.forEach((item, i) => {
      const on = i === active;
      item.classList.toggle('is-active', on);
      item.setAttribute('aria-selected', String(on));
    });

    if (active < 0 || !items[active]) {
      input.removeAttribute('aria-activedescendant');
      return;
    }

    input.setAttribute('aria-activedescendant', items[active].id);
    items[active].scrollIntoView({ block: 'nearest' });
  };

  const scheduleRender = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(render, 40);
  };

  const open = () => {
    if (isOpen) return;
    isOpen = true;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('search-open');

    // 锁滚动时补上滚动条宽度，避免整页横向跳一下
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.paddingRight = gap > 0 ? `${gap}px` : '';

    input.value = '';
    results = [];
    active = -1;
    render();

    input.focus();
    void ensureIndex().then(() => {
      if (isOpen) render();
    });
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('search-open');
    document.documentElement.style.paddingRight = '';

    window.clearTimeout(timer);
    input.value = '';
    results = [];
    active = -1;
    list.replaceChildren();
    setStatus(null);

    trigger.focus();
  };

  trigger.addEventListener('click', () => (isOpen ? close() : open()));
  trigger.addEventListener('pointerenter', () => void ensureIndex(), { once: true });
  trigger.addEventListener('focus', () => void ensureIndex(), { once: true });

  modal.querySelectorAll<HTMLElement>('[data-search-close]').forEach((el) => {
    el.addEventListener('click', close);
  });

  input.addEventListener('input', scheduleRender);

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!results.length) return;
      event.preventDefault();
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      active = (active + delta + results.length) % results.length;
      syncActive();
      return;
    }

    if (event.key === 'Enter') {
      if (active >= 0 && results[active]) {
        event.preventDefault();
        window.location.assign(results[active].url);
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  });

  modal.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...modal.querySelectorAll<HTMLElement>('a[href], button, input')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (isOpen) close();
      else open();
      return;
    }

    if (event.key === 'Escape' && isOpen) close();
  });
}

/* ---------- 匹配与高亮 ---------- */

function countHits(haystack: string, needle: string): number {
  if (!needle) return 0;
  let count = 0;
  let from = 0;
  let at = haystack.indexOf(needle, from);
  while (at !== -1) {
    count += 1;
    if (count > 20) break;
    from = at + needle.length;
    at = haystack.indexOf(needle, from);
  }
  return count;
}

function makeSnippet(doc: IndexedDoc, terms: string[]): string {
  if (!doc.text) return '';

  let first = -1;
  for (const term of terms) {
    const at = doc.lowerText.indexOf(term);
    if (at !== -1 && (first === -1 || at < first)) first = at;
  }

  if (first === -1) {
    return doc.text.slice(0, 120).replace(/\s+/g, ' ').trim();
  }

  const start = Math.max(0, first - 36);
  const end = Math.min(doc.text.length, first + 120);
  let text = doc.text.slice(start, end).replace(/\s+/g, ' ').trim();
  if (start > 0) text = `…${text}`;
  if (end < doc.text.length) text = `${text}…`;
  return text;
}

function highlight(text: string, terms: string[]): string {
  const lower = text.toLowerCase();
  const ranges: [number, number][] = [];

  for (const term of terms) {
    if (!term) continue;
    let from = 0;
    let at = lower.indexOf(term, from);
    while (at !== -1) {
      ranges.push([at, at + term.length]);
      from = at + term.length;
      if (ranges.length > 40) break;
      at = lower.indexOf(term, from);
    }
  }

  if (!ranges.length) return escapeHtml(text);

  ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([range[0], range[1]]);
  }

  let html = '';
  let cursor = 0;
  for (const [start, end] of merged) {
    html += escapeHtml(text.slice(cursor, start));
    html += `<mark>${escapeHtml(text.slice(start, end))}</mark>`;
    cursor = end;
  }
  html += escapeHtml(text.slice(cursor));
  return html;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
