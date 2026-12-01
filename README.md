# Faelan's Portfolio

> 04 | 大数据专业 ｜ base 深圳 & 清远 ｜ AI × Crypto × 跨境电商

这是 **Faelan** 的个人作品集与研究笔记网站，基于 Next.js 构建，用于集中展示个人背景、实习与工作经历、黑客松及商业竞赛项目，以及行业与增长研究文章。

---

## 页面预览与结构说明

### 1. 首页概览（`/`）

首屏聚焦个人定位与核心入口，通过四个导航模块直达各板块内容。

![首页概览](public/images/readme/home.png)

### 2. 关于我与工作经历（`/about`）

展示个人基本情况、自媒体创作经历（小红书主页与笔记墙），以及 2025–2026 年的工作与实习履历：

- **MEXC**（Top5 交易所 · 增长运营）：区域交易活动策划、推广执行与活动效果复盘
- **BingX**（Top10 交易所 · 增长运营）：面向东南亚市场推进社群用户转化与合作渠道再激活
- **Yala**（币安投资 · 市场运营）：比特币金融产品用户教育、社区运营与增长活动
- **网易**（互联网大厂 · 内容运营）：青媒计划双端账号增长、AI 内容生产体系搭建与 5,000+ 人私域社群运营
- **SparkLab**（AI 产品孵化器 · 开发者关系）：对接 30+ 独立开发者，负责开发者网络搭建、内部研究合集撰写与线下 Hacker House 组织

![关于我与工作经历](public/images/readme/about.png)

### 3. 黑客松及比赛经历（`/hackathons`）

以项目详情页形式呈现 0→1 产品方案、商业与增长模型、定量建模及演示视频：

- **ScrollX**：Web3 Growth & User Onboarding（基于 KOL 渠道与链上激励的用户转化模型）
- **AI Companion**：Consumer Insights & Quantitative Modeling（社媒文本挖掘、三阶段 PPS 调查、熵权评价 × SEM-ANN 与 K-means 客群分群）
- **Swaplus**：Multi-Currency Flash Exchange & AI Treasury（链上链下数据融合驱动的单笔闪兑与智能理财闭环）

![黑客松及比赛经历](public/images/readme/hackathons.png)

### 4. 研究笔记与博客（`/blog`）

支持站内 MDX 全文阅读与左侧目录跳转，收录以下研究与复盘：

- 增长训练营 101：寻找 PMF，把握增长节奏
- 用户生命周期调研报告
- 深度解析 Yala 与 BitSmiley | 解锁万亿 BTC 市值的 DeFi 革命将如何改写加密史？
- 比特币生态盘点：从数字黄金到去中心化基础设施的三阶跃迁

![研究笔记与博客](public/images/readme/blog.png)

---

## 技术栈与目录结构

- **框架**：Next.js 16 (App Router) + React + TypeScript
- **样式与组件**：SCSS Modules + Once UI
- **内容管理**：MDX（`src/app/blog/posts/`）+ 结构化配置（`src/resources/content.tsx`、`src/resources/hackathons.ts`）

```text
src/
├── app/
│   ├── page.tsx                 # 首页
│   ├── about/                   # 关于我与工作经历
│   ├── hackathons/              # 黑客松与比赛经历
│   ├── blog/                    # 博客列表、MDX 文章与详情页
│   ├── work/                    # 专项项目展示（如 SZTU 区块链协会等）
│   └── gallery/                 # 影像画廊
├── components/                  # 页面布局与各模块 UI 组件
└── resources/                   # 个人资料、经历与竞赛数据源
```

---

## 本地运行

```bash
# 安装依赖
npm install

# 开发模式（热更新）
npm run dev

# 生产构建并启动
npm run build
npm run start
```

---

## 联系方式

- **X (Twitter)**：[@0xFaelan](https://x.com/0xFaelan)
- **小红书**：[Faelan 的小红书主页](https://www.xiaohongshu.com/user/profile/61ef9922000000001000882c)
- **Email**：`cyx1942677152@gmail.com`
- **WeChat**：`endless_road139`
