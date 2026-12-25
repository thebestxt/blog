#!/usr/bin/env node
import { select } from '@inquirer/prompts';
import { existsSync } from 'node:fs';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { BEAN_CATEGORIES } from '../src/data/bean/categories.ts';
import { BEAN_SOURCE_MAP, parseBeanDataId } from '../src/data/bean/sources.ts';
import { BeanError, downloadImage } from './bean/lib.mjs';
import { fetchGoogleBooks } from './bean/providers/googlebooks.mjs';
import { fetchIgdb } from './bean/providers/igdb.mjs';
import { fetchImdb } from './bean/providers/imdb.mjs';
import { fetchMusicBrainz } from './bean/providers/musicbrainz.mjs';
import { fetchNetease } from './bean/providers/netease.mjs';
import { fetchOpenLibrary } from './bean/providers/openlibrary.mjs';
import { fetchRawg } from './bean/providers/rawg.mjs';
import { fetchSteam } from './bean/providers/steam.mjs';
import { fetchWeb } from './bean/providers/web.mjs';
import { formatCandidateLabel, searchCandidates } from './bean/search.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = join(ROOT, 'public');
const WORKS_DIR = join(ROOT, 'src/data/bean/works');
const RESOLVED_FILE = join(ROOT, 'src/data/bean/resolved.json');

const PROVIDERS = {
  imdb: fetchImdb,
  googlebooks: fetchGoogleBooks,
  openlibrary: fetchOpenLibrary,
  steam: fetchSteam,
  rawg: fetchRawg,
  igdb: fetchIgdb,
  netease: fetchNetease,
  musicbrainz: fetchMusicBrainz,
  web: fetchWeb,
};

const HELP = `用法（pnpm）：
  pnpm bean:fetch                       解析只填了 title 的记录，并抓取未转储作品
  pnpm bean:fetch --dry-run             只列出待解析标题和未转储项
  pnpm bean:fetch --force <id>          强制刷新指定作品
  pnpm bean:fetch --category <分类>     只处理某个分类（movie/tv/book/game/show/album）

用 npm 时，参数前加 --：
  npm run bean:fetch -- --dry-run
  npm run bean:fetch -- --force imdb:tt0111161

说明：
  - 记录可以只填 title。脚本会按分类搜索候选，并在终端里让你选择是哪一个。
    keywords 是搜索别名数组，会和 title 一起搜索，但页面始终显示 title。
  - 确认后的 dataId 写进 src/data/bean/resolved.json，下次不用再选。
  - 搜索源：电影/电视剧 TMDB；书 Google Books / Open Library；
    游戏 Steam / RAWG（配置了 Twitch 凭据时再加 IGDB）；音乐专辑网易云 / MusicBrainz；
    演出 百度搜索 / MusicBrainz 活动。
  - --dry-run 不会弹出交互，只报告待解析标题。
  - manual: dataId、记录里的 work 字段，以及 done: true 的记录不会触发自动抓取。
  - done: true 默认跳过解析和抓取；--force 是显式刷新，仍会抓取指定 dataId。
  - API 凭据放在项目根目录的 .env 中，参考 .env.example。`;

function parseArgs(argv) {
  const args = { dryRun: false, force: null, category: null, help: false };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === '--') {
      // 兼容 pnpm bean:fetch -- --dry-run 这种写法
      continue;
    } else if (arg === '--dry-run') {
      args.dryRun = true;
    } else if (arg === '--help' || arg === '-h') {
      args.help = true;
    } else if (arg === '--force' || arg.startsWith('--force=')) {
      const value = arg === '--force' ? argv[++index] : arg.slice('--force='.length);
      if (!value) throw new BeanError('--force 后面需要跟一个 dataId。');
      args.force = value;
    } else if (arg === '--category' || arg.startsWith('--category=')) {
      const value = arg === '--category' ? argv[++index] : arg.slice('--category='.length);
      if (!value) throw new BeanError('--category 后面需要跟一个分类。');
      args.category = value;
    } else {
      throw new BeanError(`不认识的参数：${arg}\n\n${HELP}`);
    }
  }

  if (args.category && !BEAN_CATEGORIES.some((category) => category.key === args.category)) {
    throw new BeanError(
      `未知分类：${args.category}。可选：${BEAN_CATEGORIES.map((category) => category.key).join(' / ')}`,
    );
  }

  return args;
}

function cleanTitle(value) {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  return text || undefined;
}

function normalizeKeywords(value, errors, context) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    errors.push(`${context} 的 keywords 必须是字符串数组。`);
    return [];
  }

  const keywords = [];
  for (const item of value) {
    const keyword = cleanTitle(item);
    if (!keyword) {
      errors.push(`${context} 的 keywords 里每项都必须是非空字符串。`);
      continue;
    }
    if (!keywords.includes(keyword)) keywords.push(keyword);
  }
  return keywords;
}

function normalizeDone(value, errors, context) {
  if (value === undefined) return false;
  if (typeof value !== 'boolean') {
    errors.push(`${context} 的 done 必须是 true 或 false。`);
    return false;
  }
  return value;
}

/** 解析映射先看页面填写名，再回退到 keywords（兼容之前用别名解析的记录） */
function findMappedDataId(resolved, category, title, keywords = []) {
  const map = resolved[category] ?? {};
  for (const key of [title, ...keywords]) {
    const mapped = cleanTitle(map[key]);
    if (mapped) return mapped;
  }
  return undefined;
}

function initialResolved() {
  return Object.fromEntries(BEAN_CATEGORIES.map((category) => [category.key, {}]));
}

async function readResolved() {
  try {
    const text = await readFile(RESOLVED_FILE, 'utf8');
    const data = JSON.parse(text);
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('文件内容不是对象');
    }
    return data;
  } catch (error) {
    if (error?.code === 'ENOENT') return initialResolved();
    throw new BeanError(`读取 ${RESOLVED_FILE} 失败：${error.message}`, { cause: error });
  }
}

async function writeResolved(resolved) {
  await writeFile(RESOLVED_FILE, `${JSON.stringify(resolved, null, 2)}\n`, 'utf8');
}

function validateDataId(dataId, category, errors, context) {
  const parsed = parseBeanDataId(dataId);
  if (!parsed) {
    errors.push(`${context} 的 dataId 格式不对：${dataId}`);
    return null;
  }

  const sourceConfig = BEAN_SOURCE_MAP[parsed.source];
  if (!sourceConfig.categories.includes(category)) {
    errors.push(
      `${context} 的 ${dataId} 使用了不允许的来源 ${parsed.source}，` +
        `这个来源只能用于：${sourceConfig.categories.join(' / ')}`,
    );
    return null;
  }

  return parsed;
}

async function loadEntries(resolved, errors) {
  const entries = [];

  for (const category of BEAN_CATEGORIES) {
    const moduleUrl = new URL(`../src/data/bean/records/${category.key}.ts`, import.meta.url);
    const module = await import(moduleUrl.href);
    const records = module.default;

    if (!Array.isArray(records)) {
      errors.push(`${category.key}.ts 没有导出数组。`);
      continue;
    }

    for (const record of records) {
      if (!record || typeof record !== 'object') {
        errors.push(`${category.key}.ts 里有一条记录不是对象。`);
        continue;
      }

      const title = cleanTitle(record.title) ?? cleanTitle(record.work?.title);
      const keywords = normalizeKeywords(
        record.keywords,
        errors,
        `${category.key}.ts（${title ?? '未命名记录'}）`,
      );
      const done = normalizeDone(record.done, errors, `${category.key}.ts（${title ?? '未命名记录'}）`);
      const manualWork = Boolean(record.work);
      let dataId = cleanTitle(record.dataId);
      let parsed;

      if (dataId) {
        parsed = validateDataId(
          dataId,
          category.key,
          errors,
          `${category.key}.ts（${title ?? dataId}）`,
        );
        if (!parsed) continue;
      } else if (title) {
        const mapped = findMappedDataId(resolved, category.key, title, keywords);
        if (mapped) {
          dataId = mapped;
          parsed = validateDataId(
            mapped,
            category.key,
            errors,
            `${category.key}.ts（${title} 的 resolved.json 映射）`,
          );
          if (!parsed) continue;
        }
      }

      if (!dataId && !title) {
        errors.push(
          `${category.key}.ts 里有一条记录缺少 title 或 dataId。` +
            '只填名称也可以，例如 { title: "作品名" }。',
        );
        continue;
      }

      entries.push({
        category: category.key,
        categoryLabel: category.label,
        record,
        title,
        keywords,
        done,
        dataId,
        source: parsed?.source ?? (manualWork ? 'manual' : undefined),
        rawId: parsed?.rawId,
        needsResolution: !done && !dataId && !manualWork && Boolean(title),
        manualWork,
      });
    }
  }

  return entries;
}

async function readWorks(category) {
  const file = join(WORKS_DIR, `${category}.json`);

  try {
    const text = await readFile(file, 'utf8');
    const data = JSON.parse(text);
    if (!Array.isArray(data)) throw new Error('文件内容不是数组');
    return data;
  } catch (error) {
    if (error?.code === 'ENOENT') return [];
    throw new BeanError(`读取 ${file} 失败：${error.message}`, { cause: error });
  }
}

async function writeWorks(category, works) {
  const file = join(WORKS_DIR, `${category}.json`);
  await writeFile(file, `${JSON.stringify(works, null, 2)}\n`, 'utf8');
}

function imageExists(image) {
  if (!image) return true; // 数据源本来就没有封面
  if (/^https?:\/\//.test(image)) return true; // 手动填的外链，脚本不检查
  return existsSync(join(PUBLIC_DIR, image.replace(/^\//, '')));
}

function isMissing(entry, works) {
  if (entry.done || !entry.dataId || entry.source === 'manual' || entry.manualWork) return false;

  const work = works.find((item) => item?.dataId === entry.dataId);
  if (!work) return true;
  if (!work.title) return true;
  if (!imageExists(work.image)) return true;
  return false;
}

function uniqueUnresolved(entries) {
  const groups = new Map();

  for (const entry of entries) {
    if (!entry.needsResolution || !entry.title) continue;
    const key = `${entry.category}\u0000${entry.title}`;
    if (!groups.has(key)) {
      groups.set(key, {
        category: entry.category,
        categoryLabel: entry.categoryLabel,
        title: entry.title,
        keywords: [],
      });
    }

    const group = groups.get(key);
    for (const keyword of entry.keywords ?? []) {
      if (!group.keywords.includes(keyword)) group.keywords.push(keyword);
    }
  }

  return [...groups.values()];
}

function applyResolved(entries, resolved) {
  for (const entry of entries) {
    if (entry.dataId || !entry.title) continue;

    const mapped = findMappedDataId(
      resolved,
      entry.category,
      entry.title,
      entry.keywords ?? [],
    );
    if (!mapped) continue;

    const parsed = parseBeanDataId(mapped);
    if (!parsed) continue;

    const sourceConfig = BEAN_SOURCE_MAP[parsed.source];
    if (!sourceConfig.categories.includes(entry.category)) continue;

    entry.dataId = mapped;
    entry.source = parsed.source;
    entry.rawId = parsed.rawId;
    entry.needsResolution = false;
  }
}

function uniqueMissing(entries, worksByCategory) {
  const targets = new Map();

  for (const entry of entries) {
    if (!entry.dataId) continue;
    if (isMissing(entry, worksByCategory.get(entry.category) ?? [])) {
      const key = `${entry.category}:${entry.dataId}`;
      if (!targets.has(key)) targets.set(key, entry);
    }
  }

  return [...targets.values()];
}

function findForceTarget(entries, query) {
  const byId = new Map();
  for (const entry of entries) {
    if (!entry.dataId) continue;
    const existing = byId.get(entry.dataId);
    const existingManual = existing && (existing.source === 'manual' || existing.manualWork);
    const currentManual = entry.source === 'manual' || entry.manualWork;
    if (!existing || (existingManual && !currentManual)) {
      byId.set(entry.dataId, entry);
    }
  }

  if (byId.has(query)) {
    return { target: byId.get(query), ambiguous: [] };
  }

  const suffix = [...byId.keys()].filter((id) => id.endsWith(`:${query}`));
  if (suffix.length === 1) {
    return { target: byId.get(suffix[0]), ambiguous: [] };
  }

  return { target: null, ambiguous: suffix };
}

function lineForDataId(entry) {
  return `[${entry.categoryLabel}] ${entry.dataId}`;
}

function candidateLabel(candidate, group) {
  const label = formatCandidateLabel(candidate);
  if (
    group.keywords?.length > 0 &&
    candidate.matchedQuery &&
    candidate.matchedQuery !== group.title
  ) {
    return `${label} · 关键词「${candidate.matchedQuery}」`;
  }
  return label;
}

async function promptCandidate(group, candidates) {
  const choices = candidates.map((candidate, index) => ({
    name: candidateLabel(candidate, group),
    value: index,
    description: candidate.description || undefined,
  }));
  choices.push({ name: '都不是 / 取消', value: -1 });

  return select({
    message: `为「${group.title}」选择${group.categoryLabel}`,
    choices,
    pageSize: 12,
  });
}

async function resolveCandidateDataId(candidate, category) {
  let dataId = candidate.dataId;
  if (!dataId && candidate.resolve) {
    dataId = await candidate.resolve();
  }
  if (!dataId) {
    throw new BeanError('这个候选没有返回 dataId。');
  }

  const parsed = parseBeanDataId(dataId);
  if (!parsed) {
    throw new BeanError(`解析出来的 dataId 格式不对：${dataId}`);
  }

  const sourceConfig = BEAN_SOURCE_MAP[parsed.source];
  if (!sourceConfig.categories.includes(category)) {
    throw new BeanError(
      `${dataId} 不能用在 ${category} 分类，这个来源只能用于：${sourceConfig.categories.join(' / ')}`,
    );
  }

  return dataId;
}

async function resolveUnresolved(entries, resolved) {
  const groups = uniqueUnresolved(entries);
  const shownWarnings = new Set();

  for (const group of groups) {
    console.log(`\n正在搜索「${group.title}」（${group.categoryLabel}）...`);
    if (group.keywords.length > 0) {
      console.log(`  关键词：${group.keywords.join('、')}`);
    }

    const { candidates, warnings } = await searchCandidates(group.category, [
      group.title,
      ...group.keywords,
    ]);
    for (const warning of warnings) {
      if (shownWarnings.has(warning)) continue;
      shownWarnings.add(warning);
      console.warn(`  ! ${warning}`);
    }

    if (candidates.length === 0) {
      console.log('  没有找到候选。可以补充/修改 keywords，或在记录里填 work / dataId。');
      continue;
    }

    let chosenDataId = null;
    while (!chosenDataId) {
      const answer = await promptCandidate(group, candidates);
      if (answer < 0) {
        console.log('  已跳过。');
        break;
      }

      try {
        chosenDataId = await resolveCandidateDataId(candidates[answer], group.category);
      } catch (error) {
        console.error(`  解析失败：${error?.message ?? error}`);
      }
    }

    if (!chosenDataId) continue;

    resolved[group.category] ??= {};
    resolved[group.category][group.title] = chosenDataId;
    await writeResolved(resolved);
    applyResolved(entries, resolved);
    console.log(`  已记录：${group.title} → ${chosenDataId}`);
  }
}

async function fetchEntry(entry) {
  const provider = PROVIDERS[entry.source];
  if (!provider) {
    throw new BeanError(`${entry.source} 没有对应的抓取实现。`);
  }

  const result = await provider(entry.rawId, entry.category);
  if (!result?.title) {
    throw new BeanError(`${entry.source} 返回的作品信息缺少标题。`);
  }

  const works = await readWorks(entry.category);
  const previous = works.find((work) => work?.dataId === entry.dataId);
  const imageUrls = result.imageUrls ?? (result.imageUrl ? [result.imageUrl] : []);

  let image = null;
  let imageError;
  let fatalImageError;
  for (const imageUrl of imageUrls) {
    try {
      const downloaded = await downloadImage({
        imageUrl,
        dataId: entry.dataId,
        category: entry.category,
        publicDir: PUBLIC_DIR,
      });
      image = downloaded.image;
      break;
    } catch (error) {
      imageError = error;
      // 源站没有这张图（404）时可以接受，作品仍然保存；网络错误/其他状态则失败重试
      if (error?.status !== 404) fatalImageError = error;
    }
  }

  if (imageUrls.length > 0 && !image) {
    if (fatalImageError) throw fatalImageError;
    if (!imageError) throw new BeanError('图片下载失败。');
  }

  const { imageUrls: _imageUrls, imageUrl: _imageUrl, ...meta } = result;
  const work = {
    dataId: entry.dataId,
    ...meta,
    image,
    fetchedAt: new Date().toISOString(),
  };

  if (
    previous?.image &&
    previous.image !== image &&
    previous.image.startsWith('/bean/')
  ) {
    await rm(join(PUBLIC_DIR, previous.image.replace(/^\//, '')), { force: true });
  }

  const index = works.findIndex((item) => item?.dataId === entry.dataId);
  if (index >= 0) works[index] = work;
  else works.push(work);

  await writeWorks(entry.category, works);
  return work;
}

function summaryText(entries, unresolved, missing) {
  const manualCount = entries.filter((entry) => entry.source === 'manual' || entry.manualWork).length;
  const doneCount = entries.filter((entry) => entry.done).length;
  return (
    `记录 ${entries.length} 条；待解析标题 ${unresolved.length} 个；未转储作品 ${missing.length} 个` +
    (manualCount > 0 ? `；手动记录 ${manualCount} 条（无需抓取）` : '') +
    (doneCount > 0 ? `；done 跳过 ${doneCount} 条` : '')
  );
}

function printLists(unresolved, missing) {
  if (unresolved.length > 0) {
    console.log('\n待解析标题：');
    for (const group of unresolved) {
      const keywordText =
        group.keywords?.length > 0 ? `（关键词：${group.keywords.join('、')}）` : '';
      console.log(`  - [${group.categoryLabel}] ${group.title}${keywordText}`);
    }
  }

  if (missing.length > 0) {
    console.log('\n未转储作品：');
    for (const entry of missing) {
      console.log(`  - ${lineForDataId(entry)}`);
    }
  }

  if (unresolved.length === 0 && missing.length === 0) {
    console.log('全部作品信息都已解析并转储。');
  }
}

async function loadWorksByCategory() {
  const map = new Map();
  for (const category of BEAN_CATEGORIES) {
    map.set(category.key, await readWorks(category.key));
  }
  return map;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(HELP);
    return;
  }

  console.log('Bean 作品信息抓取\n');

  const errors = [];
  const resolved = await readResolved();
  const allEntries = await loadEntries(resolved, errors);
  if (errors.length > 0) {
    console.error('记录校验失败：');
    for (const error of errors) console.error(`  - ${error}`);
    process.exitCode = 1;
    return;
  }

  let entries = args.category
    ? allEntries.filter((entry) => entry.category === args.category)
    : allEntries;

  if (entries.length === 0) {
    console.log('还没有匹配的 Bean 记录。');
    return;
  }

  if (args.force) {
    const { target, ambiguous } = findForceTarget(entries, args.force);

    if (ambiguous.length > 0) {
      console.error(
        `只传原始 ID 时匹配到多个作品，请改用完整的 dataId：\n${ambiguous
          .map((id) => `  - ${id}`)
          .join('\n')}`,
      );
      process.exitCode = 1;
      return;
    }

    if (!target) {
      console.error(`没有找到 dataId 为 ${args.force} 的记录。`);
      const examples = [...new Set(entries.map((entry) => entry.dataId).filter(Boolean))].slice(0, 5);
      if (examples.length > 0) {
        console.error(`当前可选的 dataId 示例：${examples.join('、')}`);
      }
      process.exitCode = 1;
      return;
    }

    if (target.source === 'manual' || target.manualWork) {
      console.log(`- ${lineForDataId(target)}  manual/work 记录，跳过`);
      return;
    }

    if (args.dryRun) {
      console.log('将强制刷新：');
      console.log(`  - ${lineForDataId(target)}`);
      return;
    }

    console.log('开始强制刷新：');
    process.stdout.write(`- ${lineForDataId(target)} ... `);
    try {
      const work = await fetchEntry(target);
      console.log(`✓ ${work.title}`);
    } catch (error) {
      console.log('✗');
      console.error(`  ${error?.message ?? error}`);
      process.exitCode = 1;
    }
    return;
  }

  if (args.dryRun) {
    const unresolved = uniqueUnresolved(entries);
    const worksByCategory = await loadWorksByCategory();
    const missing = uniqueMissing(entries, worksByCategory);

    console.log(summaryText(entries, unresolved, missing));
    printLists(unresolved, missing);
    return;
  }

  const unresolved = uniqueUnresolved(entries);
  if (unresolved.length > 0) {
    if (!process.stdin.isTTY) {
      console.error(
        '当前不是交互式终端，无法选择候选。请在终端里运行，或者给记录填 dataId 后再执行。',
      );
      process.exitCode = 1;
    } else {
      await resolveUnresolved(entries, resolved);
    }
  }

  const remainingUnresolved = uniqueUnresolved(entries);
  const worksByCategory = await loadWorksByCategory();
  const missing = uniqueMissing(entries, worksByCategory);

  console.log(`\n${summaryText(entries, remainingUnresolved, missing)}`);

  if (remainingUnresolved.length > 0) {
    printLists(remainingUnresolved, missing);
  }

  if (missing.length === 0) {
    if (remainingUnresolved.length === 0) {
      console.log('全部作品信息都已转储，无需抓取。');
    }
    return;
  }

  console.log('\n开始抓取：');

  let success = 0;
  let failed = 0;

  for (const entry of missing) {
    process.stdout.write(`- ${lineForDataId(entry)} ... `);
    try {
      const work = await fetchEntry(entry);
      success += 1;
      console.log(`✓ ${work.title}`);
    } catch (error) {
      failed += 1;
      console.log('✗');
      console.error(`  ${error?.message ?? error}`);
    }
  }

  console.log(`\n完成：成功 ${success} 条，失败 ${failed} 条。`);
  if (failed > 0) process.exitCode = 1;
}

main().catch((error) => {
  if (error?.name === 'ExitPromptError') {
    console.log('\n已取消。');
    process.exitCode = 130;
    return;
  }

  console.error(error?.message ?? error);
  if (!(error instanceof BeanError) && error?.stack) console.error(error.stack);
  process.exitCode = 1;
});
