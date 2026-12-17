/** 从自建 analytics 服务读取当前页面 / 文章卡片的阅读量。 */
const endpoint = document.body.dataset.analyticsPageEndpoint;
const site = document.body.dataset.analyticsSite;

if (endpoint && site) {
  const load = async (el: HTMLElement) => {
    if (el.dataset.viewLoaded === 'true') return;
    el.dataset.viewLoaded = 'true';

    const path = el.dataset.viewPath;
    if (!path) return;

    try {
      const url = `${endpoint}?site=${encodeURIComponent(site)}&path=${encodeURIComponent(path)}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' }, cache: 'no-store' });
      const json = await res.json();
      if (!json || json.code !== 200 || json.data?.pv == null) return;
      el.textContent = `${json.data.pv} 阅读`;
    } catch {
      // 保留占位，不影响页面
    }
  };

  const elements = [...document.querySelectorAll<HTMLElement>('[data-view-path]')];

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          load(entry.target as HTMLElement);
        });
      },
      { rootMargin: '200px 0px' },
    );
    elements.forEach((el) => observer.observe(el));
  } else {
    elements.forEach(load);
  }
}
