import { BeanError, cleanText, fetchJson, sleep, uniqueStrings, yearFromDate } from '../lib.mjs';

const API_BASE = 'https://musicbrainz.org/ws/2';
let lastRequestAt = 0;

/** MusicBrainz 限制每秒 1 次请求；服务偶尔 503，自动等一会重试 */
async function mbFetch(path) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const wait = Math.max(0, lastRequestAt + 1100 - Date.now());
    if (wait > 0) await sleep(wait);
    lastRequestAt = Date.now();

    try {
      return await fetchJson(`${API_BASE}${path}`);
    } catch (error) {
      const message = error?.message ?? '';
      const retryable = /(429|503|busy|timeout)/i.test(message);
      if (!retryable || attempt === 2) throw error;
      await sleep(1500 * (attempt + 1));
    }
  }
}

function artistCredit(credits) {
  return cleanText(
    (credits ?? [])
      .map((credit) => `${credit.name ?? credit.artist?.name ?? ''}${credit.joinphrase ?? ''}`)
      .join(''),
  );
}

function releaseType(entity) {
  const group = entity?.['release-group'] ?? entity;
  return uniqueStrings([group?.['primary-type'], ...(group?.['secondary-types'] ?? [])]).join(' / ');
}

function trackCount(release) {
  const counts = (release?.media ?? []).map((medium) => medium['track-count'] ?? medium.tracks?.length);
  const total = counts.reduce((sum, count) => sum + (count ?? 0), 0);
  return total || undefined;
}

function labelsOf(release) {
  return uniqueStrings(
    (release?.['label-info'] ?? []).map((item) => item.label?.name),
  );
}

const regionNames = new Intl.DisplayNames(['zh'], { type: 'region' });

function countryName(code) {
  if (!code) return undefined;
  if (code === 'XW') return '全球';
  try {
    return regionNames.of(code) || code;
  } catch {
    return code;
  }
}

function buildWork(release, fallback) {
  const title = cleanText(release?.title ?? fallback?.title);
  if (!title) {
    throw new BeanError('MusicBrainz 返回的专辑缺少标题。');
  }

  const info = [];
  const addInfo = (label, value) => {
    const text = Array.isArray(value) ? uniqueStrings(value).join(' / ') : cleanText(value);
    if (text) info.push({ label, value: text });
  };

  const date = cleanText(release?.date ?? fallback?.firstReleaseDate);
  const groupId = release?.['release-group']?.id ?? fallback?.groupId;
  const releaseId = release?.id ?? fallback?.releaseId;

  addInfo('艺人', artistCredit(release?.['artist-credit'] ?? fallback?.artistCredit));
  addInfo('类型', releaseType(release ?? fallback?.releaseGroup));
  addInfo('曲目数', trackCount(release) ? `${trackCount(release)} 首` : undefined);
  addInfo('发行日期', date);
  addInfo('发行国家', countryName(release?.country));

  const imageUrls = [
    releaseId ? `https://coverartarchive.org/release/${releaseId}/front-500` : undefined,
    groupId ? `https://coverartarchive.org/release-group/${groupId}/front-500` : undefined,
  ].filter(Boolean);

  return {
    title,
    year: yearFromDate(date),
    company: labelsOf(release),
    companyLabel: '唱片公司',
    info,
    imageUrls,
    sourceUrl: releaseId
      ? `https://musicbrainz.org/release/${releaseId}`
      : `https://musicbrainz.org/release-group/${groupId}`,
  };
}

/** 音乐专辑用 MusicBrainz 的 release 或 release-group MBID */
export async function fetchMusicBrainz(rawId) {
  const id = encodeURIComponent(rawId);

  let release;
  let releaseError;
  try {
    release = await mbFetch(`/release/${id}?inc=artist-credits+labels+media+release-groups&fmt=json`);
    if (release?.error) throw new BeanError(release.error);
  } catch (error) {
    releaseError = error;
    release = undefined;
  }

  if (release?.id) {
    return buildWork(release, {
      artistCredit: release['artist-credit'],
      releaseGroup: release['release-group'],
      groupId: release['release-group']?.id,
      releaseId: release.id,
      title: release.title,
      firstReleaseDate: release.date,
    });
  }

  let group;
  let groupError;
  try {
    group = await mbFetch(`/release-group/${id}?inc=artist-credits+releases&fmt=json`);
    if (group?.error) throw new BeanError(group.error);
  } catch (error) {
    groupError = error;
    group = undefined;
  }

  if (!group?.id) {
    throw new BeanError(
      `MusicBrainz 没有找到 release 或 release-group：${rawId}` +
        (releaseError ? `\nrelease 查询：${releaseError.message}` : '') +
        (groupError ? `\nrelease-group 查询：${groupError.message}` : ''),
      { cause: groupError ?? releaseError },
    );
  }

  const releases = group.releases ?? [];
  const chosen =
    releases
      .filter((item) => item.id)
      .sort((a, b) => {
        const officialA = a.status === 'Official' ? 0 : 1;
        const officialB = b.status === 'Official' ? 0 : 1;
        if (officialA !== officialB) return officialA - officialB;
        return String(a.date ?? '9999').localeCompare(String(b.date ?? '9999'));
      })[0] ?? undefined;

  let chosenRelease;
  if (chosen?.id) {
    try {
      chosenRelease = await mbFetch(
        `/release/${encodeURIComponent(chosen.id)}?inc=artist-credits+labels+media+release-groups&fmt=json`,
      );
      if (chosenRelease?.error) chosenRelease = undefined;
    } catch {
      chosenRelease = undefined;
    }
  }

  return buildWork(chosenRelease, {
    artistCredit: group['artist-credit'],
    releaseGroup: group,
    groupId: group.id,
    releaseId: chosen?.id,
    title: group.title,
    firstReleaseDate: group['first-release-date'],
  });
}

/** 按专辑名搜索 MusicBrainz 的 release-group */
export async function searchMusicBrainz(query) {
  const text = cleanText(query);
  if (!text) return [];

  const escaped = text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  const lucene = `releasegroup:"${escaped}"`;
  const data = await mbFetch(
    `/release-group?query=${encodeURIComponent(lucene)}&fmt=json&limit=5`,
  );

  return (data['release-groups'] ?? [])
    .map((group) => {
      const title = cleanText(group.title);
      if (!title) return null;

      return {
        source: 'musicbrainz',
        sourceLabel: 'MusicBrainz',
        dataId: `musicbrainz:${group.id}`,
        rawId: group.id,
        title,
        year: yearFromDate(group['first-release-date']),
        description: [
          artistCredit(group['artist-credit']),
          releaseType(group),
          group['first-release-date'],
        ]
          .filter(Boolean)
          .join(' · '),
      };
    })
    .filter(Boolean);
}
