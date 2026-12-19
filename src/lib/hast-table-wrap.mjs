/**
 * 给正文里的表格包一层横向滚动容器。
 *
 * 表格里如果有长 URL、长行内代码之类不能断行的内容，表格的最小宽度会超过
 * 正文列宽，把整列撑开、压到右侧目录。包一层 overflow-x: auto 的 div 后，
 * 和 .prose pre 一样：宽度受正文列限制，超出的部分在容器内横向滚动。
 */
export const wrapTables = {
  name: 'wrap-tables',
  element: {
    filter: ['table'],
    visit(node, ctx) {
      ctx.wrapNode(node, {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'] },
        children: [],
      });
    },
  },
};
