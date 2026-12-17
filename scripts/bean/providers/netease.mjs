import { BeanError, cleanText, fetchJson, uniqueStrings, yearFromDate } from '../lib.mjs';

function shanghaiDate(timestamp) {
  if (!timestamp) return undefined;
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(timestamp));
}

function httpsUrl(value) {
  if (!value) return undefined;
  return String(value).replace(/^http:/, 'https:');
}

/** 音乐专辑用网易云音乐专辑 ID */
export async function fetchNetease(rawId) {
  if (!/^\d+$/.test(rawId)) {
    throw new BeanError(`网易云专辑 ID 应该是数字：${rawId}`);
  }

  const data = await fetchJson(`https://music.163.com/api/v1/album/${rawId}`, {
    headers: {
      Referer: 'https://music.163.com/',
    },
  });

  const album = data.album;
  if (!album) {
    throw new BeanError(
      `网易云没有找到专辑：${rawId}${data.message ? `（${data.message}）` : ''}`,
    );
  }

  const title = cleanText(album.name);
  if (!title) {
    throw new BeanError(`网易云返回的专辑缺少名称：${rawId}`);
  }

  const artists = uniqueStrings([
    ...(album.artists ?? []).map((artist) => artist.name),
    album.artist?.name,
  ]);
  const releaseDate = shanghaiDate(album.publishTime);

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  addInfo('艺人', artists);
  addInfo('版本', [album.type, album.subType].filter(Boolean));
  addInfo('发行日期', releaseDate);
  addInfo('曲目数', album.size ? `${album.size} 首` : undefined);

  const imageUrl = httpsUrl(album.picUrl);

  return {
    title,
    year: yearFromDate(releaseDate),
    company: album.company ? uniqueStrings([album.company]) : [],
    companyLabel: '唱片公司',
    info,
    overview: cleanText(album.description),
    imageUrls: imageUrl ? [`${imageUrl}${imageUrl.includes('?') ? '&' : '?'}param=500y500`] : [],
    sourceUrl: `https://music.163.com/#/album?id=${rawId}`,
  };
}

/** 按专辑名搜索网易云 */
export async function searchNetease(query) {
  const text = cleanText(query);
  if (!text) return [];

  const url = new URL('https://music.163.com/api/search/get/web');
  url.searchParams.set('csrf_token', '');
  url.searchParams.set('s', text);
  url.searchParams.set('type', '10');
  url.searchParams.set('offset', '0');
  url.searchParams.set('total', 'true');
  url.searchParams.set('limit', '5');

  const data = await fetchJson(url.href, {
    headers: {
      Referer: 'https://music.163.com/',
    },
  });

  return (data.result?.albums ?? [])
    .map((album) => {
      const title = cleanText(album.name);
      if (!title) return null;

      const artists = uniqueStrings([
        ...(album.artists ?? []).map((artist) => artist.name),
        album.artist?.name,
      ]);
      const date = shanghaiDate(album.publishTime);

      return {
        source: 'netease',
        sourceLabel: '网易云音乐',
        dataId: `netease:${album.id}`,
        rawId: String(album.id),
        title,
        year: yearFromDate(date),
        description: [
          artists.join(' / '),
          cleanText(album.company),
          date,
        ]
          .filter(Boolean)
          .join(' · '),
        imageUrl: httpsUrl(album.picUrl),
      };
    })
    .filter(Boolean);
}
