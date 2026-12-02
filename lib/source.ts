import { loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';
import { i18n } from './i18n';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // sidebarTitle：侧边栏中显示的名称（可与页面标题不同，沿用原 VitePress 侧边栏文案）
    schema: pageSchema.extend({
      sidebarTitle: z.string().optional(),
    }),
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader({
  baseUrl: '/',
  i18n,
  source: docs.toFumadocsSource(),
  plugins: ({ typedPlugin }) => [
    typedPlugin({
      transformPageTree: {
        file(node, file) {
          if (!file) return node;
          const data = this.storage.read(file);
          if (data?.format === 'page' && data.data.sidebarTitle) {
            node.name = data.data.sidebarTitle;
          }
          return node;
        },
      },
    }),
  ],
});
