/**
 * 代码块右上角的复制按钮。
 * 行号和 [+]/[-] 标记是 CSS 伪元素生成的，所以复制时只取每行 .line 的 textContent。
 */

const COPY_TEXT = '复制';
const COPIED_TEXT = '已复制';

const codeOf = (pre: HTMLPreElement): string => {
  const lines = pre.querySelectorAll<HTMLElement>('.line');
  if (lines.length) {
    return Array.from(lines, (line) => line.textContent ?? '').join('\n');
  }
  return pre.querySelector('code')?.textContent ?? '';
};

const writeClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    /* 非 https 或没有权限时退回老办法 */
  }

  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-1000px';
  area.style.opacity = '0';
  document.body.append(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  return ok;
};

const enhance = (pre: HTMLPreElement): void => {
  if (pre.parentElement?.classList.contains('code-block')) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'code-block';
  pre.before(wrapper);
  wrapper.append(pre);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'code-copy';
  button.textContent = COPY_TEXT;
  button.setAttribute('aria-label', '复制代码');

  let timer = 0;
  button.addEventListener('click', async () => {
    if (!(await writeClipboard(codeOf(pre)))) return;
    button.textContent = COPIED_TEXT;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.textContent = COPY_TEXT;
    }, 1500);
  });

  wrapper.append(button);
};

document.querySelectorAll<HTMLPreElement>('main pre').forEach((pre) => {
  if (pre.querySelector('code')) enhance(pre);
});
