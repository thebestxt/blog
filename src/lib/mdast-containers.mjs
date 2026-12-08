/**
 * VitePress 风格的 ::: 容器（:::tip / :::warning / :::info …）。
 * Sätteri 解析出 containerDirective 后，这里把它映射成一个带 class 的 div。
 * 没写标题的容器按 VitePress 的默认值显示类型名的大写：INFO / TIP / WARNING / DANGER。
 */

const DEFAULT_TITLES = {
  info: 'INFO',
  tip: 'TIP',
  warning: 'WARNING',
  danger: 'DANGER',
};

const textOf = (node) =>
  node.type === 'text' ? (node.value ?? '') : (node.children ?? []).map(textOf).join('');

const titleParagraph = (children) => ({
  type: 'paragraph',
  data: { hName: 'p', hProperties: { className: ['custom-block__title'] } },
  children,
});

const textTitle = (text) => titleParagraph([{ type: 'text', value: text }]);

export const vitePressContainers = {
  name: 'vitepress-containers',
  containerDirective(node, ctx) {
    const type = String(node.name || 'info');

    // :::code-group 由客户端脚本切成标签页
    if (type === 'code-group') {
      ctx.setProperty(node, 'data', {
        hName: 'div',
        hProperties: { className: ['code-group'] },
      });
      return;
    }

    const title = node.attributes?.title ?? null;

    ctx.setProperty(node, 'data', {
      hName: 'div',
      hProperties: {
        className: ['custom-block', `custom-block--${type}`],
      },
    });

    let hasTitle = false;

    // :::tip[标题]：Sätteri 会把标题段标记成 directiveLabel
    const first = node.children?.[0];
    if (first && first.type === 'paragraph' && first.data?.directiveLabel) {
      const text = textOf(first).trim();
      if (text) {
        ctx.removeChildAt(node, 0);
        ctx.insertChildAt(node, 0, titleParagraph(first.children ?? []));
        hasTitle = true;
      }
    }

    // :::tip{title="标题"} 这种写法
    if (title) {
      ctx.prependChild(node, textTitle(String(title)));
      hasTitle = true;
    }

    // 没写标题时，和 VitePress 一样显示类型名的大写
    if (!hasTitle && DEFAULT_TITLES[type]) {
      ctx.prependChild(node, textTitle(DEFAULT_TITLES[type]));
    }
  },

  // [[toc]] 占位，客户端脚本按页面标题生成内嵌目录
  paragraph(node, ctx) {
    if (textOf(node).trim() !== '[[toc]]') return;
    ctx.setProperty(node, 'data', {
      hName: 'nav',
      hProperties: { className: ['inline-toc'], 'data-inline-toc': '' },
    });
    for (let i = (node.children?.length ?? 0) - 1; i >= 0; i--) {
      ctx.removeChildAt(node, i);
    }
  },
};
