/** 把 Markdown 里的 [[toc]] 占位替换成当前页面的内嵌目录。 */
document.querySelectorAll<HTMLElement>('[data-inline-toc]').forEach((nav) => {
  const root = nav.closest('.prose') ?? document.querySelector('main') ?? document;
  const headings = Array.from(root.querySelectorAll<HTMLElement>('h2, h3')).filter(
    (heading) => heading.textContent?.trim() !== '目录',
  );
  if (headings.length < 2) {
    nav.remove();
    return;
  }

  const list = document.createElement('ol');
  list.className = 'inline-toc__list';
  headings.forEach((heading) => {
    if (!heading.id) return;
    const item = document.createElement('li');
    if (heading.tagName === 'H3') item.className = 'inline-toc__item--sub';
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent ?? '';
    item.append(link);
    list.append(item);
  });
  nav.append(list);
});
