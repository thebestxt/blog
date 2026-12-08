/**
 * :::code-group 标签页。
 * Shiki 输出的每个代码块带 data-title（来自 ```lang [标题]），这里把连续的 pre
 * 变成「标签按钮 + 面板」。
 */

document.querySelectorAll<HTMLElement>('.code-group').forEach((group) => {
  const blocks = Array.from(group.querySelectorAll<HTMLElement>(':scope > pre'));
  if (blocks.length < 2) return;

  const tabs = document.createElement('div');
  tabs.className = 'code-group__tabs';
  tabs.setAttribute('role', 'tablist');

  const panels = document.createElement('div');
  panels.className = 'code-group__panels';

  const items = blocks.map((pre, index) => {
    const label = pre.dataset.title || pre.dataset.language || `代码 ${index + 1}`;
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'code-group__tab';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(index === 0));
    tab.textContent = label;

    const panel = document.createElement('div');
    panel.className = 'code-group__panel';
    panel.setAttribute('role', 'tabpanel');
    panel.hidden = index !== 0;

    tab.addEventListener('click', () => {
      items.forEach((item, i) => {
        const active = i === index;
        item.tab.setAttribute('aria-selected', String(active));
        item.panel.hidden = !active;
      });
    });

    tabs.append(tab);
    panels.append(panel);
    panel.append(pre);
    return { tab, panel };
  });

  group.prepend(tabs);
  group.append(panels);
});
