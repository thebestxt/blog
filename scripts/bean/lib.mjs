import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

/** MusicBrainz 等接口要求带一个能表明来源的 User-Agent */
export const USER_AGENT =
  process.env.BEAN_USER_AGENT || 'blog-uni-bean/1.0 (https://thebestxt.cc)';

export class BeanError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = 'BeanError';
    this.status = options?.status;
  }
}

export function envValue(name) {
  return process.env[name]?.trim() ?? '';
}

/** 报错时不把 API Key / Client Secret 打到终端里 */
export function redactUrl(value) {
  try {
    const url = new URL(String(value));
    for (const key of [...url.searchParams.keys()]) {
      if (/key|secret|token/i.test(key)) url.searchParams.set(key, '***');
    }
    return url.href;
  } catch {
    return String(value);
  }
}

export function requireEnv(name, hint = '') {
  const value = envValue(name);
  if (!value) {
    throw new BeanError(`缺少环境变量 ${name}。${hint}`.trim());
  }
  return value;
}

const RETRYABLE_NETWORK_CODES = new Set([
  'ECONNRESET',
  'ECONNREFUSED',
  'ETIMEDOUT',
  'EAI_AGAIN',
  'ENOTFOUND',
  'ENETUNREACH',
  'EHOSTUNREACH',
  'UND_ERR_CONNECT_TIMEOUT',
  'UND_ERR_SOCKET',
  'UND_ERR_HEADERS_TIMEOUT',
  'UND_ERR_BODY_TIMEOUT',
]);

function networkErrorHint(code) {
  if (!code) return '';
  if (
    /^(UND_ERR_CONNECT|ECONNREFUSED|ECONNRESET|ETIMEDOUT|ENETUNREACH|EHOSTUNREACH|EAI_AGAIN|ENOTFOUND)/.test(
      code,
    )
  ) {
    return '；如果是访问 TMDB / Google / Twitch 等境外服务，请确认终端里的 http_proxy / https_proxy 和 NODE_USE_ENV_PROXY 已生效';
  }
  return '';
}

function requestErrorDetail(error) {
  const cause = error?.cause;
  if (!cause) return '';
  const code = cause.code;
  const message = cause.message ?? String(cause);
  return [code, message].filter(Boolean).join('：');
}

async function request(url, options = {}) {
  const { headers = {}, timeout = 30000, ...init } = options;
  const finalHeaders = {
    'User-Agent': USER_AGENT,
    ...headers,
  };

  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      return await fetch(url, {
        ...init,
        headers: finalHeaders,
        signal: AbortSignal.timeout(timeout),
      });
    } catch (error) {
      lastError = error;
      const code = error?.cause?.code;
      const retryable = RETRYABLE_NETWORK_CODES.has(code);
      if (attempt === 0 && retryable) {
        await sleep(600);
        continue;
      }
      break;
    }
  }

  const detail = requestErrorDetail(lastError);
  const hint = networkErrorHint(lastError?.cause?.code);
  throw new BeanError(
    `请求失败：${redactUrl(url)}（${lastError?.message ?? lastError}${detail ? `；${detail}` : ''}${hint}）`,
    { cause: lastError },
  );
}

export async function fetchText(url, options) {
  const response = await request(url, options);
  if (!response.ok) {
    let detail = '';
    try {
      detail = (await response.text()).replace(/\s+/g, ' ').slice(0, 300);
    } catch {
      /* 响应体拿不到就只报状态码 */
    }
    throw new BeanError(`请求失败 ${response.status}：${redactUrl(url)}${detail ? `\n${detail}` : ''}`);
  }
  return response.text();
}

export async function fetchJson(url, options) {
  const { headers = {}, ...init } = options ?? {};
  const text = await fetchText(url, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...headers,
    },
  });

  try {
    return JSON.parse(text);
  } catch (error) {
    throw new BeanError(`返回内容不是合法 JSON：${redactUrl(url)}`, { cause: error });
  }
}

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** 把 Steam 等接口返回的 HTML 简介压成纯文本 */
export function stripHtml(value) {
  return String(value)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

export function cleanText(value) {
  if (typeof value !== 'string') return undefined;
  const text = value.replace(/\r\n/g, '\n').replace(/\u00a0/g, ' ').trim();
  return text || undefined;
}

export function yearFromDate(value) {
  if (value === undefined || value === null) return undefined;
  const match = String(value).match(/(\d{4})/);
  return match ? Number(match[1]) : undefined;
}

export function uniqueStrings(values) {
  return [...new Set(values.map((value) => cleanText(value)).filter(Boolean))];
}

function imageExtension(contentType, url) {
  const type = String(contentType || '').toLowerCase();
  if (type.includes('png')) return 'png';
  if (type.includes('webp')) return 'webp';
  if (type.includes('gif')) return 'gif';
  if (type.includes('avif')) return 'avif';
  if (type.includes('jpeg') || type.includes('jpg')) return 'jpg';

  const fromUrl = String(url).split('?')[0].match(/\.(jpe?g|png|webp|gif|avif)$/i);
  if (fromUrl) return fromUrl[1].toLowerCase().replace('jpeg', 'jpg');

  return 'jpg';
}

/**
 * 下载封面到 public/bean/<category>/。
 * 返回站内路径和实际文件路径，站内路径用于 works JSON。
 */
export async function downloadImage({ imageUrl, dataId, category, publicDir, routePrefix = '/bean' }) {
  const response = await request(imageUrl, { headers: { Accept: 'image/*' }, timeout: 60000 });
  if (!response.ok) {
    throw new BeanError(`下载图片失败 ${response.status}：${redactUrl(imageUrl)}`, {
      status: response.status,
    });
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.toLowerCase().startsWith('text/html')) {
    throw new BeanError(`图片地址返回了网页：${redactUrl(imageUrl)}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length === 0) {
    throw new BeanError(`图片内容为空：${redactUrl(imageUrl)}`);
  }

  const extension = imageExtension(contentType, imageUrl);
  const safeName = dataId
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 140);
  const image = `${routePrefix}/${category}/${safeName}.${extension}`;
  const filePath = join(publicDir, image.slice(1));

  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, buffer);

  return { image, filePath };
}
