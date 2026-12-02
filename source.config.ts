import { defineConfig } from 'fumadocs-mdx/config';
import lastModified from 'fumadocs-mdx/plugins/last-modified';
import { remarkAnnotation } from './lib/remark-annotation';

export default defineConfig({
  // 通过 Git 历史生成每篇文档的「最后更新时间」
  plugins: [lastModified()],
  mdxOptions: {
    // 注释插件需要在其他插件（如目录、搜索索引提取）之前运行
    remarkPlugins: (v) => [remarkAnnotation, ...v],
  },
});
