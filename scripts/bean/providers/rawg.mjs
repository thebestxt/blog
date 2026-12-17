import {
  BeanError,
  cleanText,
  envValue,
  fetchJson,
  stripHtml,
  uniqueStrings,
  yearFromDate,
} from '../lib.mjs';

const API_BASE = 'https://api.rawg.io/api';

function rawgUrl(path, params = {}) {
  const apiKey = envValue('RAWG_API_KEY');
  if (!apiKey) {
    throw new BeanError(
      '缺少 RAWG_API_KEY：请在 .env 里填写 RAWG API Key（在 https://rawg.io/apidocs 申请）。',
    );
  }

  const url = new URL(`${API_BASE}${path}`);
  url.searchParams.set('key', apiKey);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  }
  return url.href;
}

function platformsOf(game) {
  return uniqueStrings((game.platforms ?? []).map((platform) => platform.platform?.name ?? platform.name));
}

function genresOf(game) {
  return uniqueStrings((game.genres ?? []).map((genre) => genre.name));
}

function companiesOf(game) {
  return uniqueStrings([
    ...(game.developers ?? []).map((company) => company.name),
    ...(game.publishers ?? []).map((company) => company.name),
  ]);
}

/** 游戏用 RAWG game ID */
export async function fetchRawg(rawId) {
  if (!/^\d+$/.test(rawId)) {
    throw new BeanError(`RAWG game ID 应该是数字：${rawId}`);
  }

  const game = await fetchJson(rawgUrl(`/games/${rawId}`));
  if (!game || !game.id) {
    throw new BeanError(`RAWG 没有找到 game ID：${rawId}`);
  }

  const title = cleanText(game.name);
  if (!title) {
    throw new BeanError(`RAWG 返回的游戏缺少名称：${rawId}`);
  }

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  addInfo('平台', platformsOf(game));
  addInfo('类型', genresOf(game));
  addInfo('发售日', game.released);
  addInfo('Metacritic', game.metacritic ? String(game.metacritic) : undefined);

  const overview =
    cleanText(game.description_raw) || cleanText(stripHtml(game.description ?? '')) || undefined;
  const imageUrl = game.background_image || game.background_image_additional || undefined;

  return {
    title,
    originalTitle: cleanText(game.name_original),
    year: yearFromDate(game.released),
    company: companiesOf(game),
    companyLabel: '开发商 / 发行商',
    info,
    overview,
    imageUrls: imageUrl ? [imageUrl] : [],
    sourceUrl: `https://rawg.io/games/${game.slug ?? encodeURIComponent(rawId)}`,
  };
}

/** 按名称搜索 RAWG */
export async function searchRawg(query) {
  const text = cleanText(query);
  if (!text) return [];

  const data = await fetchJson(
    rawgUrl('/games', {
      search: text,
      page_size: 5,
    }),
  );

  return (data.results ?? [])
    .map((game) => {
      const title = cleanText(game.name);
      if (!title || !game.id) return null;

      return {
        source: 'rawg',
        sourceLabel: 'RAWG',
        dataId: `rawg:${game.id}`,
        rawId: String(game.id),
        title,
        year: yearFromDate(game.released),
        description: [
          platformsOf(game).join(' / '),
          genresOf(game).join(' / '),
          game.metacritic ? `Metacritic ${game.metacritic}` : undefined,
        ]
          .filter(Boolean)
          .join(' · '),
        imageUrl: game.background_image || undefined,
      };
    })
    .filter(Boolean);
}
