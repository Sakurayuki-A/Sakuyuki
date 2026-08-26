// 内容集合定义：文章的 frontmatter 结构
// 字段可以按你的需求增删
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    // 自由扩展区：标签、分类、封面图等按需添加
  }),
});

export const collections = { posts };
