import {
  BeanError,
  cleanText,
  envValue,
  fetchJson,
  uniqueStrings,
  yearFromDate,
} from '../lib.mjs';

const API_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

function tmdbClient() {
  const token = envValue('TMDB_ACCESS_TOKEN');
  const apiKey = envValue('TMDB_API_KEY');

  if (!token && !apiKey) {
    throw new BeanError(
      '缺少 TMDB 凭据：请在 .env 里填写 TMDB_API_KEY（或 TMDB_ACCESS_TOKEN）。',
    );
  }

  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const tmdbUrl = (path, params = {}) => {
    const url = new URL(`${API_BASE}${path}`);
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
    }
    if (!token && apiKey) url.searchParams.set('api_key', apiKey);
    return url.href;
  };

  return { tmdbUrl, headers };
}

/**
 * 电影 / 电视剧用 IMDb ID 作为 dataId，通过 TMDB 的 find 接口补全信息。
 * TMDB 支持 v3 API Key，也支持 v4 Read Access Token，两个配一个即可。
 */
export async function fetchImdb(rawId, category) {
  const { tmdbUrl, headers } = tmdbClient();

  const find = await fetchJson(
    tmdbUrl(`/find/${encodeURIComponent(rawId)}`, {
      external_source: 'imdb_id',
      language: 'zh-CN',
    }),
    { headers },
  );

  const found = category === 'movie' ? find.movie_results?.[0] : find.tv_results?.[0];
  if (!found) {
    throw new BeanError(
      `TMDB 没有找到 IMDb ID ${rawId} 对应的${category === 'movie' ? '电影' : '电视剧'}。`,
    );
  }

  const isMovie = category === 'movie';
  const details = await fetchJson(
    tmdbUrl(
      isMovie ? `/movie/${found.id}` : `/tv/${found.id}`,
      isMovie
        ? { language: 'zh-CN', append_to_response: 'credits' }
        : { language: 'zh-CN', append_to_response: 'credits,aggregate_credits' },
    ),
    { headers },
  );

  const title = cleanText(isMovie ? details.title : details.name) || cleanText(found.title ?? found.name);
  if (!title) {
    throw new BeanError(`TMDB 返回的${isMovie ? '电影' : '电视剧'}缺少标题：${rawId}`);
  }

  const genres = uniqueStrings((details.genres ?? []).map((genre) => genre.name)).join(' / ');
  const company = uniqueStrings((details.production_companies ?? []).map((item) => item.name));

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  if (isMovie) {
    const directors = (details.credits?.crew ?? [])
      .filter((person) => person.job === 'Director')
      .map((person) => person.name);
    addInfo('导演', directors);
    addInfo('类型', genres);
    addInfo('片长', details.runtime ? `${details.runtime} 分钟` : undefined);
    addInfo(
      '制片国家 / 地区',
      (details.production_countries ?? []).map((country) => country.name),
    );
    addInfo(
      '语言',
      (details.spoken_languages ?? []).map((language) => language.name),
    );
  } else {
    addInfo(
      '主创',
      (details.created_by ?? []).map((person) => person.name),
    );
    addInfo('类型', genres);
    addInfo('季数', details.number_of_seasons ? `${details.number_of_seasons} 季` : undefined);
    addInfo('集数', details.number_of_episodes ? `${details.number_of_episodes} 集` : undefined);
    addInfo(
      '播出平台',
      (details.networks ?? []).map((network) => network.name),
    );
  }

  return {
    title,
    originalTitle: cleanText(isMovie ? details.original_title : details.original_name) || undefined,
    year: yearFromDate(isMovie ? details.release_date : details.first_air_date),
    company,
    companyLabel: '出品公司',
    info,
    overview: cleanText(details.overview) || undefined,
    imageUrl: details.poster_path ? `${IMAGE_BASE}${details.poster_path}` : undefined,
    sourceUrl: `https://www.imdb.com/title/${encodeURIComponent(rawId)}/`,
  };
}

/** 按作品名搜索 TMDB；选中后再解析出对应的 IMDb ID */
export async function searchImdb(query, category) {
  const text = cleanText(query);
  if (!text) return [];

  const { tmdbUrl, headers } = tmdbClient();
  const type = category === 'movie' ? 'movie' : 'tv';
  const data = await fetchJson(
    tmdbUrl(`/search/${type}`, {
      query: text,
      language: 'zh-CN',
      include_adult: 'false',
      page: 1,
    }),
    { headers },
  );

  return (data.results ?? [])
    .slice(0, 5)
    .map((item) => {
      const title = cleanText(item.title ?? item.name ?? item.original_title ?? item.original_name);
      if (!title) return null;

      const originalTitle = cleanText(item.original_title ?? item.original_name);
      const overview = cleanText(item.overview);
      const year = yearFromDate(item.release_date ?? item.first_air_date);

      return {
        source: 'imdb',
        sourceLabel: 'TMDB → IMDb',
        title,
        year,
        description: [
          originalTitle && originalTitle !== title ? originalTitle : undefined,
          overview?.slice(0, 100),
        ]
          .filter(Boolean)
          .join(' · '),
        imageUrl: item.poster_path ? `${IMAGE_BASE}${item.poster_path}` : undefined,
        async resolve() {
          const external = await fetchJson(tmdbUrl(`/${type}/${item.id}/external_ids`), { headers });
          const imdbId = cleanText(external.imdb_id);
          if (!imdbId) {
            throw new BeanError(`TMDB 上没有找到《${title}》的 IMDb ID，请换一个候选。`);
          }
          return `imdb:${imdbId}`;
        },
      };
    })
    .filter(Boolean);
}
