/**
 * VitePress 风格的代码行标记（Shiki transformer）：
 *
 *   // [!code ++]        新增行
 *   // [!code --]        删除行
 *   /* [!code ++] *\/    CSS / 块注释
 *   # [!code ++]         shell / python
 *   <!-- [!code ++] -->  HTML
 *
 * 把行尾的标记注释去掉，给这一行加上 line--added / line--removed，
 * 再给 <pre> 加 has-diff，样式见 global.css。
 */

const MARKER_RE = /[ \t]*(?:\/\/|\/\*|#|<!--)[ \t]*\[!code (--|\+\+)\][ \t]*(?:\*\/|-->)?[ \t]*$/;

const textNodes = (node, out = []) => {
  for (const child of node.children ?? []) {
    if (child.type === 'text') out.push(child);
    else textNodes(child, out);
  }
  return out;
};

export const vitePressCodeMarkers = {
  name: 'vitepress-code-markers',

  line(hast) {
    const nodes = textNodes(hast);
    const text = nodes.map((node) => node.value).join('');
    const match = MARKER_RE.exec(text);
    if (!match) return;

    // 从行尾删掉标记（可能被语法高亮拆在几个 text 节点里）
    let rest = match[0].length;
    for (let i = nodes.length - 1; i >= 0 && rest > 0; i--) {
      const node = nodes[i];
      const cut = Math.min(rest, node.value.length);
      node.value = node.value.slice(0, node.value.length - cut);
      rest -= cut;
    }

    this.addClassToHast(hast, match[1] === '++' ? 'line--added' : 'line--removed');
  },

  pre(hast) {
    // 代码块标题（VitePress 的 ```vue [Before] 形式）
    const rawMeta = this.options?.meta?.__raw ?? '';
    const titleMatch = /\[([^\]]+)\]/.exec(rawMeta);
    if (titleMatch) {
      hast.properties = hast.properties ?? {};
      hast.properties['data-title'] = titleMatch[1];
    }

    const hasDiff = (this.lines ?? []).some((line) => {
      const classes = line.properties?.class ?? line.properties?.className;
      const names = Array.isArray(classes) ? classes : String(classes ?? '').split(/\s+/);
      return names.includes('line--added') || names.includes('line--removed');
    });
    if (hasDiff) this.addClassToHast(hast, 'has-diff');

    // 所有行都改成 block（行号、diff 标记都按行定位），去掉行间的换行文本
    for (const child of hast.children ?? []) {
      if (child.type === 'element' && child.tagName === 'code') {
        child.children = (child.children ?? []).filter(
          (node) => !(node.type === 'text' && /^\s*$/.test(node.value ?? '')),
        );
      }
    }
  },
};
