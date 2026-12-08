/**
 * 从文章返回列表时，回到刚才点进来的位置。
 *
 * 1. 在文章列表页（/blog/、分类页、标签页）点开文章时，记下列表地址和滚动位置；
 * 2. 文章页的「文章列表」链接改成这个地址，点它回来时标记需要还原滚动；
 * 3. 回到列表页后，等分页渲染完再滚回原来的位置。
 *
 * 没有记录（直接打开文章、从别处进来）时，链接保持默认的 /blog/ 第一页。
 */

const STORE_KEY = 'blog:listReturn';
const RESTORE_KEY = 'blog:restoreList';

interface ListReturn {
  /** 点开的那篇文章，用来确认记录就是当前这篇 */
  article: string;
  /** 列表页地址（含 ?page=、?size=） */
  list: string;
  /** 点击时的滚动位置 */
  scrollY: number;
}

const isListPath = (path: string): boolean =>
  path === '/blog/' ||
  path === '/blog' ||
  path.startsWith('/blog/category/') ||
  path.startsWith('/blog/tag/');

const isPostPath = (path: string): boolean => /^\/blog\/.+\/$/.test(path) && !isListPath(path);

const trimSlash = (path: string): string => (path.endsWith('/') ? path : `${path}/`);

const readRecord = (): ListReturn | null => {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<ListReturn>;
    if (
      typeof value.article !== 'string' ||
      typeof value.list !== 'string' ||
      typeof value.scrollY !== 'number'
    ) {
      return null;
    }
    return value as ListReturn;
  } catch {
    return null;
  }
};

/** 列表页：点开文章时记录返回位置 */
const recordFromList = (): void => {
  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target as Element | null;
    const link = target?.closest<HTMLAnchorElement>('a[href]');
    if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

    let url: URL;
    try {
      url = new URL(link.href, window.location.origin);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin || !isPostPath(url.pathname)) return;

    try {
      sessionStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          article: url.pathname,
          list: window.location.pathname + window.location.search,
          scrollY: window.scrollY,
        } satisfies ListReturn),
      );
    } catch {
      /* 隐私模式下可能写不了，忽略 */
    }
  });
};

/** 文章页：把「文章列表」链接指向刚才的列表 */
const initBackLink = (): void => {
  const back = document.querySelector<HTMLAnchorElement>('[data-back-to-list]');
  if (!back) return;

  const saved = readRecord();
  if (!saved || trimSlash(saved.article) !== trimSlash(window.location.pathname)) return;

  let listUrl: URL;
  try {
    listUrl = new URL(saved.list, window.location.origin);
  } catch {
    return;
  }
  if (!isListPath(listUrl.pathname)) return;

  back.href = saved.list;
  back.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    try {
      sessionStorage.setItem(RESTORE_KEY, '1');
    } catch {
      /* 忽略 */
    }
  });
};

/** 列表页：从文章返回时还原滚动位置 */
const restoreScroll = (): void => {
  let pending = false;
  try {
    pending = sessionStorage.getItem(RESTORE_KEY) === '1';
    if (pending) sessionStorage.removeItem(RESTORE_KEY);
  } catch {
    return;
  }
  if (!pending) return;

  const saved = readRecord();
  if (!saved) return;
  if (saved.list !== window.location.pathname + window.location.search) return;

  const top = Math.max(0, saved.scrollY);
  const restore = () => requestAnimationFrame(() => window.scrollTo(0, top));

  // 等分页脚本把页面渲染完再滚
  if (document.readyState === 'complete') restore();
  else window.addEventListener('load', restore, { once: true });
};

if (isListPath(window.location.pathname)) {
  recordFromList();
  restoreScroll();
} else {
  initBackLink();
}
