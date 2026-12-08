/**
 * 友链页专用：让 src/pages/pages/friends.md 里的所有外链在新标签页打开。
 *
 * 只对友链这一篇 Markdown 生效，文章正文里的外链不受影响。
 * Sätteri 的 hast 插件工厂能拿到 fileURL / source，用它判断当前文档。
 */
export const friendsExternalLinksNewTab = ({ fileURL, source }) => {
  const path = fileURL?.pathname ?? '';
  const isFriendsPage =
    path.endsWith('/pages/friends.md') || /^title:\s*友情链接\s*$/m.test(source);
  if (!isFriendsPage) return null;

  return {
    name: 'friends-external-links-new-tab',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties?.href;
        if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return;
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(node, 'rel', ['noopener', 'noreferrer']);
      },
    },
  };
};
