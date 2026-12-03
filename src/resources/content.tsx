import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Faelan",
  lastName: "",
  name: "Faelan",
  role: "04 | 大数据专业｜base 深圳&清远｜AI x Crypto x 跨境电商 | intj 庚金",
  avatar: "/images/about-me-picture.jpg",
  email: "cyx1942677152@gmail.com",
  location: "Asia/Shanghai",
  languages: ["中文", "English"],
  locale: "zh-CN",
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}&apos;s Newsletter</>,
  description: <>关于 AI、增长数据分析、跨境电商与自媒体创作的持续记录</>,
};

const social: Social = [
  {
    name: "微信",
    icon: "wechat",
    link: "",
    copyText: "endless_road139",
    handle: "endless_road139",
    essential: true,
  },
  {
    name: "谷歌邮箱",
    icon: "gmail",
    link: "",
    copyText: "cyx1942677152@gmail.com",
    handle: "cyx1942677152@gmail.com",
    essential: true,
  },
  {
    name: "小红书",
    icon: "xiaohongshu",
    link: "https://www.xiaohongshu.com/user/profile/61ef9922000000001000882c",
    handle: "小红书",
    essential: true,
  },
  {
    name: "推特",
    icon: "twitter",
    link: "https://x.com/0xFaelan",
    handle: "@0xFaelan",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    // TODO: 替换为你自己的 GitHub 主页链接
    link: "https://github.com/",
    handle: "GitHub",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/about-me-picture.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `04 | 大数据专业｜base 深圳&清远｜AI x Crypto x 跨境电商 | intj 庚金`,
  headline: <>AI × Crypto × 跨境电商</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">{person.name}</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: <>AI+MKT自媒体创作中，价格行为学学习者，对增长数据分析与 AI 很感兴趣。</>,
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `04 | 大数据专业｜base 深圳&清远｜AI x Crypto x 跨境电商 | intj 庚金`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        04 | 大数据专业｜base 深圳&amp;清远｜AI x Crypto x 跨境电商 | intj 庚金
        <br />
        <br />
        hobbies：户外 🥾 / 健身🏋️ / 吃美食🍴 / 旅游🌍 / 各种球类运动
        <br />
        <br />
        AI+MKT自媒体创作中，价格行为学 学习者
        <br />
        <br />
        对增长数据分析，AI 很感兴趣
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    year: "2026",
    groups: [
      {
        year: "2026",
        experiences: [
          {
            company: "MEXC",
            badge: "Top5 交易所",
            badgeColor: "#0052FF",
            logo: "/images/about/logos/mexc.png",
            role: "增长运营",
            summary: (
              <>
                参与<strong>区域交易活动策划</strong>、<strong>推广执行</strong>与<strong>活动效果复盘</strong>。
              </>
            ),
            href: "/about/experience/mexc",
          },
          {
            company: "BingX",
            badge: "Top10 交易所",
            badgeColor: "#2563EB",
            logo: "/images/about/logos/bingx.png",
            role: "增长运营",
            summary: (
              <>
                面向<strong>东南亚市场</strong>，推进<strong>社群用户转化</strong>与<strong>合作渠道重新激活</strong>。
              </>
            ),
            href: "/about/experience/bingx",
          },
          {
            company: "Yala",
            badge: "币安投资",
            badgeColor: "#F0B90B",
            logo: "/images/about/logos/yala.png",
            logoRounded: true,
            role: "市场运营",
            summary: (
              <>
                参与<strong>比特币金融产品</strong>的<strong>用户教育</strong>、<strong>社区运营</strong>与<strong>增长活动</strong>。
              </>
            ),
            href: "/about/experience/yala",
          },
        ],
      },
      {
        year: "2025",
        experiences: [
          {
            company: "网易",
            badge: "互联网大厂",
            badgeColor: "#E60012",
            logo: "/images/about/logos/netease.png",
            role: "内容运营",
            summary: (
              <>
                负责“青媒计划”<strong>双端账号增长</strong>、<strong>AI 内容生产体系搭建</strong>与 <strong>5,000+ 人私域社群运营</strong>。
              </>
            ),
            href: "/about/experience/netease",
          },
          {
            company: "SparkLab",
            badge: "AI 产品孵化器",
            badgeColor: "#111111",
            logo: "/images/about/logos/sparklab.png",
            role: "开发者关系",
            summary: (
              <>
                对接 <strong>30+ 独立开发者</strong>，负责<strong>开发者网络搭建</strong>、<strong>内部研究合集撰写</strong>与<strong>线下 Hacker House 组织</strong>。
              </>
            ),
            href: "/about/experience/sparklab",
          },
        ],
      },
    ],
    experiences: [
      {
        company: "MEXC",
        badge: "Top5 交易所",
        badgeColor: "#0052FF",
        logo: "/images/about/logos/mexc.png",
        role: "增长运营",
        summary: "参与区域交易活动策划、推广执行与活动效果复盘。",
        href: "/about/experience/mexc",
      },
      {
        company: "BingX",
        badge: "Top10 交易所",
        badgeColor: "#2563EB",
        logo: "/images/about/logos/bingx.png",
        role: "增长运营",
        summary: "面向东南亚市场，推进社群用户转化与合作渠道重新激活。",
        href: "/about/experience/bingx",
      },
      {
        company: "Yala",
        badge: "币安投资",
        badgeColor: "#F0B90B",
        logo: "/images/about/logos/yala.png",
        logoRounded: true,
        role: "市场运营",
        summary: "参与比特币金融产品的用户教育、社区运营与增长活动。",
        href: "/about/experience/yala",
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      {
        name: "大数据专业",
        description: <>聚焦数据分析、增长指标拆解与 AI 应用实践。</>,
      },
      {
        name: "AI + MKT & 价格行为学",
        description: <>持续输出自媒体内容，探索增长数据分析、跨境电商与交易认知体系。</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Figma",
        description: <>Able to prototype in Figma with Once UI with unnatural speed.</>,
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Next.js",
        description: <>Building next gen apps with Next.js + Once UI + Supabase.</>,
        tags: [
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog & Notes",
  title: "Blog & Notes",
  description:
    "围绕产品市场契合（PMF）、交易平台用户生命周期分层、交易所合约产品评测、跨境支付卡增长运营与底层金融基础设施的实战笔记与深度研报。",
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Selected AI, data & digital projects by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
