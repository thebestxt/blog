/** 从 GoatCounter 读取当前页面 / 文章卡片的阅读量。 */
const base = document.body.dataset.goatcounterCounter;

if (base) {
  const load = async (el: HTMLElement) => {
    if (el.dataset.viewLoaded === 'true') return;
    el.dataset.viewLoaded = 'true';

    const path = el.dataset.viewPath;
    if (!path) return;

    try {
      // GoatCounter 对没有数据的页面也会返回 JSON（HTTP 404），所以不检查 res.ok。
      const res = await fetch(`${base}${encodeURIComponent(path)}.json`, {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();
      if (!data || data.count == null) return;
      el.textContent = `${data.count} 阅读`;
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
