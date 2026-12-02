import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';
import type { StructuredData } from 'fumadocs-core/mdx-plugins';

export const revalidate = false;

/** 去掉名词注释引用标记 `[+标签]`，避免出现在搜索结果中 */
const stripAnnotations = (text: string) => text.replace(/\[\+[\w-]+\]/g, '');

// 静态导出：构建时生成搜索索引，浏览器端检索（默认分词支持中文）
export const { staticGET: GET } = createFromSource(source, {
  async buildIndex(page) {
    const data = page.data as unknown as { structuredData: StructuredData | (() => Promise<StructuredData>) };
    const structuredData =
      typeof data.structuredData === 'function' ? await data.structuredData() : data.structuredData;

    return {
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      id: page.url,
      structuredData: {
        ...structuredData,
        headings: structuredData.headings.map((item) => ({ ...item, content: stripAnnotations(item.content) })),
        contents: structuredData.contents.map((item) => ({ ...item, content: stripAnnotations(item.content) })),
      },
    };
  },
});
