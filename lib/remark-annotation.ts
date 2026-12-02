/**
 * remark 插件：名词注释浮层
 *
 * 兼容原 VitePress 站点（vitepress-plugin-annotation）的写法：
 *
 * ```md
 * Phira 是基于 Phigros[+phigros] 玩法制作的社区游戏。
 *
 * [+phigros]: 与 Phira 同类型的下落式音游……
 * [+phigros]: 同一个标签可以写多条定义，浮层中依次显示。
 * ```
 *
 * - `[+标签]` 引用会被替换为 `<Annotation entries="[...]" />` 组件；
 * - `[+标签]: 定义` 行会被收集并从正文中移除。
 */

// 为避免额外依赖，这里只使用最小化的 mdast 结构类型
interface Node {
  type: string;
  value?: string;
  label?: string;
  url?: string;
  children?: Node[];
  [key: string]: unknown;
}

const DEF_LINE = /^\[\+([\w-]+)\]:\s*(.+)$/;
const REF = /\[\+([\w-]+)\]/g;

function toText(node: Node): string {
  if (typeof node.value === 'string') return node.value;
  return (node.children ?? []).map(toText).join('');
}

function createAnnotation(key: string, entries: string[]): Node {
  return {
    type: 'mdxJsxTextElement',
    name: 'Annotation',
    attributes: [
      { type: 'mdxJsxAttribute', name: 'label', value: key },
      { type: 'mdxJsxAttribute', name: 'entries', value: JSON.stringify(entries) },
    ],
    children: [],
  };
}

export function remarkAnnotation() {
  return (tree: Node, file: { path?: string; message?: (msg: string) => void }) => {
    const defs = new Map<string, string[]>();
    const add = (key: string, text: string) => {
      const list = defs.get(key) ?? [];
      list.push(text.trim());
      defs.set(key, list);
    };

    // 1. 收集定义并从正文中移除
    const collect = (parent: Node) => {
      if (!parent.children) return;
      parent.children = parent.children.filter((child) => {
        // 不含空格的定义会被解析成标准的「链接引用定义」节点
        if (child.type === 'definition' && child.label?.startsWith('+')) {
          add(child.label.slice(1), decodeURI(child.url ?? ''));
          return false;
        }

        if (child.type === 'paragraph') {
          const lines = toText(child)
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean);

          if (lines.length > 0 && lines.every((line) => DEF_LINE.test(line))) {
            for (const line of lines) {
              const [, key, text] = DEF_LINE.exec(line)!;
              add(key, text);
            }
            return false;
          }
        }

        collect(child);
        return true;
      });
    };
    collect(tree);

    if (defs.size === 0) return;

    // 2. 将 [+标签] 引用替换为注释组件
    const replace = (parent: Node) => {
      if (!parent.children) return;
      const next: Node[] = [];

      for (const child of parent.children) {
        if (child.type === 'linkReference' && typeof child.label === 'string' && child.label.startsWith('+')) {
          const key = child.label.slice(1);
          const entries = defs.get(key);
          if (entries) {
            next.push(createAnnotation(key, entries));
            continue;
          }
        }

        if (child.type === 'text' && child.value?.includes('[+')) {
          let last = 0;
          for (const match of child.value.matchAll(REF)) {
            const entries = defs.get(match[1]);
            if (!entries) {
              file.message?.(`未找到注释定义：[+${match[1]}]`);
              continue;
            }
            if (match.index > last) next.push({ type: 'text', value: child.value.slice(last, match.index) });
            next.push(createAnnotation(match[1], entries));
            last = match.index + match[0].length;
          }
          if (last < child.value.length) next.push({ type: 'text', value: child.value.slice(last) });
          continue;
        }

        replace(child);
        next.push(child);
      }

      parent.children = next;
    };
    replace(tree);
  };
}
