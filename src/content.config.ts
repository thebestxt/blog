import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date(),
    /** 最后更新时间；列表按它排序，缺省时用 date */
    updateDate: z.coerce.date().optional(),
    category: z.string().default('随笔'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** 指向站内其他位置的链接：填了就不生成文章详情页，列表直接跳过去 */
    link: z.string().optional(),
  }),
});

const sections = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sections' }),
  schema: z.object({
    title: z.string(),
    /** 所属分区：flexbox-froggy / css-animations */
    section: z.string(),
  }),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    /** 文档在 /documents/ 下的路径 */
    slug: z.string(),
  }),
});

const game = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/game' }),
  schema: z.object({
    title: z.string(),
    /** 所属攻略：cuphead / wukong / contra */
    section: z.string(),
  }),
});

const hades = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/hades' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { posts, docs, sections, game, hades };
