import { getFooterData } from '@/lib/footer-data';
import type { Locale } from '@/lib/i18n';
import { Copyright } from 'lucide-react';
import { IcpBeian } from '@/components/icp-beian';

function SvgIcon({ svg, className }: { svg: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 [&>svg]:size-full ${className ?? ''}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/** 站点页脚：友情链接分组 + 版权信息 */
export function SiteFooter({ lang = 'zh' }: { lang?: Locale }) {
  const footerData = getFooterData(lang);
  return (
    <footer className="mt-auto border-t bg-fd-card/40 px-6 py-8 text-sm text-fd-muted-foreground">
      <div className="mx-auto flex max-w-(--fd-layout-width) flex-wrap justify-center gap-x-20 gap-y-6">
        {footerData.groups.map((group) => (
          <div key={group.title} className="flex flex-col items-center gap-2.5">
            <p className="flex items-center gap-1.5 font-medium text-fd-foreground">
              {'icon' in group && group.icon ? <SvgIcon svg={group.icon} className="size-4" /> : null}
              {group.title}
            </p>
            {group.links.map((link) => (
              <a
                key={link.link}
                href={link.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-fd-primary"
              >
                {link.icon ? <SvgIcon svg={link.icon} className="size-3.5" /> : null}
                {link.name}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-col items-center gap-1.5">
        <div className="flex items-center gap-1">
          <Copyright className="size-3.5" />
          <a
            href={footerData.author.link}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-fd-primary"
          >
            {footerData.author.name}
          </a>
        </div>
        <IcpBeian />
      </div>
    </footer>
  );
}
