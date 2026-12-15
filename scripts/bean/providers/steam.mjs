import {
  BeanError,
  cleanText,
  fetchJson,
  stripHtml,
  uniqueStrings,
  yearFromDate,
} from '../lib.mjs';

/** 游戏用 Steam App ID */
export async function fetchSteam(rawId) {
  const url = new URL('https://store.steampowered.com/api/appdetails');
  url.searchParams.set('appids', rawId);
  url.searchParams.set('l', 'schinese');
  url.searchParams.set('cc', 'cn');

  const data = await fetchJson(url.href);
  const entry = data[rawId];
  if (!entry?.success || !entry.data) {
    throw new BeanError(`Steam 没有找到 App ID：${rawId}`);
  }

  const game = entry.data;
  const title = cleanText(game.name);
  if (!title) {
    throw new BeanError(`Steam 返回的游戏缺少名称：${rawId}`);
  }

  const platforms = [];
  if (game.platforms?.windows) platforms.push('Windows');
  if (game.platforms?.mac) platforms.push('macOS');
  if (game.platforms?.linux) platforms.push('Linux');

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  addInfo('平台', platforms);
  addInfo(
    '类型',
    (game.genres ?? []).map((genre) => genre.description),
  );
  addInfo('发售日', game.release_date?.date);

  return {
    title,
    year: yearFromDate(game.release_date?.date),
    company: uniqueStrings([...(game.developers ?? []), ...(game.publishers ?? [])]),
    companyLabel: '开发商 / 发行商',
    info,
    overview: cleanText(stripHtml(game.short_description ?? game.about_the_game ?? '')),
    imageUrls: [
      `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${rawId}/library_600x900.jpg`,
      game.header_image,
    ].filter(Boolean),
    sourceUrl: `https://store.steampowered.com/app/${encodeURIComponent(rawId)}/`,
  };
}

/** 按名称搜索 Steam 商店（只搜游戏 app） */
export async function searchSteam(query) {
  const text = cleanText(query);
  if (!text) return [];

  const url = new URL('https://store.steampowered.com/api/storesearch/');
  url.searchParams.set('term', text);
  url.searchParams.set('l', 'schinese');
  url.searchParams.set('cc', 'cn');

  const data = await fetchJson(url.href);
  return (data.items ?? [])
    .filter((item) => item.type === 'app')
    .slice(0, 5)
    .map((item) => {
      const title = cleanText(item.name);
      if (!title) return null;

      const platforms = [];
      if (item.platforms?.windows) platforms.push('Windows');
      if (item.platforms?.mac) platforms.push('macOS');
      if (item.platforms?.linux) platforms.push('Linux');

      return {
        source: 'steam',
        sourceLabel: 'Steam',
        dataId: `steam:${item.id}`,
        rawId: String(item.id),
        title,
        description: [
          platforms.join(' / '),
          item.metascore ? `Metascore ${item.metascore}` : undefined,
        ]
          .filter(Boolean)
          .join(' · '),
        imageUrl: item.tiny_image,
      };
    })
    .filter(Boolean);
}
