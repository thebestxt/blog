/**
 * 文章列表分页（纯前端）：
 * - 每页 5 / 10 / 20 / 50 篇，默认 10
 * - 页码和每页数量写进 URL（?page=2&size=20），可以分享
 */

const PAGE_SIZES = [5, 10, 20, 50];
const DEFAULT_SIZE = 10;

const readParams = () => {
  const params = new URLSearchParams(window.location.search);
  const size = Number(params.get('size'));
  const page = Number(params.get('page'));
  return {
    size: PAGE_SIZES.includes(size) ? size : DEFAULT_SIZE,
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
  };
};

const hrefFor = (page, size) => {
  const params = new URLSearchParams();
  if (page > 1) params.set('page', String(page));
  if (size !== DEFAULT_SIZE) params.set('size', String(size));
  const query = params.toString();
  return `${window.location.pathname}${query ? `?${query}` : ''}`;
};

/** 页码序列，例如 1 … 4 5 6 … 20 */
const pageSequence = (current, total) => {
  if (total <= 7) return [...Array(total)].map((_, i) => i + 1);
  const pages = new Set([1, total, current, current - 1, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((p) => pages.add(p));
  if (current >= total - 2) [total - 1, total - 2, total - 3].forEach((p) => pages.add(p));
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) out.push('…');
    out.push(sorted[i]);
  }
  return out;
};

const go = (root, state) => {
  const items = root.querySelectorAll('.post-item');
  const totalPages = Math.max(1, Math.ceil(items.length / state.size));
  const page = Math.min(Math.max(state.page, 1), totalPages);
  const url = hrefFor(page, state.size);
  history.replaceState(null, '', url);
  render(root, { page, size: state.size });
  const top = root.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top, behavior: 'smooth' });
};

const render = (root, state) => {
  const items = [...root.querySelectorAll('.post-item')];
  const groups = [...root.querySelectorAll('.year-group')];
  const pager = root.querySelector('[data-pager]');
  const totalPages = Math.max(1, Math.ceil(items.length / state.size));
  const page = Math.min(Math.max(state.page, 1), totalPages);
  const start = (page - 1) * state.size;
  const end = start + state.size;

  items.forEach((item, index) => {
    item.hidden = index < start || index >= end;
  });
  groups.forEach((group) => {
    group.hidden = !group.querySelector('.post-item:not([hidden])');
  });

  if (!pager) return;
  pager.innerHTML = '';

  const info = document.createElement('p');
  info.className = 'pager__info';
  info.textContent = `共 ${items.length} 篇 · 第 ${page} / ${totalPages} 页`;
  pager.append(info);

  const controls = document.createElement('div');
  controls.className = 'pager__controls';

  const mkButton = (label, targetPage, opts = {}) => {
    const el = document.createElement(opts.disabled ? 'span' : 'a');
    el.className = 'pager__btn';
    if (opts.current) el.classList.add('pager__btn--current');
    if (opts.disabled) el.classList.add('pager__btn--disabled');
    el.textContent = label;
    if (!opts.disabled && !opts.current) {
      el.href = hrefFor(targetPage, state.size);
      el.addEventListener('click', (event) => {
        event.preventDefault();
        go(root, { page: targetPage, size: state.size });
      });
    }
    return el;
  };

  controls.append(mkButton('上一页', page - 1, { disabled: page === 1 }));
  for (const entry of pageSequence(page, totalPages)) {
    if (entry === '…') {
      const dots = document.createElement('span');
      dots.className = 'pager__dots';
      dots.textContent = '…';
      controls.append(dots);
    } else {
      controls.append(mkButton(String(entry), entry, { current: entry === page }));
    }
  }
  controls.append(mkButton('下一页', page + 1, { disabled: page === totalPages }));

  const sizes = document.createElement('label');
  sizes.className = 'pager__size';
  sizes.append('每页 ');
  const select = document.createElement('select');
  for (const option of PAGE_SIZES) {
    const opt = document.createElement('option');
    opt.value = String(option);
    opt.textContent = String(option);
    opt.selected = option === state.size;
    select.append(opt);
  }
  select.addEventListener('change', () => {
    go(root, { page: 1, size: Number(select.value) });
  });
  sizes.append(select, ' 篇');
  controls.append(sizes);

  pager.append(controls);
};

export const initPagination = () => {
  for (const root of document.querySelectorAll('[data-paged]')) {
    const initial = readParams();
    render(root, initial);
    history.replaceState(null, '', hrefFor(initial.page, initial.size));
  }
};
