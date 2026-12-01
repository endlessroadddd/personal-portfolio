export interface GrowthInsight {
  dimension: string;
  content: string;
}

export interface GrowthModelStage {
  step: string;
  domain: "web2" | "bridge" | "web3";
  layer: string;
  title: string;
  mechanism: string;
  frictionSolved: string;
}

export interface DomainAxisItem {
  text: string;
  accent?: boolean;
}

export interface ExecutiveConclusionItem {
  index: string;
  title: string;
  body: string;
}

export interface ScoreMetricItem {
  dimension: string;
  score: string;
  weight: string;
  detail: string;
}

export interface TableColumnRow {
  code: string;
  primary: string;
  primarySub?: string;
  cells: {
    text: string;
    strong?: boolean;
  }[];
}

export interface OutcomeHighlight {
  label: string;
  value: string;
  caption: string;
}

export interface OutcomeGalleryItem {
  src: string;
  alt: string;
  label?: string;
  positionClass?: "badge" | "pitch" | "venue";
}

export interface VideoPreviewSpec {
  embedUrl: string;
  externalUrl: string;
  posterSrc: string;
  posterAlt: string;
  durationLabel?: string;
  captionLabel?: string;
}

export interface HackathonCaseStudy {
  slug: string;
  name: string;
  cardSubtitle: string;
  tags: string[];
  cardSummary: string;
  event: string;
  role: string;
  awardTitle: string;
  awardSub: string;
  showcaseUrl?: string;
  showcaseLabel?: string;
  heroActionLabel?: string;
  secondaryExternalUrl?: {
    href: string;
    label: string;
  };
  secondaryAnchor?: {
    href: string;
    label: string;
  };
  videoPreview?: VideoPreviewSpec;
  cardVisual: {
    src: string;
    alt: string;
    fit?: "cover" | "contain";
  };
  heroTitle: string;
  heroEyebrow: string;
  extraMeta?: {
    label: string;
    value: string;
  };
  executiveBrief?: {
    summary: string;
    conclusions: ExecutiveConclusionItem[];
  };
  heroVisual:
    | {
        kind: "image";
        src: string;
        alt: string;
      }
    | {
        kind: "enlargeableImage";
        src: string;
        alt: string;
        label?: string;
      }
    | {
        kind: "video";
        spec: VideoPreviewSpec;
      };
  overview?: string[];
  insights?: GrowthInsight[];
  contributionSectionIndex?: string;
  contribution: string[];
  growthModel: {
    title: string;
    subtitle: string;
    badgeLabel: string;
    stages: GrowthModelStage[];
    domainAxis: DomainAxisItem[];
  };
  solutionSection: {
    indexLabel: string;
    title: string;
    paragraphs: string[];
    scoreMetrics?: ScoreMetricItem[];
    visual: {
      src: string;
      alt: string;
      label?: string;
      fit?: "cover" | "contain";
      enlargeable?: boolean;
    };
  };
  measurementSection: {
    indexLabel: string;
    title: string;
    note: string;
    headers: string[];
    rows: TableColumnRow[];
    footnote?: string;
  };
  outcomeSectionIndex?: string;
  outcome: {
    summary: string;
    highlights: OutcomeHighlight[];
    galleryMode: "photoTriptych" | "evidencePair" | "singleDocument";
    gallery: OutcomeGalleryItem[];
  };
}

export const hackathonsSection = {
  path: "/hackathons",
  label: "黑客松及比赛经历",
  navLabel: "AWARDS",
  shortLabel: "比赛",
  title: "黑客松及比赛经历",
  description:
    "聚焦 0→1 产品定义、商业数据分析与工程落地，完整呈现国际黑客松及国家级赛事中从痛点拆解、量化建模到代码交付的实战案例。",
};

export const HACKATHON_CASES: HackathonCaseStudy[] = [
  {
    slug: "scrollx",
    name: "ScrollX",
    cardSubtitle: "Web3 Growth & User Onboarding",
    tags: ["增长策略", "产品设计", "KOL Marketing", "Web3"],
    cardSummary:
      "通过 KOL 的社交影响力与链上激励机制，将 Web2 用户的社交互动转化为 Web3 用户增长，降低新用户入链门槛。",
    event: "ETHGlobal Bangkok 2024",
    role: "增长策略设计",
    awardTitle: "Best Use of Chainlink CCIP",
    awardSub: "Chainlink 专项奖",
    showcaseUrl: "https://ethglobal.com/showcase/scrollx-y8cx6",
    showcaseLabel: "官方获奖记录 ↗",
    heroActionLabel: "ETHGlobal Showcase ↗",
    cardVisual: {
      src: "/images/hackathons/scrollx-demo-airdrop.jpg",
      alt: "ScrollX product interface",
      fit: "cover",
    },
    heroTitle: "ScrollX — 从社交流量到链上用户增长",
    heroEyebrow: "Web3 Growth Strategy · Product Design · ETHGlobal Bangkok 2024",
    heroVisual: {
      kind: "image",
      src: "/images/hackathons/scrollx-demo-airdrop.jpg",
      alt: "ScrollX Airdrop interface",
    },
    overview: [
      "Web3 行业长期面临用户获取成本高、入门门槛高以及用户转化路径复杂等增长难题。传统的用户教育和逐一引导方式，难以实现规模化获客。",
      "ScrollX 旨在利用 Web2 社交媒体 KOL 的影响力，将用户熟悉的社交互动行为转化为链上激励，构建低门槛、可规模化的 Web3 用户转化路径。",
    ],
    insights: [
      {
        dimension: "流量侧",
        content: "Web2 社交媒体拥有庞大的用户基础，KOL 具备天然的流量聚合能力与粉丝信任基础。",
      },
      {
        dimension: "转化侧",
        content: "钱包创建、链上交互及复杂的操作流程构成新用户进入 Web3 的主要阻力。",
      },
      {
        dimension: "激励侧",
        content: "将加密资产奖励与用户已有的社交行为结合，有望提升用户参与和转化意愿。",
      },
    ],
    contribution: [
      "负责项目增长策略设计，围绕 Web2 用户向 Web3 迁移的核心痛点，构建「KOL 影响力触达 → 社交行为转化 → 链上身份凭证 → 多链奖励激励」的用户增长模型。",
      "通过将渠道获客、用户行为与链上激励相结合，把市场洞察转化为可落地的产品解决方案，探索低门槛、规模化的 Web3 用户获取模式。",
    ],
    growthModel: {
      title: "Web2-to-Web3 Growth Model",
      subtitle: "基于 KOL 渠道与链上激励的用户转化模型",
      badgeLabel: "4-stage conversion funnel",
      stages: [
        {
          step: "01",
          domain: "web2",
          layer: "Web2 流量入口",
          title: "KOL 影响力触达",
          mechanism: "社媒互动任务分发与粉丝信任背书",
          frictionSolved: "降低冷启动获客成本",
        },
        {
          step: "02",
          domain: "web2",
          layer: "行为承接",
          title: "社交行为转化",
          mechanism: "复用点赞、转发、回复等既有社交动作",
          frictionSolved: "消除前期 Web3 认知门槛",
        },
        {
          step: "03",
          domain: "bridge",
          layer: "转化桥接",
          title: "链上身份凭证",
          mechanism: "核验社媒身份并引导轻量钱包创建",
          frictionSolved: "平滑跨越建钱包与入链阻力",
        },
        {
          step: "04",
          domain: "web3",
          layer: "Web3 激励留存",
          title: "多链奖励激励",
          mechanism: "Chainlink CCIP 跨链结算与资产分发",
          frictionSolved: "驱动首次链上交互与有效激活",
        },
      ],
      domainAxis: [
        { text: "Web2 公域社交流量与互动承接（01 – 02）" },
        { text: "转化桥接（03）", accent: true },
        { text: "Web3 多链激励激活（04）", accent: true },
      ],
    },
    solutionSection: {
      indexLabel: "04 · Solution",
      title: "产品解决方案",
      paragraphs: [
        "以社交媒体为流量入口，KOL 通过发布互动任务触达粉丝，平台识别用户身份及任务完成情况，引导用户创建钱包并领取加密资产奖励。",
        "结合智能合约与 Chainlink CCIP 跨链能力，实现社交互动与多链奖励机制的连接。",
      ],
      visual: {
        src: "/images/hackathons/scrollx-demo-id.jpg",
        alt: "ScrollX ID on-chain identity interface",
        fit: "cover",
      },
    },
    measurementSection: {
      indexLabel: "05 · Growth measurement",
      title: "增长效果评估",
      note: "后续增长指标设计",
      headers: ["增长阶段", "核心指标", "衡量目的"],
      rows: [
        {
          code: "01",
          primary: "Acquisition 获客",
          cells: [{ text: "KOL 曝光量、CTR", strong: true }, { text: "渠道获客效率" }],
        },
        {
          code: "02",
          primary: "Engagement 参与",
          cells: [{ text: "任务参与率、完成率", strong: true }, { text: "激励机制有效性" }],
        },
        {
          code: "03",
          primary: "Conversion 转化",
          cells: [{ text: "钱包创建率", strong: true }, { text: "用户入链门槛" }],
        },
        {
          code: "04",
          primary: "Activation 激活",
          cells: [{ text: "首次链上交互率", strong: true }, { text: "有效新增用户规模" }],
        },
        {
          code: "05",
          primary: "Retention 留存",
          cells: [{ text: "D7、D30 留存率", strong: true }, { text: "用户长期价值" }],
        },
        {
          code: "06",
          primary: "Efficiency 效率",
          cells: [{ text: "CAC、单用户激励成本", strong: true }, { text: "增长成本与可持续性" }],
        },
      ],
    },
    outcome: {
      summary:
        "完成 Web3 用户增长平台原型，并获得 ETHGlobal Bangkok 2024 黑客松 Chainlink — Best Use of Chainlink CCIP 专项奖，展示了社交获客与跨链激励相结合的产品可行性。",
      highlights: [
        {
          label: "Chainlink 专项奖",
          value: "Best Use of Chainlink CCIP",
          caption: "ETHGlobal Bangkok 2024",
        },
        {
          label: "Team Prize",
          value: "$4,000",
          caption: "团队获奖奖金",
        },
        {
          label: "Project Status",
          value: "MVP",
          caption: "产品原型",
        },
      ],
      galleryMode: "photoTriptych",
      gallery: [
        {
          src: "/images/hackathons/ethglobal-badge.jpg",
          alt: "ETHGlobal Bangkok hacker badge",
          positionClass: "badge",
        },
        {
          src: "/images/hackathons/ethglobal-pitch.jpg",
          alt: "ETHGlobal Bangkok project judging pitch",
          positionClass: "pitch",
        },
        {
          src: "/images/hackathons/ethglobal-venue.jpg",
          alt: "ETHGlobal Bangkok hackathon venue",
          positionClass: "venue",
        },
      ],
    },
  },
  {
    slug: "ai-companion",
    name: "AI Companion",
    cardSubtitle: "Consumer Insights & Quantitative Modeling",
    tags: ["市场调研", "用户研究", "统计建模", "增长洞察"],
    cardSummary:
      "针对 AI 陪伴硬件“情感诉求高但付费转化低”痛点，基于近万条社媒评论挖掘与全国 2,278 份分层抽样问卷，量化购买驱动机制并输出四类客群商业策略。",
    event: "第十五届正大杯全国总决赛",
    role: "调研设计与数据分析",
    awardTitle: "国家级三等奖",
    awardSub: "本科组总决赛荣誉",
    secondaryAnchor: {
      href: "#outcome",
      label: "查看获奖证书 ↓",
    },
    cardVisual: {
      src: "/images/ai-companion/01_cover.png",
      alt: "情绪经济下 AI 陪伴硬件消费偏好及消费意愿影响因素调查研究报告封面",
      fit: "contain",
    },
    heroTitle: "AI Companion — 情绪经济下 AI 陪伴硬件消费洞察与意愿建模",
    heroEyebrow: "Market Research · Quantitative Analysis · 正大杯全国总决赛 2025",
    extraMeta: {
      label: "研究工具",
      value: "Python · SPSS · SmartPLS 4 · Credamo",
    },
    executiveBrief: {
      summary:
        "多模态技术推动 AI 陪伴从纯软件对话走向实体硬件，但行业早期面临溢价高与变现路径模糊难题。本研究融合小红书/微博近万条评论文本挖掘与全国七大区域 2,278 份三阶段 PPS 抽样有效问卷（有效率 89.3%，Cronbach's α = 0.941），拆解消费意愿影响机制并完成潜在客群分层定价。",
      conclusions: [
        {
          index: "01 · 供需断层",
          title: "高情感诉求 vs. 低硬件体验率",
          body: "样本中 98.5% 存在社交陪伴缺口、约八成认可 AI 陪伴，但硬件实际使用率仅 5.88%；定价过高（47.85%）与智能度存疑（38.97%）是首要转化阻碍。",
        },
        {
          index: "02 · 意愿机制",
          title: "性能筑底，情感拉动，风险抑制",
          body: "核心性能综合评分最高（85.27），情感交互区分权重最大（熵权 0.306）；购买意愿由主观情感（β = +0.322）与信任（+0.150）正向驱动，受感知风险（-0.235）显著抑制。",
        },
        {
          index: "03 · 商业落地",
          title: "双高潜客群与「硬件 + 订阅」",
          body: "大众主流心理价位在 300–1,000 元，77.94% 接受硬件加订阅；陪伴需求型（21.39%）与家庭驱动型（~25.30%）意愿超 4.0/5，可承接 1,000–3,000 元主力客单。",
        },
      ],
    },
    heroVisual: {
      kind: "enlargeableImage",
      src: "/images/ai-companion/02_research_framework.png",
      alt: "情绪经济下 AI 陪伴硬件调查研究思路、研究内容与研究方法架构图",
      label: "研究技术路线总览 · 研究思路、核心内容与统计建模方法",
    },
    contributionSectionIndex: "01 · My contribution",
    contribution: [
      "项目为五人团队协作成果，本人主要负责调研设计与数据分析：完成小红书/微博近万条评论抓取分词、62 题量表设计与全国多阶段抽样清洗质控，并参与熵权-模糊评价、二阶 PLS-SEM / ANN 混合建模及 K-means 聚类，提炼产品优先级与定价策略。",
    ],
    growthModel: {
      title: "Mixed-Methods Research & Modeling Pipeline",
      subtitle: "从非结构化舆情洞察到大样本计量建模与人群分群的四阶研究链路",
      badgeLabel: "4-stage research pipeline",
      stages: [
        {
          step: "01",
          domain: "web2",
          layer: "舆情探索",
          title: "社媒文本挖掘",
          mechanism: "Python 采集近万条评论，提取高频语义网与正负向痛点（正中立 86.88%）",
          frictionSolved: "锚定真实痛点与量表维度",
        },
        {
          step: "02",
          domain: "web2",
          layer: "全国抽样",
          title: "三阶段 PPS 调查",
          mechanism: "七大地理分区省-市不等概率抽样，Credamo 质控回收 2,278 份有效问卷",
          frictionSolved: "α = 0.941 · KMO = 0.915",
        },
        {
          step: "03",
          domain: "bridge",
          layer: "归因建模",
          title: "熵权评价 × SEM-ANN",
          mechanism: "客观赋权结合二阶结构方程与神经网络，检验线性路径与非线性敏感度",
          frictionSolved: "主观情感 100% · 风险 95.5%",
        },
        {
          step: "04",
          domain: "web3",
          layer: "商业转化",
          title: "K-means 客群分群",
          mechanism: "基于 17 维人口学与认知偏好特征划分 4 类潜在人群，匹配价格带与付费模式",
          frictionSolved: "指导产品分层与精准获客",
        },
      ],
      domainAxis: [
        { text: "非结构化需求探索（01）" },
        { text: "全国抽样与数据质控（02）", accent: true },
        { text: "多维计量建模与商业分群（03 – 04）", accent: true },
      ],
    },
    solutionSection: {
      indexLabel: "02 · Empirical modeling",
      title: "实证模型与关键指标",
      paragraphs: [
        "熵权-模糊综合评价（4 大维度 17 项指标）表明，硬件质量与易用性决定准入底线，而长期记忆（组内权重 0.2435）与人设性格（0.2014）是拉开体验差距的核心抓手。",
        "二阶 PLS-SEM（5,000 次 Bootstrapping）与五组 ANN 神经网络共同验证：提升情绪共鸣体验（β = +0.322）并降低隐私与关系风险顾虑（β = -0.235）是撬动付费意愿的双核心杠杆。",
      ],
      scoreMetrics: [
        {
          dimension: "核心性能",
          score: "85.27",
          weight: "熵权 0.236",
          detail: "产品质量 · 易用性 · 隐私",
        },
        {
          dimension: "情感交互体验",
          score: "80.26",
          weight: "熵权 0.306",
          detail: "长期记忆 · 人设性格",
        },
        {
          dimension: "市场因素",
          score: "78.91",
          weight: "熵权 0.244",
          detail: "推广触达 · 社会认可 · 口碑",
        },
        {
          dimension: "外观设计",
          score: "74.33",
          weight: "熵权 0.215",
          detail: "IP 联名 · 审美形态",
        },
      ],
      visual: {
        src: "/images/ai-companion/47_smartpls_model.png",
        alt: "SmartPLS 4 二阶结构方程模型路径系数与决定系数结果图",
        label: "SmartPLS 二阶结构方程路径系数与 R² 结果（消费意愿 R² = 0.521）",
        fit: "contain",
        enlargeable: true,
      },
    },
    measurementSection: {
      indexLabel: "03 · Consumer segmentation",
      title: "潜在客群分群与增长策略",
      note: "K-means (K = 4) · 17 维特征聚类",
      headers: [
        "细分画像（占比）",
        "人群特征与核心诉求",
        "意愿均值 / 心理价位",
        "产品定位与增长策略",
      ],
      rows: [
        {
          code: "01",
          primary: "陪伴需求型",
          primarySub: "21.39%",
          cells: [
            { text: "35 岁以下未婚独居青年，社交困境明显，重情感回应、长期记忆与人设" },
            { text: "4.06 / 5 · 1,000–3,000 元", strong: true },
            { text: "核心首发客群：情绪共鸣内容种草，推行「硬件 + 长期记忆订阅」" },
          ],
        },
        {
          code: "02",
          primary: "家庭驱动型",
          primarySub: "约 25.30%",
          cells: [
            { text: "36–45 岁已婚有孩家庭，中高收入，看重儿童伴学、老人看护与产品品质" },
            { text: "4.02 / 5 · 1,000–3,000 元", strong: true },
            { text: "高价值主力客群：聚焦伴学与家庭看护场景演示，提供买断制方案" },
          ],
        },
        {
          code: "03",
          primary: "好奇尝鲜型",
          primarySub: "21.65%",
          cells: [
            { text: "18–25 岁单身学生及职场新人，追求新科技体验与潮玩外观，价格较敏感" },
            { text: "3.45 / 5 · 1,000 元以下", strong: true },
            { text: "口碑破圈客群：以百元级毛绒/桌面挂件形态切入，借 IP 联名降低门槛" },
          ],
        },
        {
          code: "04",
          primary: "低认知迷茫型",
          primarySub: "31.66%",
          cells: [
            { text: "35 岁以下非独居群体，品类认知度低、需求模糊，高度关注价格与口碑" },
            { text: "2.88 / 5 · 1,000 元以下", strong: true },
            { text: "远期培育客群：保持低成本科普与大众口碑触达，控制早期获客成本" },
          ],
        },
      ],
      footnote:
        "注：基于剔除已购硬件者后的潜在消费者 K-means 聚类（家庭驱动型占比按差额补齐）；横截面问卷结论不直接等同于真实市场转化率。",
    },
    outcomeSectionIndex: "04 · Outcome",
    outcome: {
      summary:
        "完成 87 页市场调查与统计建模报告及四类客群策略推导，在中国商业统计学会主办的「正大杯」第十五届全国大学生市场调查与分析大赛本科组总决赛中荣获国家级三等奖（2025.05.26）。",
      highlights: [
        {
          label: "正大杯第十五届全国总决赛",
          value: "国家级三等奖",
          caption: "中国商业统计学会 · 2025.05.26",
        },
        {
          label: "Valid Sample",
          value: "2,278 份",
          caption: "有效率 89.3% · 七大区域抽样",
        },
        {
          label: "Deliverable",
          value: "87 页报告",
          caption: "α = 0.941 · 4 类客群策略",
        },
      ],
      galleryMode: "singleDocument",
      gallery: [
        {
          src: "/images/ai-companion/49_award_certificate.jpg",
          alt: "正大杯第十五届全国大学生市场调查与分析大赛本科组总决赛三等奖荣誉证书",
          label: "正大杯第十五届全国大学生市场调查与分析大赛本科组总决赛 · 国家级三等奖荣誉证书",
        },
      ],
    },
  },
  {
    slug: "swaplus",
    name: "Swaplus",
    cardSubtitle: "Multi-Currency Flash Exchange & AI Treasury",
    tags: ["0→1 产品创新", "AI Agent", "清结算机制", "合约研发"],
    cardSummary:
      "融合「多对多组合资金池 + AI 智能托管金库」，支持单笔订单完成多币种批量闪兑，并由 AI 自动分析行情舆情、托管做市收益。",
    event: "Web3 × AI 黑客松 · 2025.02",
    role: "产品创新设计 · 合约研发",
    awardTitle: "全栈 MVP · BSC 测试网部署",
    awardSub: "交付成果",
    showcaseUrl: "https://github.com/letterscape/plus-contract",
    showcaseLabel: "GitHub 合约代码 ↗",
    heroActionLabel: "GitHub 合约仓库 ↗",
    secondaryExternalUrl: {
      href: "https://www.youtube.com/watch?v=GyJG4Q2SP7A",
      label: "YouTube 原片 ↗",
    },
    videoPreview: {
      embedUrl: "https://www.youtube.com/embed/GyJG4Q2SP7A?autoplay=1&rel=0&modestbranding=1",
      externalUrl: "https://www.youtube.com/watch?v=GyJG4Q2SP7A",
      posterSrc: "/images/hackathons/swaplus-ai-assistant.png",
      posterAlt: "Swaplus 多币单笔闪兑与 AI 投研助手演示",
      durationLabel: "03:59",
      captionLabel: "点击直接观看演示",
    },
    cardVisual: {
      src: "/images/hackathons/swaplus-ai-assistant.png",
      alt: "Swaplus 多币闪兑与 AI 助手界面",
      fit: "cover",
    },
    heroTitle: "Swaplus — 多币单笔批量闪兑与 AI 智能资金托管",
    heroEyebrow: "Product Innovation · AI Agent · Smart Contract · 2025.02",
    extraMeta: {
      label: "技术栈",
      value: "Solidity · Foundry · Chainlink 喂价 · MCP 舆情分析",
    },
    heroVisual: {
      kind: "video",
      spec: {
        embedUrl: "https://www.youtube.com/embed/GyJG4Q2SP7A?autoplay=1&rel=0&modestbranding=1",
        externalUrl: "https://www.youtube.com/watch?v=GyJG4Q2SP7A",
        posterSrc: "/images/hackathons/swaplus-ai-assistant.png",
        posterAlt: "Swaplus 多币单笔闪兑与 AI 投研助手实机演示",
        durationLabel: "03:59",
        captionLabel: "点击直接播放实机演示（无需跳转）",
      },
    },
    overview: [
      "传统链上交易平台如同“只能 1 对 1 换汇的柜台”，多资产调仓需多次拆单跨池，手续费高且个人做市理财门槛极高。",
      "Swaplus 引入「多对多组合资金池 + AI 智能托管金库」，实现单笔订单多币互换与零门槛自动化收益管理。",
    ],
    insights: [
      {
        dimension: "交易损耗",
        content: "跨池逐笔兑换每跳单独收费，资金池浅时易产生高滑点（成交价偏离）。",
      },
      {
        dimension: "理财门槛",
        content: "个人提供备用金赚取手续费（LP 做市）需专业策略与多步配平，易误操作。",
      },
      {
        dimension: "决策割裂",
        content: "客观行情与社交舆情分散，缺乏交易前的一站式情绪诊断与自动调仓工具。",
      },
    ],
    contribution: [
      "产品 Idea 与机制设计（2025.02）：提出「泛化自动做市 + AI Agent」架构，实现单笔多币交换、AI 舆情分析与自动化流动性管理。",
      "智能合约代码研发（Solidity）：独立编写 Vault.sol 托管金库合约（存取记账、批量授权、自动注入流动性），完成 Foundry 测试与测试网部署。",
    ],
    growthModel: {
      title: "Swap × AI Vault 双核架构",
      subtitle: "链上链下数据融合驱动的单笔闪兑与智能理财闭环",
      badgeLabel: "4-layer architecture",
      stages: [
        {
          step: "01",
          domain: "web2",
          layer: "数据融合",
          title: "行情与舆情感知",
          mechanism: "Chainlink 实时报价 + MCP 抓取社媒热度",
          frictionSolved: "消除市场信息差",
        },
        {
          step: "02",
          domain: "bridge",
          layer: "AI 助手",
          title: "市场情绪诊断",
          mechanism: "对话窗即时输出市值与正负向情绪占比",
          frictionSolved: "投研决策民主化",
        },
        {
          step: "03",
          domain: "bridge",
          layer: "Vault 金库",
          title: "AI 智能添加流动性",
          mechanism: "一键存入资金，自动划拨至高热度资金池",
          frictionSolved: "最低门槛最大化收益",
        },
        {
          step: "04",
          domain: "web3",
          layer: "Swap 引擎",
          title: "多对多单笔闪兑",
          mechanism: "二维泛化定价函数支持单池多币原子互换",
          frictionSolved: "减少跨池扣费与滑点",
        },
      ],
      domainAxis: [
        { text: "链下舆情与实时喂价（01）" },
        { text: "AI 投研与金库自动托管（02 – 03）", accent: true },
        { text: "多对多资金池单笔清算（04）", accent: true },
      ],
    },
    solutionSection: {
      indexLabel: "04 · Core advantages",
      title: "双核方案：低成本闪兑与智能托管",
      paragraphs: [
        "Swap（低成本、高智能）：通过二维泛化定价函数（∑x_i · ∑y_j = k）构建多对多资金池，单笔交易即可互换多种资产（如右图 USDT + LINK → WETH + CRV），省去跨池叠加费。",
        "Vault（投研民主化、收益最大化）：AI Agent 自动抓取资产热度与社媒情绪，将用户托管资金自动配置至高频交易池，免去繁琐配平步骤。",
      ],
      scoreMetrics: [
        {
          dimension: "多对多资金池",
          score: "N ↔ M",
          weight: "Swaplus.sol",
          detail: "单笔交易多币种互换",
        },
        {
          dimension: "泛化定价函数",
          score: "1 次清算",
          weight: "SwapPool.sol",
          detail: "消除跨池叠加手续费",
        },
        {
          dimension: "智能托管金库",
          score: "AI 自动配资",
          weight: "Vault.sol",
          detail: "零专业门槛做市理财",
        },
        {
          dimension: "链上链下融合",
          score: "喂价 + 舆情",
          weight: "Chainlink × MCP",
          detail: "实时价格与市场情绪分析",
        },
      ],
      visual: {
        src: "/images/hackathons/swaplus-multi-swap.jpg",
        alt: "Swaplus 单笔多币闪兑实机界面（USDT + LINK 兑换 WETH + CRV）",
        label: "Swaplus 实机界面 · 单笔订单多币种闪兑",
        fit: "contain",
        enlargeable: true,
      },
    },
    measurementSection: {
      indexLabel: "05 · Problem vs. solution",
      title: "现存痛点与产品变革对照",
      note: "提炼自路演方案核心逻辑",
      headers: ["现存痛点", "具体表现", "主要影响", "Swaplus 变革方案"],
      rows: [
        {
          code: "01",
          primary: "手续费累积",
          cells: [
            { text: "跨池交换每池单独收费" },
            { text: "成本叠加，收益稀释" },
            { text: "多对多资金池，单笔多币闪兑", strong: true },
          ],
        },
        {
          code: "02",
          primary: "滑点风险",
          cells: [
            { text: "单一资金池深度不足时价差高" },
            { text: "成交价偏离，资产损失" },
            { text: "二维泛化函数拓宽池宽度抗滑点", strong: true },
          ],
        },
        {
          code: "03",
          primary: "认知门槛",
          cells: [
            { text: "做市理财需专业策略获高收益" },
            { text: "普通用户参与难，资金分散" },
            { text: "AI 抓取热度与舆情自动调仓", strong: true },
          ],
        },
        {
          code: "04",
          primary: "复杂操作",
          cells: [
            { text: "高级配资与授权步骤繁琐" },
            { text: "学习成本高，易误操作" },
            { text: "Vault 金库合约一键存取托管", strong: true },
          ],
        },
      ],
    },
    outcome: {
      summary:
        "完成前后端全栈原型、5 大核心智能合约研发与 Foundry 测试集，并部署至 BSC 测试网（0x2044...cD44），跑通多币闪兑与 AI 金库托管闭环。",
      highlights: [
        {
          label: "个人负责（2025.02）",
          value: "产品创新 + 合约代码",
          caption: "架构设计 · 编写 Vault 金库合约",
        },
        {
          label: "Contract Deployment",
          value: "BSC Testnet",
          caption: "0x2044...cD44 · 33 类资产测试",
        },
        {
          label: "Deliverable",
          value: "Full-Stack MVP",
          caption: "开源合约仓库 + 实机演示",
        },
      ],
      galleryMode: "evidencePair",
      gallery: [
        {
          src: "/images/hackathons/swaplus-deck-mechanism.png",
          alt: "Swaplus PPT：Swap 泛化 AMM 与 Vault 智能托管双核优势",
          label: "路演 PPT · Swap 与 Vault 双核优势",
        },
        {
          src: "/images/hackathons/swaplus-deck-problem.png",
          alt: "Swaplus PPT：手续费、滑点、认知门槛与复杂操作四大痛点",
          label: "路演 PPT · 现有产品四大问题拆解",
        },
      ],
    },
  },
];
