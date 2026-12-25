/**
 * Bean 的数据类型。
 *
 * 手写记录放在 records/，抓取到的作品信息放在 works/；
 * 两者用 dataId 关联，脚本不会改动手写记录。
 *
 * 记录可以只写 title；运行 bean:fetch 时会搜索候选并让你确认，
 * 解析出来的 dataId 写在 resolved.json，页面对应展示。
 */

/** 六个分类，顺序和页面 tab 一致 */
export type BeanCategory = 'movie' | 'tv' | 'book' | 'game' | 'show' | 'album';

/** dataId 前缀对应的数据源 */
export type BeanSourceKey =
  | 'imdb'
  | 'googlebooks'
  | 'openlibrary'
  | 'steam'
  | 'rawg'
  | 'igdb'
  | 'netease'
  | 'musicbrainz'
  | 'web'
  | 'manual';

export interface BeanInfoItem {
  label: string;
  value: string;
}

/** 脚本抓取（或手动填写）的作品信息 */
export interface BeanWork {
  /** 与记录一致的 `来源:原始ID` */
  dataId: string;
  title: string;
  /** 原始标题，可选 */
  originalTitle?: string;
  year?: number;
  /** 出品公司 / 出版社 / 开发商与发行商 / 唱片公司等 */
  company?: string[];
  /** 公司字段的显示名，例如“出品公司”“出版社” */
  companyLabel?: string;
  /** 作品的基本信息，按顺序展示 */
  info?: BeanInfoItem[];
  /** 简介、剧情简介、书籍简介等 */
  overview?: string;
  /** 下载到 public 下的站内路径；没有封面时为 null */
  image?: string | null;
  /** 原始数据源页面 */
  sourceUrl?: string;
  /** 最近一次抓取时间（ISO） */
  fetchedAt?: string;
}

/** 分类 -> 作品名 -> `来源:原始ID`，由列表脚本写入 */
export type BeanResolvedIds = Partial<Record<BeanCategory, Record<string, string>>>;

/** 时间点，或 [开始, 结束] 形式的起止时间 */
export type BeanDate = string | [string, string];

/** 我在某个作品上的记录 */
export interface BeanRecord {
  /**
   * 作品名。可以只填这个，不填 dataId；运行脚本时会按名称搜索候选，
   * 你确认后结果写进 resolved.json。
   */
  title?: string;
  /**
   * 搜索用的别名 / 关键词。脚本会把 title 和 keywords 一起拿去各数据源搜索，
   * 但仍以 title 作为页面显示名。适用于中文名搜不到、英文名能搜到的情况。
   */
  keywords?: string[];
  /**
   * 数据源 + 原始 ID，格式为 `来源:原始ID`。
   * 例如 imdb:tt0111161、steam:1245620、netease:32311。
   * 不填时由 title 在脚本里解析；也可以直接填，优先级更高。
   */
  dataId?: string;
  /**
   * 看 / 玩 / 读 / 听 / 观演的时间。
   * 字符串是时间点，例如 '2024-01-01'；
   * 数组是起止时间 [开始, 结束]，例如 ['2024-01-01', '2024-03-01']。
   * 推荐 YYYY-MM-DD 或 YYYY-MM。
   */
  date?: BeanDate;
  /** 备注，例如“在家”“电影院”“和朋友一起” */
  note?: string;
  /** 我的打分：0–10，支持 0.5 */
  rating?: number;
  /** 我的评论，保留换行 */
  review?: string;
  /**
   * 手动标记已完成。为 true 时，普通 bean:fetch 不会再解析标题或抓取作品信息。
   * 适合已经手填了 work、或者不想再自动补全的记录。
   */
  done?: boolean;
  /**
   * 手动填写作品信息。主要用于 manual: 记录，页面会优先使用它，
   * 不再依赖 works/ 里的抓取结果。
   */
  work?: Omit<BeanWork, 'dataId'>;
}
