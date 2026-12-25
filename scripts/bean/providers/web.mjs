import { BeanError, cleanText, fetchText, sleep, stripHtml } from '../lib.mjs';

const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';
const BAIDU_SEARCH = 'https://m.baidu.com/s';
let lastSearchAt = 0;

function decodeHtml(value) {
  return String(value)
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function textOf(html) {
  return cleanText(decodeHtml(stripHtml(html ?? '')));
}

function attributeMap(tag) {
  const map = {};
  const attrRe = /([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  for (const match of String(tag).matchAll(attrRe)) {
    map[match[1].toLowerCase()] = decodeHtml(match[2] ?? match[3] ?? match[4] ?? '');
  }
  return map;
}

function parseMeta(html) {
  const meta = {};
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = attributeMap(match[0]);
    const key = (attrs.property ?? attrs.name ?? '').toLowerCase();
    if (key && attrs.content) meta[key] = attrs.content;
  }
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return {
    title: textOf(titleMatch?.[1]),
    ogTitle: cleanText(meta['og:title']) ?? cleanText(meta['twitter:title']),
    description:
      cleanText(meta['og:description']) ??
      cleanText(meta['description']) ??
      cleanText(meta['twitter:description']),
    image:
      cleanText(meta['og:image']) ??
      cleanText(meta['og:image:secure_url']) ??
      cleanText(meta['twitter:image']),
  };
}

function jsonString(raw) {
  try {
    return JSON.parse(`"${raw}"`);
  } catch {
    return raw;
  }
}

/** 秀动演出页把详情放在 window.__NUXT__ 里，直接取标题、海报、时间、艺人、场地 */
function parseShowstart(html, url) {
  if (!/\/event\/\d+/.test(url) || !html.includes('window.__NUXT__')) return null;

  const detail = html.match(
    /detail:\{title:"((?:[^"\\]|\\.)*)",poster:"((?:[^"\\]|\\.)*)",.*?showTime:"((?:[^"\\]|\\.)*)"/,
  );
  if (!detail) return null;

  const performersBlock = html.match(/performers:\[([\s\S]*?)\],site:/)?.[1] ?? '';
  const performers = [...performersBlock.matchAll(/name:"((?:[^"\\]|\\.)*)"/g)]
    .map((match) => jsonString(match[1]))
    .filter(Boolean);
  const siteBlock = html.match(/site:\{([\s\S]*?)\},styles:/)?.[1] ?? '';
  const siteName = siteBlock.match(/name:"((?:[^"\\]|\\.)*)"/)?.[1];
  const siteCity = siteBlock.match(/cityName:"((?:[^"\\]|\\.)*)"/)?.[1];
  const siteAddress = siteBlock.match(/address:"((?:[^"\\]|\\.)*)"/)?.[1];
  const styles = html.match(/styles:"((?:[^"\\]|\\.)*)"/)?.[1];

  const info = [];
  const addInfo = (label, value) => {
    const text = cleanText(value);
    if (text) info.push({ label, value: text });
  };

  addInfo('艺人', performers.join(' / '));
  addInfo('时间', jsonString(detail[3]));
  addInfo('场地', siteName ? jsonString(siteName) : undefined);
  addInfo('城市', siteCity ? jsonString(siteCity) : undefined);
  addInfo('地址', siteAddress ? jsonString(siteAddress) : undefined);
  addInfo('类型', styles ? jsonString(styles) : undefined);

  return {
    title: jsonString(detail[1]),
    year: undefined,
    company: siteName ? [jsonString(siteName)] : [],
    companyLabel: '演出场地',
    info,
    imageUrls: [jsonString(detail[2])].filter(Boolean),
    sourceUrl: url,
  };
}

/** 从百度结果页提取可点击的网页结果 */
async function searchBaiduBlocks(query) {
  const now = Date.now();
  const wait = Math.max(0, lastSearchAt + 1200 - now);
  if (wait > 0) await sleep(wait);
  lastSearchAt = Date.now();

  const url = new URL(BAIDU_SEARCH);
  url.searchParams.set('wd', query);
  const html = await fetchText(url.href, {
    headers: {
      'User-Agent': BROWSER_UA,
      'Accept-Language': 'zh-CN,zh;q=0.9',
      Referer: 'https://m.baidu.com/',
    },
  });

  const starts = [...html.matchAll(/<div[^>]*class="c-result result"[^>]*>/g)];
  const results = [];

  for (let index = 0; index < starts.length; index += 1) {
    const start = starts[index];
    const end = starts[index + 1]?.index ?? html.length;
    const block = html.slice(start.index, end);
    const titleMatch = block.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    const title = textOf(titleMatch?.[1]);
    if (!title) continue;

    const logAttr = start[0].match(/data-log=(['"])([\s\S]*?)\1/)?.[2] ?? '';
    let urlFromResult = '';
    try {
      const log = JSON.parse(decodeHtml(logAttr));
      urlFromResult = log?.mu ?? log?.logCommonInfo?.exposureInfo?.url ?? '';
    } catch {
      urlFromResult =
        logAttr.match(/"mu"\s*:\s*"([^"]+)"/)?.[1] ??
        logAttr.match(/url(?:&quot;|")\s*:\s*(?:&quot;|")([^"&]+)/)?.[1] ??
        '';
    }

    if (!urlFromResult) continue;
    try {
      const parsed = new URL(decodeHtml(urlFromResult));
      if (!/^https?:$/.test(parsed.protocol)) continue;
      if (parsed.hostname === 'm.baidu.com' || parsed.hostname.endsWith('.baidu.com')) continue;
      if (parsed.hostname.endsWith('recommend_list.baidu.com')) continue;
      results.push({ title, url: parsed.href });
    } catch {
      /* 忽略解析失败的链接 */
    }
  }

  return results;
}

function candidateFromResult(result) {
  const host = new URL(result.url).hostname.replace(/^www\./, '');
  const encoded = encodeURIComponent(result.url);
  return {
    source: 'web',
    sourceLabel: '百度搜索',
    dataId: `web:${encoded}`,
    rawId: encoded,
    title: result.title,
    description: `来源：${host}`,
  };
}

/** 通过百度移动搜索结果找演出页面（网页标题 + 页面链接） */
export async function searchWeb(query) {
  const text = cleanText(query);
  if (!text) return [];

  const results = (await searchBaiduBlocks(text)).slice(0, 8);
  const seen = new Set();
  const candidates = [];
  for (const result of results) {
    if (seen.has(result.url)) continue;
    seen.add(result.url);
    candidates.push(candidateFromResult(result));
  }
  return candidates;
}

/** 按网页地址抓取标题、封面和简介；秀动演出页额外解析结构化信息 */
export async function fetchWeb(rawId) {
  let url;
  try {
    url = decodeURIComponent(rawId);
  } catch {
    url = rawId;
  }

  if (!/^https?:\/\//i.test(url)) {
    throw new BeanError(`网页 dataId 应该是百度结果里的链接：${rawId}`);
  }

  const html = await fetchText(url, {
    headers: {
      'User-Agent': BROWSER_UA,
      'Accept-Language': 'zh-CN,zh;q=0.9',
      Accept: 'text/html,application/xhtml+xml',
    },
  });

  const meta = parseMeta(html);
  const title = cleanText(meta.ogTitle) ?? cleanText(meta.title);
  if (!title || /(百度安全验证|访问异常页面|安全验证码)/.test(title)) {
    throw new BeanError(`页面需要验证或没有可读标题，换一个搜索结果试试：${url}`);
  }

  const showstart = parseShowstart(html, url);
  const host = new URL(url).hostname.replace(/^www\./, '');

  return {
    title: showstart?.title ?? title,
    year: showstart?.year,
    company: showstart?.company ?? [host],
    companyLabel: showstart?.companyLabel ?? '来源网站',
    info: showstart?.info,
    overview: showstart ? undefined : cleanText(meta.description),
    imageUrls: showstart?.imageUrls ?? (meta.image ? [meta.image] : []),
    sourceUrl: url,
  };
}
