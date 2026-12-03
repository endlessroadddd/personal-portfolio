import type { HackathonCaseStudy } from "./hackathons";

export const hackathonsSectionEn = {
  path: "/hackathons",
  label: "Hackathons & Awards",
  navLabel: "AWARDS",
  shortLabel: "Awards",
  title: "Hackathons & Competitions",
  description:
    "Focused on 0→1 product definition, quantitative business modeling, and full-stack delivery—showcasing international hackathon and national competition cases from problem framing to shipped code.",
};

export const HACKATHON_CASES_EN: HackathonCaseStudy[] = [
  {
    slug: "scrollx",
    name: "ScrollX",
    cardSubtitle: "Web3 Growth & User Onboarding",
    tags: ["Growth Strategy", "Product Design", "Creator Distribution", "Web3"],
    cardSummary:
      "Converts everyday Web2 social engagement into verified on-chain user acquisition by combining creator reach with cross-chain incentive rails, lowering first-time onboarding friction.",
    event: "ETHGlobal Bangkok 2024",
    role: "Growth Strategy & Product Design",
    awardTitle: "Best Use of Chainlink CCIP",
    awardSub: "Chainlink Track Prize",
    showcaseUrl: "https://ethglobal.com/showcase/scrollx-y8cx6",
    showcaseLabel: "Official Showcase ↗",
    heroActionLabel: "ETHGlobal Showcase ↗",
    cardVisual: {
      src: "/images/hackathons/scrollx-demo-airdrop.jpg",
      alt: "ScrollX product interface",
      fit: "cover",
    },
    heroTitle: "ScrollX — From Social Distribution to On-Chain User Growth",
    heroEyebrow: "Web3 Growth Strategy · Product Design · ETHGlobal Bangkok 2024",
    heroVisual: {
      kind: "image",
      src: "/images/hackathons/scrollx-demo-airdrop.jpg",
      alt: "ScrollX Airdrop interface",
    },
    overview: [
      "On-chain applications have long struggled with steep user acquisition costs, wallet setup friction, and fragmented onboarding flows. Traditional one-by-one user education fails to scale efficiently.",
      "ScrollX leverages the distribution trust of Web2 social creators (KOLs), translating familiar social interactions into automated cross-chain rewards to create a low-friction, scalable user acquisition funnel.",
    ],
    insights: [
      {
        dimension: "Distribution",
        content:
          "Web2 social platforms hold massive addressable traffic, and creators possess organic audience aggregation and high trust density.",
      },
      {
        dimension: "Conversion",
        content:
          "Wallet creation, seed management, and multi-step on-chain interactions remain the primary drop-off points for new users.",
      },
      {
        dimension: "Incentives",
        content:
          "Binding digital asset rewards directly to existing social actions significantly increases participation and first-action conversion.",
      },
    ],
    contribution: [
      "Designed the end-to-end growth architecture targeting Web2-to-Web3 migration friction: Creator Reach → Social Action Capture → On-Chain Identity Verification → Multi-Chain Reward Settlement.",
      "Translated market and funnel diagnostics into a concrete product flow uniting acquisition channels, user behavior, and cross-chain incentive settlement.",
    ],
    growthModel: {
      title: "Web2-to-Web3 Growth Model",
      subtitle: "Creator-driven acquisition and cross-chain incentive conversion funnel",
      badgeLabel: "4-stage conversion funnel",
      stages: [
        {
          step: "01",
          domain: "web2",
          layer: "Web2 Acquisition",
          title: "Creator Reach",
          mechanism: "Social quest distribution backed by creator audience trust",
          frictionSolved: "Cuts cold-start CAC",
        },
        {
          step: "02",
          domain: "web2",
          layer: "Engagement",
          title: "Social Action Capture",
          mechanism: "Reuses native likes, reposts, and replies as quest triggers",
          frictionSolved: "Removes upfront learning curve",
        },
        {
          step: "03",
          domain: "bridge",
          layer: "Onboarding Bridge",
          title: "On-Chain Identity",
          mechanism: "Verifies social handle and guides lightweight wallet setup",
          frictionSolved: "Smooths wallet onboarding drop-off",
        },
        {
          step: "04",
          domain: "web3",
          layer: "Web3 Activation",
          title: "Multi-Chain Rewards",
          mechanism: "Automated cross-chain settlement via Chainlink CCIP",
          frictionSolved: "Drives first on-chain activation",
        },
      ],
      domainAxis: [
        { text: "Web2 Public Social Reach & Engagement (01 – 02)" },
        { text: "Conversion Bridge (03)", accent: true },
        { text: "Web3 Multi-Chain Activation (04)", accent: true },
      ],
    },
    solutionSection: {
      indexLabel: "04 · Solution",
      title: "Product Solution",
      paragraphs: [
        "Starting from mainstream social feeds, creators publish interactive quests for followers; the platform verifies social identity and quest completion, then guides users through lightweight wallet onboarding to claim asset rewards.",
        "Smart contracts paired with Chainlink CCIP bridge off-chain social engagement with seamless multi-chain reward settlement.",
      ],
      visual: {
        src: "/images/hackathons/scrollx-demo-id.jpg",
        alt: "ScrollX ID on-chain identity interface",
        fit: "cover",
      },
    },
    measurementSection: {
      indexLabel: "05 · Growth measurement",
      title: "Growth Measurement Framework",
      note: "Post-launch funnel KPIs",
      headers: ["Funnel Stage", "Core Metrics", "Diagnostic Goal"],
      rows: [
        {
          code: "01",
          primary: "Acquisition",
          cells: [{ text: "Creator Impressions, CTR", strong: true }, { text: "Channel reach efficiency" }],
        },
        {
          code: "02",
          primary: "Engagement",
          cells: [{ text: "Quest Start & Completion Rate", strong: true }, { text: "Incentive attractiveness" }],
        },
        {
          code: "03",
          primary: "Conversion",
          cells: [{ text: "Wallet Creation Rate", strong: true }, { text: "Onboarding friction gauge" }],
        },
        {
          code: "04",
          primary: "Activation",
          cells: [{ text: "First On-Chain Action Rate", strong: true }, { text: "Net activated user scale" }],
        },
        {
          code: "05",
          primary: "Retention",
          cells: [{ text: "D7 / D30 Retention", strong: true }, { text: "Long-term user LTV" }],
        },
        {
          code: "06",
          primary: "Efficiency",
          cells: [{ text: "CAC, Reward Cost / Active User", strong: true }, { text: "Unit economics & sustainability" }],
        },
      ],
    },
    outcome: {
      summary:
        "Shipped a working growth platform prototype and won the Chainlink — Best Use of Chainlink CCIP prize at ETHGlobal Bangkok 2024, validating the commercial viability of pairing social distribution with cross-chain settlement.",
      highlights: [
        {
          label: "Chainlink Track Prize",
          value: "Best Use of Chainlink CCIP",
          caption: "ETHGlobal Bangkok 2024",
        },
        {
          label: "Team Prize",
          value: "$4,000",
          caption: "Hackathon Award",
        },
        {
          label: "Project Status",
          value: "MVP",
          caption: "Shipped Prototype",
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
    tags: ["Market Research", "User Insights", "Statistical Modeling", "Growth Strategy"],
    cardSummary:
      "Diagnosed why AI companion hardware faces high emotional demand yet low purchase conversion—combining ~10K social reviews with 2,278 nationally stratified survey responses to model purchase intent and segment pricing.",
    event: "15th Zhengda Cup National Finals",
    role: "Research Design & Data Modeling",
    awardTitle: "National 3rd Prize",
    awardSub: "Undergraduate National Finals",
    secondaryAnchor: {
      href: "#outcome",
      label: "View Award Certificate ↓",
    },
    cardVisual: {
      src: "/images/ai-companion/01_cover.png",
      alt: "AI Companion Hardware Consumer Preferences and Purchase Intent Research Report Cover",
      fit: "contain",
    },
    heroTitle: "AI Companion — Consumer Insights & Purchase Intent Modeling for AI Hardware",
    heroEyebrow: "Market Research · Quantitative Analysis · National Finals 2025",
    extraMeta: {
      label: "Toolkit",
      value: "Python · SPSS · SmartPLS 4 · Credamo",
    },
    executiveBrief: {
      summary:
        "Multimodal AI is expanding companionship from chat apps into physical devices, yet early hardware suffers from steep price premiums and unclear monetization. Combining ~10,000 Xiaohongshu/Weibo reviews with 2,278 valid responses across 7 regions via 3-stage PPS sampling (89.3% validity, Cronbach's α = 0.941), this study quantifies purchase drivers and defines segmented pricing tiers.",
      conclusions: [
        {
          index: "01 · Demand-Supply Gap",
          title: "High Emotional Demand vs. Low Adoption",
          body: "98.5% of respondents report companionship gaps and ~80% accept AI companions, yet real hardware adoption is only 5.88%—blocked primarily by high pricing (47.85%) and skepticism over AI intelligence (38.97%).",
        },
        {
          index: "02 · Intent Drivers",
          title: "Performance as Floor, Emotion as Lift, Risk as Drag",
          body: "Core performance scores highest (85.27), while emotional interaction carries the largest differentiation weight (entropy 0.306). Purchase intent is lifted by emotion (β = +0.322) and trust (+0.150), and suppressed by perceived risk (-0.235).",
        },
        {
          index: "03 · Monetization",
          title: "Two High-Intent Segments & Hardware + SaaS",
          body: "Mass willingness-to-pay sits at ¥300–1,000 with 77.94% accepting hardware + subscription. Companion-Seeking (21.39%) and Family-Driven (~25.30%) cohorts score >4.0/5 intent, supporting ¥1,000–3,000 flagship pricing.",
        },
      ],
    },
    heroVisual: {
      kind: "enlargeableImage",
      src: "/images/ai-companion/02_research_framework.png",
      alt: "AI Companion Hardware Research Framework & Quantitative Modeling Pipeline",
      label: "End-to-End Research Architecture · Methodology & Statistical Models",
    },
    contributionSectionIndex: "01 · My contribution",
    contribution: [
      "As lead on research design and data analytics in a 5-person team, I scraped and tokenized ~10,000 social reviews, engineered the 62-item questionnaire with nationwide multi-stage quality control, and co-built the Entropy-Fuzzy, 2nd-order PLS-SEM / ANN hybrid models and K-means clustering to derive product roadmap and pricing priorities.",
    ],
    growthModel: {
      title: "Mixed-Methods Research & Modeling Pipeline",
      subtitle: "Four-stage empirical workflow from unstructured social text to commercial segmentation",
      badgeLabel: "4-stage research pipeline",
      stages: [
        {
          step: "01",
          domain: "web2",
          layer: "Social Listening",
          title: "NLP Text Mining",
          mechanism: "Scraped ~10K reviews via Python to extract semantic networks & pain points (86.88% positive/neutral)",
          frictionSolved: "Grounded survey constructs in real voice",
        },
        {
          step: "02",
          domain: "web2",
          layer: "National Survey",
          title: "3-Stage PPS Sampling",
          mechanism: "Stratified probability sampling across 7 regions via Credamo yielding 2,278 valid responses",
          frictionSolved: "α = 0.941 · KMO = 0.915",
        },
        {
          step: "03",
          domain: "bridge",
          layer: "Causal Modeling",
          title: "Entropy × SEM-ANN",
          mechanism: "Combined objective weighting with 2nd-order PLS-SEM and neural nets to test linear & nonlinear effects",
          frictionSolved: "Emotion 100% · Risk 95.5%",
        },
        {
          step: "04",
          domain: "web3",
          layer: "Commercialization",
          title: "K-Means Segmentation",
          mechanism: "Clustered potential buyers across 17 features into 4 segments mapped to price bands & business models",
          frictionSolved: "Guided tiered SKU & GTM strategy",
        },
      ],
      domainAxis: [
        { text: "Unstructured Discovery (01)" },
        { text: "National Sampling & QC (02)", accent: true },
        { text: "Quantitative Modeling & Segmentation (03 – 04)", accent: true },
      ],
    },
    solutionSection: {
      indexLabel: "02 · Empirical modeling",
      title: "Empirical Models & Key Metrics",
      paragraphs: [
        "Entropy-Fuzzy comprehensive evaluation (4 dimensions, 17 indicators) reveals that hardware build quality and usability set the baseline, while long-term memory (sub-weight 0.2435) and persona design (0.2014) drive true product differentiation.",
        "Second-order PLS-SEM (5,000 bootstrap samples) corroborated by five ANN ensembles confirms that elevating emotional resonance (β = +0.322) while mitigating privacy/relational risk (β = -0.235) are the twin levers for paid conversion.",
      ],
      scoreMetrics: [
        {
          dimension: "Core Performance",
          score: "85.27",
          weight: "Weight 0.236",
          detail: "Hardware quality · Usability · Privacy",
        },
        {
          dimension: "Emotional UX",
          score: "80.26",
          weight: "Weight 0.306",
          detail: "Long-term memory · Persona depth",
        },
        {
          dimension: "Market Factors",
          score: "78.91",
          weight: "Weight 0.244",
          detail: "Distribution · Social proof · WOM",
        },
        {
          dimension: "Industrial Design",
          score: "74.33",
          weight: "Weight 0.215",
          detail: "IP collabs · Aesthetic form",
        },
      ],
      visual: {
        src: "/images/ai-companion/47_smartpls_model.png",
        alt: "SmartPLS 4 Second-Order Structural Equation Model Path Coefficients",
        label: "SmartPLS 2nd-Order SEM Path Coefficients & R² (Purchase Intent R² = 0.521)",
        fit: "contain",
        enlargeable: true,
      },
    },
    measurementSection: {
      indexLabel: "03 · Consumer segmentation",
      title: "Target Segments & Commercial Strategy",
      note: "K-means (K = 4) · 17-feature clustering",
      headers: [
        "Segment (Share)",
        "Demographics & Core Needs",
        "Intent Score / Price Band",
        "Product & GTM Strategy",
      ],
      rows: [
        {
          code: "01",
          primary: "Companion-Seeking",
          primarySub: "21.39%",
          cells: [
            { text: "Solo young adults (<35), high social isolation; prioritize emotional depth, memory & persona" },
            { text: "4.06 / 5 · ¥1,000–3,000", strong: true },
            { text: "Beachhead segment: emotional storytelling GTM + Hardware + Memory SaaS bundle" },
          ],
        },
        {
          code: "02",
          primary: "Family-Driven",
          primarySub: "~25.30%",
          cells: [
            { text: "Married families (36–45), mid-high income; value child tutoring, elder care & durability" },
            { text: "4.02 / 5 · ¥1,000–3,000", strong: true },
            { text: "High-LTV core: demo family care & learning use cases with one-time purchase options" },
          ],
        },
        {
          code: "03",
          primary: "Curious Early Adopters",
          primarySub: "21.65%",
          cells: [
            { text: "Students & early-career (18–25); drawn to novelty & collectible design, price-sensitive" },
            { text: "3.45 / 5 · Under ¥1,000", strong: true },
            { text: "Viral entry tier: affordable plush/desk companions + IP co-branding for mass reach" },
          ],
        },
        {
          code: "04",
          primary: "Low-Awareness Wait-and-See",
          primarySub: "31.66%",
          cells: [
            { text: "Non-solo adults (<35) with low category familiarity; sensitive to price & peer reviews" },
            { text: "2.88 / 5 · Under ¥1,000", strong: true },
            { text: "Long-term nurture: low-CAC organic education; avoid heavy early ad spend" },
          ],
        },
      ],
      footnote:
        "Note: Based on K-means clustering of non-owner prospective buyers (Family-Driven share balanced to 100%); cross-sectional survey intent does not directly equal realized conversion.",
    },
    outcomeSectionIndex: "04 · Outcome",
    outcome: {
      summary:
        "Delivered an 87-page empirical research & statistical modeling report with four commercial GTM playbooks, winning National 3rd Prize at the 15th Zhengda Cup National Market Research & Analysis Competition Finals (May 26, 2025).",
      highlights: [
        {
          label: "15th Zhengda Cup Finals",
          value: "National 3rd Prize",
          caption: "Commercial Statistical Society of China · 2025.05",
        },
        {
          label: "Valid Sample",
          value: "2,278",
          caption: "89.3% validity · 7 regions",
        },
        {
          label: "Deliverable",
          value: "87-Page Report",
          caption: "α = 0.941 · 4 segment playbooks",
        },
      ],
      galleryMode: "singleDocument",
      gallery: [
        {
          src: "/images/ai-companion/49_award_certificate.jpg",
          alt: "15th Zhengda Cup National 3rd Prize Award Certificate",
          label: "15th Zhengda Cup National Finals · National 3rd Prize Certificate",
        },
      ],
    },
  },
  {
    slug: "swaplus",
    name: "Swaplus",
    cardSubtitle: "Multi-Currency Flash Exchange & AI Treasury",
    tags: ["0→1 Product Design", "AI Agent", "Clearing Engine", "Smart Contracts"],
    cardSummary:
      "Unifies a multi-to-many liquidity clearing pool with an AI-managed yield treasury—enabling single-transaction batch multi-asset swaps and automated market-making allocation driven by real-time sentiment.",
    event: "Web3 × AI Hackathon · 2025.02",
    role: "Product Architecture · Solidity Engineering",
    awardTitle: "Full-Stack MVP · BSC Testnet Live",
    awardSub: "Deliverable",
    showcaseUrl: "https://github.com/letterscape/plus-contract",
    showcaseLabel: "GitHub Contracts ↗",
    heroActionLabel: "GitHub Repo ↗",
    secondaryExternalUrl: {
      href: "https://www.youtube.com/watch?v=GyJG4Q2SP7A",
      label: "Watch on YouTube ↗",
    },
    videoPreview: {
      embedUrl: "https://www.youtube.com/embed/GyJG4Q2SP7A?autoplay=1&rel=0&modestbranding=1",
      externalUrl: "https://www.youtube.com/watch?v=GyJG4Q2SP7A",
      posterSrc: "/images/hackathons/swaplus-ai-assistant.png",
      posterAlt: "Swaplus Multi-Asset Flash Swap and AI Assistant Demo",
      durationLabel: "03:59",
      captionLabel: "Click to play live demo",
    },
    cardVisual: {
      src: "/images/hackathons/swaplus-ai-assistant.png",
      alt: "Swaplus multi-asset swap and AI assistant interface",
      fit: "cover",
    },
    heroTitle: "Swaplus — Batch Multi-Asset Clearing & AI-Managed Liquidity Vault",
    heroEyebrow: "Product Innovation · AI Agent · Smart Contract · 2025.02",
    extraMeta: {
      label: "Tech Stack",
      value: "Solidity · Foundry · Chainlink Oracles · MCP Sentiment",
    },
    heroVisual: {
      kind: "video",
      spec: {
        embedUrl: "https://www.youtube.com/embed/GyJG4Q2SP7A?autoplay=1&rel=0&modestbranding=1",
        externalUrl: "https://www.youtube.com/watch?v=GyJG4Q2SP7A",
        posterSrc: "/images/hackathons/swaplus-ai-assistant.png",
        posterAlt: "Swaplus live demo walkthrough",
        durationLabel: "03:59",
        captionLabel: "Click to play demo inline (no redirect)",
      },
    },
    overview: [
      "Conventional decentralized exchanges operate like rigid 1-to-1 currency counters: rebalancing across multiple assets forces stacked multi-hop fees and high slippage, while retail liquidity provisioning requires complex manual rebalancing.",
      "Swaplus combines a many-to-many generalized liquidity pool with an AI-managed treasury vault—unlocking single-order multi-currency swaps and one-click automated yield management.",
    ],
    insights: [
      {
        dimension: "Execution Cost",
        content:
          "Multi-hop routing charges compounded fees per pool, while thin liquidity creates severe price impact (slippage).",
      },
      {
        dimension: "Yield Friction",
        content:
          "Providing liquidity to earn trading fees demands quantitative sizing and multi-step rebalancing prone to user error.",
      },
      {
        dimension: "Fragmented Signals",
        content:
          "Market prices and social sentiment live in disconnected silos without an integrated pre-trade diagnostic or auto-rebalancer.",
      },
    ],
    contribution: [
      "Product & Mechanism Design (Feb 2025): Proposed the Generalized AMM + AI Agent architecture enabling atomic batch multi-asset swaps, real-time sentiment diagnostics, and automated liquidity routing.",
      "Smart Contract Engineering (Solidity): Independently authored Vault.sol (accounting, batch approvals, automated liquidity injection), built Foundry test suites, and deployed to BSC Testnet.",
    ],
    growthModel: {
      title: "Swap × AI Vault Dual-Core Architecture",
      subtitle: "On-chain & off-chain data loop powering batch settlement and automated yield",
      badgeLabel: "4-layer architecture",
      stages: [
        {
          step: "01",
          domain: "web2",
          layer: "Data Fusion",
          title: "Price & Sentiment Feed",
          mechanism: "Chainlink live price oracles + MCP social momentum scraping",
          frictionSolved: "Closes market info gap",
        },
        {
          step: "02",
          domain: "bridge",
          layer: "AI Copilot",
          title: "Sentiment Diagnostics",
          mechanism: "Chat UI outputs live market cap & bullish/bearish polarity",
          frictionSolved: "Democratizes research",
        },
        {
          step: "03",
          domain: "bridge",
          layer: "AI Vault",
          title: "Auto Liquidity Routing",
          mechanism: "One-click deposit auto-allocated into high-turnover pools",
          frictionSolved: "Zero-effort yield optimization",
        },
        {
          step: "04",
          domain: "web3",
          layer: "Swap Engine",
          title: "N-to-M Atomic Clearing",
          mechanism: "2D generalized invariant enables single-tx multi-asset swaps",
          frictionSolved: "Eliminates multi-hop fees",
        },
      ],
      domainAxis: [
        { text: "Off-Chain Sentiment & Live Oracles (01)" },
        { text: "AI Copilot & Automated Vault (02 – 03)", accent: true },
        { text: "Many-to-Many Atomic Settlement (04)", accent: true },
      ],
    },
    solutionSection: {
      indexLabel: "04 · Core advantages",
      title: "Dual-Core Engine: Low-Cost Clearing & Smart Treasury",
      paragraphs: [
        "Swap (Lower Fees, Smarter Routing): Uses a 2D generalized pricing curve (∑x_i · ∑y_j = k) so users can swap baskets in a single atomic transaction (e.g., USDT + LINK → WETH + CRV), cutting stacked pool fees.",
        "Vault (Accessible Research, Higher Yield): The AI Agent tracks asset velocity and social sentiment to automatically route deposited capital into high-fee pools with zero manual rebalancing.",
      ],
      scoreMetrics: [
        {
          dimension: "Many-to-Many Pool",
          score: "N ↔ M",
          weight: "Swaplus.sol",
          detail: "Batch multi-asset swap in 1 tx",
        },
        {
          dimension: "Generalized Curve",
          score: "1-Hop Clear",
          weight: "SwapPool.sol",
          detail: "Eliminates compounded hop fees",
        },
        {
          dimension: "Managed Treasury",
          score: "AI Auto-LP",
          weight: "Vault.sol",
          detail: "One-click retail market making",
        },
        {
          dimension: "Hybrid Data Layer",
          score: "Price + Mood",
          weight: "Chainlink × MCP",
          detail: "Live quotes & sentiment signals",
        },
      ],
      visual: {
        src: "/images/hackathons/swaplus-multi-swap.jpg",
        alt: "Swaplus single-order multi-asset swap UI (USDT + LINK to WETH + CRV)",
        label: "Swaplus Live UI · Single-Order Multi-Currency Batch Swap",
        fit: "contain",
        enlargeable: true,
      },
    },
    measurementSection: {
      indexLabel: "05 · Problem vs. solution",
      title: "Legacy Pain Points vs. Swaplus Architecture",
      note: "Distilled from hackathon pitch architecture",
      headers: ["Pain Point", "Legacy Limitation", "User Impact", "Swaplus Solution"],
      rows: [
        {
          code: "01",
          primary: "Fee Stacking",
          cells: [
            { text: "Multi-hop routing charges fee at each pool" },
            { text: "Compounded cost erodes returns" },
            { text: "N-to-M pool clears batch swaps in 1 tx", strong: true },
          ],
        },
        {
          code: "02",
          primary: "Slippage Risk",
          cells: [
            { text: "Shallow single-pair pools widen spreads" },
            { text: "Execution price drift & capital loss" },
            { text: "Generalized multi-asset depth cushions slippage", strong: true },
          ],
        },
        {
          code: "03",
          primary: "Expertise Barrier",
          cells: [
            { text: "Profitable LPing requires pro analytics" },
            { text: "Retail sidelined, fragmented liquidity" },
            { text: "AI tracks momentum & auto-rebalances", strong: true },
          ],
        },
        {
          code: "04",
          primary: "UX Complexity",
          cells: [
            { text: "Multi-step approvals & manual pairing" },
            { text: "Steep learning curve & high error rate" },
            { text: "Vault.sol one-click deposit & custody", strong: true },
          ],
        },
      ],
    },
    outcome: {
      summary:
        "Delivered a full-stack prototype, 5 core smart contracts, and Foundry test suites deployed live on BSC Testnet (0x2044...cD44), verifying both batch multi-asset swaps and AI vault allocation end-to-end.",
      highlights: [
        {
          label: "My Ownership (2025.02)",
          value: "Product + Solidity",
          caption: "Architecture · Authored Vault.sol",
        },
        {
          label: "Contract Deployment",
          value: "BSC Testnet",
          caption: "0x2044...cD44 · 33 test assets",
        },
        {
          label: "Deliverable",
          value: "Full-Stack MVP",
          caption: "Open-source contracts + Live Demo",
        },
      ],
      galleryMode: "evidencePair",
      gallery: [
        {
          src: "/images/hackathons/swaplus-deck-mechanism.png",
          alt: "Swaplus Pitch Deck: Generalized AMM & AI Vault Dual-Core Architecture",
          label: "Pitch Deck · Swap & Vault Dual-Core Advantages",
        },
        {
          src: "/images/hackathons/swaplus-deck-problem.png",
          alt: "Swaplus Pitch Deck: Four Structural Pain Points Analysis",
          label: "Pitch Deck · Four Legacy Pain Points Breakdown",
        },
      ],
    },
  },
];
