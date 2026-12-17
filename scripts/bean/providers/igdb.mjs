import {
  BeanError,
  cleanText,
  fetchJson,
  requireEnv,
  uniqueStrings,
} from '../lib.mjs';

let tokenCache;

async function getAccessToken() {
  const clientId = requireEnv(
    'IGDB_CLIENT_ID',
    '在 .env 里填写 Twitch 应用的 Client ID。',
  );
  const clientSecret = requireEnv(
    'IGDB_CLIENT_SECRET',
    '在 .env 里填写 Twitch 应用的 Client Secret。',
  );

  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) {
    return { clientId, token: tokenCache.token };
  }

  const url = new URL('https://id.twitch.tv/oauth2/token');
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('client_secret', clientSecret);
  url.searchParams.set('grant_type', 'client_credentials');

  const data = await fetchJson(url.href, { method: 'POST' });
  if (!data.access_token) {
    throw new BeanError('Twitch 没有返回 access_token，请检查 IGDB 凭据。');
  }

  tokenCache = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };

  return { clientId, token: tokenCache.token };
}

/** 游戏用 IGDB game ID（数字） */
export async function fetchIgdb(rawId) {
  if (!/^\d+$/.test(rawId)) {
    throw new BeanError(`IGDB game ID 应该是数字：${rawId}`);
  }

  const { clientId, token } = await getAccessToken();
  const query = `
    fields name, first_release_date, summary, url, cover.url,
      involved_companies.company.name, involved_companies.developer,
      involved_companies.publisher, genres.name, platforms.name;
    where id = ${rawId};
  `;

  const games = await fetchJson('https://api.igdb.com/v4/games', {
    method: 'POST',
    headers: {
      'Client-ID': clientId,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'text/plain',
    },
    body: query,
  });

  const game = Array.isArray(games) ? games[0] : undefined;
  if (!game) {
    throw new BeanError(`IGDB 没有找到 game ID：${rawId}`);
  }

  const title = cleanText(game.name);
  if (!title) {
    throw new BeanError(`IGDB 返回的游戏缺少名称：${rawId}`);
  }

  const developers = (game.involved_companies ?? [])
    .filter((item) => item.developer)
    .map((item) => item.company?.name);
  const publishers = (game.involved_companies ?? [])
    .filter((item) => item.publisher)
    .map((item) => item.company?.name);

  const releaseDate = game.first_release_date
    ? new Date(game.first_release_date * 1000).toISOString().slice(0, 10)
    : undefined;

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  addInfo(
    '平台',
    (game.platforms ?? []).map((platform) => platform.name),
  );
  addInfo(
    '类型',
    (game.genres ?? []).map((genre) => genre.name),
  );
  addInfo('发售日', releaseDate);

  const rawCoverUrl = game.cover?.url;
  const coverUrl = rawCoverUrl
    ? (rawCoverUrl.startsWith('//') ? `https:${rawCoverUrl}` : rawCoverUrl)
        .replace('/t_thumb/', '/t_cover_big/')
    : undefined;

  return {
    title,
    year: game.first_release_date
      ? new Date(game.first_release_date * 1000).getUTCFullYear()
      : undefined,
    company: uniqueStrings([...developers, ...publishers]),
    companyLabel: '开发商 / 发行商',
    info,
    overview: cleanText(game.summary),
    imageUrls: coverUrl ? [coverUrl] : [],
    sourceUrl: game.url || `https://www.igdb.com/games/${rawId}`,
  };
}

/** 按名称搜索 IGDB */
export async function searchIgdb(query) {
  const text = cleanText(query);
  if (!text) return [];

  const { clientId, token } = await getAccessToken();
  const escaped = text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  const body = `search "${escaped}";
    fields name, first_release_date, cover.url, involved_companies.company.name, platforms.name;
    limit 5;
  `;

  const games = await fetchJson('https://api.igdb.com/v4/games', {
    method: 'POST',
    headers: {
      'Client-ID': clientId,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'text/plain',
    },
    body,
  });

  return (Array.isArray(games) ? games : [])
    .map((game) => {
      const title = cleanText(game.name);
      if (!title) return null;

      const companies = uniqueStrings(
        (game.involved_companies ?? []).map((item) => item.company?.name),
      );

      return {
        source: 'igdb',
        sourceLabel: 'IGDB',
        dataId: `igdb:${game.id}`,
        rawId: String(game.id),
        title,
        year: game.first_release_date
          ? new Date(game.first_release_date * 1000).getUTCFullYear()
          : undefined,
        description: [
          companies.join(' / '),
          uniqueStrings((game.platforms ?? []).map((platform) => platform.name)).join(' / '),
        ]
          .filter(Boolean)
          .join(' · '),
        imageUrl: game.cover?.url
          ? (game.cover.url.startsWith('//') ? `https:${game.cover.url}` : game.cover.url).replace(
              '/t_thumb/',
              '/t_cover_big/',
            )
          : undefined,
      };
    })
    .filter(Boolean);
}
