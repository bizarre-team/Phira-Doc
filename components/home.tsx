import { Card, Cards } from 'fumadocs-ui/components/card';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import Link from 'next/link';

/** 拼接 className */
const cn = (...classes: (string | false | undefined)[]) => classes.filter(Boolean).join(' ');

interface HeroAction {
  theme: 'brand' | 'alt';
  text: string;
  link: string;
}

interface Feature {
  icon: string;
  title: string;
  details: string;
}

export interface HomeContent {
  name: string;
  text: string;
  actions: HeroAction[];
  image: { src: string; alt: string };
  features: Feature[];
}

/** 首页内容（与原 VitePress 首页 frontmatter 保持一致） */
export const homeContent: Record<'zh' | 'en' | 'ja' | 'ko', HomeContent> = {
  zh: {
    name: 'Phira',
    text: 'Phigros 二创社区',
    actions: [
      { theme: 'brand', text: '帮助', link: '/help' },
      { theme: 'alt', text: '多人联机服务器状态', link: 'https://phira.dmocken.top/status/' },
      { theme: 'alt', text: 'Github', link: 'https://github.com/Teamflos/Phira' },
    ],
    image: { src: '/favicon.png', alt: 'Phira' },
    features: [
      { icon: '/svg/gamepad.svg', title: '新手入门', details: '下载安装、注册登录、账号绑定，快速开始游玩 Phira' },
      { icon: '/svg/book.svg', title: '常见问题', details: '安装、在线服务、联机、资源包、鸿蒙侧载等问题自助排查' },
      { icon: '/svg/tools.svg', title: '联机搭建', details: 'Termux、Windows、Linux 多平台多人服务器部署教程' },
    ],
  },
  en: {
    name: 'Phira',
    text: 'A Phigros Fan Community',
    actions: [
      { theme: 'brand', text: 'Help', link: '/en/help' },
      { theme: 'alt', text: 'Multiplayer Server Status', link: 'https://phira.dmocken.top/status/' },
      { theme: 'alt', text: 'GitHub', link: 'https://github.com/Teamflos/Phira' },
    ],
    image: { src: '/favicon.png', alt: 'Phira' },
    features: [
      {
        icon: '/svg/gamepad.svg',
        title: 'Getting Started',
        details: 'Download, install, register and log in to start playing Phira',
      },
      {
        icon: '/svg/book.svg',
        title: 'FAQ',
        details: 'Installation, online services, multiplayer, resource packs, HarmonyOS sideloading and more',
      },
      {
        icon: '/svg/tools.svg',
        title: 'Server Setup',
        details: 'Multiplayer server deployment guides for Termux, Windows, and Linux',
      },
    ],
  },
  ja: {
    name: 'Phira',
    text: 'Phigros 二次創作コミュニティ',
    actions: [
      { theme: 'brand', text: 'ヘルプ', link: '/ja/help' },
      { theme: 'alt', text: 'マルチプレイサーバー状態', link: 'https://phira.dmocken.top/status/' },
      { theme: 'alt', text: 'GitHub', link: 'https://github.com/Teamflos/Phira' },
    ],
    image: { src: '/favicon.png', alt: 'Phira' },
    features: [
      {
        icon: '/svg/gamepad.svg',
        title: 'はじめに',
        details: 'ダウンロード・インストール・登録・ログインを済ませて Phira を始めましょう',
      },
      {
        icon: '/svg/book.svg',
        title: 'FAQ',
        details: 'インストール、オンラインサービス、マルチプレイ、リソースパック、HarmonyOS サイドロードなど',
      },
      {
        icon: '/svg/tools.svg',
        title: 'サーバー構築',
        details: 'Termux・Windows・Linux 向けのマルチプレイサーバー構築ガイド',
      },
    ],
  },
  ko: {
    name: 'Phira',
    text: 'Phigros 2차 창작 커뮤니티',
    actions: [
      { theme: 'brand', text: '도움말', link: '/ko/help' },
      { theme: 'alt', text: '멀티플레이 서버 상태', link: 'https://phira.dmocken.top/status/' },
      { theme: 'alt', text: 'GitHub', link: 'https://github.com/Teamflos/Phira' },
    ],
    image: { src: '/favicon.png', alt: 'Phira' },
    features: [
      {
        icon: '/svg/gamepad.svg',
        title: '시작하기',
        details: '다운로드·설치·회원가입·로그인을 마치고 Phira를 시작하세요',
      },
      {
        icon: '/svg/book.svg',
        title: 'FAQ',
        details: '설치, 온라인 서비스, 멀티플레이, 리소스 팩, HarmonyOS 사이드로드 등',
      },
      {
        icon: '/svg/tools.svg',
        title: '서버 구축',
        details: 'Termux·Windows·Linux용 멀티플레이 서버 구축 가이드',
      },
    ],
  },
};

function ActionButton({ action }: { action: HeroAction }) {
  const external = /^https?:\/\//.test(action.link);

  return (
    <Link
      href={action.link}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        buttonVariants({ variant: action.theme === 'brand' ? 'primary' : 'secondary' }),
        'h-10 px-5',
      )}
    >
      {action.text}
    </Link>
  );
}

/** 首页：Hero 区 + 特性卡片（Fumadocs Cards），布局沿用原站点（左文字、右 Logo，移动端 Logo 置顶） */
export function HomePage({ content }: { content: HomeContent }) {
  return (
    <main className="mx-auto w-full max-w-[1152px] px-6 pb-16 md:px-12">
      <section className="flex min-h-[50vh] flex-col items-center justify-center gap-8 py-12 md:flex-row">
        <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-start">
          <h1 className="bg-gradient-to-r from-fd-primary to-[#41d1ff] bg-clip-text text-5xl font-bold leading-tight tracking-tight text-transparent md:text-6xl">
            {content.name}
          </h1>
          <p className="mt-2 text-4xl font-bold leading-tight tracking-tight md:text-5xl">{content.text}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            {content.actions.map((action) => (
              <ActionButton key={action.link} action={action} />
            ))}
          </div>
        </div>
        <div className="order-first flex flex-1 items-center justify-center md:order-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={content.image.src}
            alt={content.image.alt}
            className="w-full max-w-[200px] rounded-xl md:max-w-[300px]"
          />
        </div>
      </section>

      <Cards className="lg:grid-cols-3">
        {content.features.map((feature) => (
          <Card
            key={feature.title}
            // eslint-disable-next-line @next/next/no-img-element
            icon={<img src={feature.icon} alt="" width={32} height={32} className="size-8" />}
            title={feature.title}
            description={feature.details}
          />
        ))}
      </Cards>
    </main>
  );
}
