'use client';

import { useEffect, useState } from 'react';

/** 根域名 → 备案号映射（匹配根域名及其任意子域名） */
const ICP_RECORDS: { domain: string; number: string }[] = [
  { domain: 'dmocken.top', number: '陕ICP备2023014013号-2' },
  { domain: 'phira.link', number: '陕ICP备2023014013号-3' },
];

/** 根据 hostname 匹配对应备案号（含任意子域名），无匹配返回 null */
function resolveIcp(hostname: string): string | null {
  const host = hostname.toLowerCase();
  for (const { domain, number } of ICP_RECORDS) {
    if (host === domain || host.endsWith(`.${domain}`)) return number;
  }
  return null;
}

/** 是否为与中国相关的访问：站点选用简体中文 / 浏览器语言为简体中文 / 中国时区（三者任一） */
function isChinaRelated(): boolean {
  // 站点当前语言：默认语言 zh 无路径前缀，其余语言为 /en、/ja、/ko 前缀
  if (!/^\/(en|ja|ko)(\/|$)/.test(window.location.pathname)) return true;

  // 浏览器语言为简体中文（zh、zh-CN、zh-Hans、zh-SG 等，排除 zh-TW/zh-HK 等繁体）
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  if (langs.some((l) => /^zh$/i.test(l) || /^zh[-_](cn|hans|sg)\b/i.test(l))) return true;

  // 中国时区
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (/^(Asia\/(Shanghai|Beijing|Chongqing|Harbin|Urumqi)|PRC)$/i.test(tz)) return true;
  } catch {
    // 个别环境不支持 Intl 时区解析时忽略
  }

  return false;
}

/**
 * 工信部备案号显示。
 * 仅在「与中国相关的访问」且当前域名匹配到备案号时显示；因静态导出无服务端请求，
 * 判断全部在浏览器端进行，服务端与首次渲染均为空以避免 hydration 不一致。
 */
export function IcpBeian() {
  const [icp, setIcp] = useState<string | null>(null);

  useEffect(() => {
    if (isChinaRelated()) setIcp(resolveIcp(window.location.hostname));
  }, []);

  if (!icp) return null;

  return (
    <a
      href="https://beian.miit.gov.cn/"
      target="_blank"
      rel="noopener noreferrer"
      // 弹窗里显示平台名称，而不是备案号本身
      data-guard-label="工业和信息化部政务服务平台"
      className="transition-colors hover:text-fd-primary"
    >
      {icp}
    </a>
  );
}
