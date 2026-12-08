/**
 * 本页目录与文档侧栏：
 * - 窄屏「本页目录」下拉
 * - 窄屏文档「目录」左侧抽屉
 */

document.querySelectorAll<HTMLElement>('[data-toc-toggle]').forEach((button) => {
  const panel = button.closest('.local-nav')?.querySelector<HTMLElement>('[data-toc-panel]');
  if (!panel) return;

  const close = () => {
    panel.hidden = true;
    button.setAttribute('aria-expanded', 'false');
  };

  button.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = panel.hidden;
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  });

  panel.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) close();
  });

  document.addEventListener('click', (event) => {
    if (!panel.hidden && !(event.target as Element).closest('.local-nav')) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
});

document.querySelectorAll<HTMLElement>('[data-scroll-top]').forEach((button) => {
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const docsMenu = document.querySelector<HTMLElement>('[data-docs-menu]');
const docsSidebar = document.querySelector<HTMLElement>('[data-docs-sidebar]');
const docsOverlay = document.querySelector<HTMLElement>('[data-docs-close]');

const closeDrawer = () => {
  document.body.classList.remove('docs-drawer-open');
  docsMenu?.setAttribute('aria-expanded', 'false');
};

docsMenu?.addEventListener('click', (event) => {
  event.stopPropagation();
  const open = !document.body.classList.contains('docs-drawer-open');
  document.body.classList.toggle('docs-drawer-open', open);
  docsMenu.setAttribute('aria-expanded', String(open));
});

docsOverlay?.addEventListener('click', closeDrawer);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeDrawer();
});

docsSidebar?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeDrawer);
});

window.matchMedia('(max-width: 900px)').addEventListener('change', (event) => {
  if (!event.matches) closeDrawer();
});
