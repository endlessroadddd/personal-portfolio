export interface BlogPostEnOverlay {
  tocLabel: string;
  title: string;
  subtitle: string;
  category: string;
  focusArea: string;
  sourceLabel: string;
  externalLinkLabel?: string;
  summary: string;
  takeaways: {
    index: string;
    title: string;
    body: string;
  }[];
}

export const blogSectionEn = {
  title: "Blog & Notes",
  description:
    "Field notes and deep-dive research on product-market fit (PMF), trading platform user lifecycle segmentation, exchange product teardowns, cross-border crypto card growth, and financial infrastructure.",
};

export const BLOG_POSTS_EN: Record<string, BlogPostEnOverlay> = {
  "growth-bootcamp-pmf": {
    tocLabel: "Growth Bootcamp 101",
    title: "Growth Bootcamp 101: Finding PMF & Mastering Growth Cadence",
    subtitle:
      "Where liquidity flows, the battlefield lives; whoever owns the narrative captures the value.",
    category: "Growth Strategy & Fundraising",
    focusArea: "FMF / NMF / PMF Framework · Liquidity Timing · Launch Growth",
    sourceLabel: "WeChat Official Account · SZTUBA",
    externalLinkLabel: "Read Original on WeChat ↗",
    summary:
      "Maps early cold start from FMF and NMF to PMF, pairing macro liquidity timing and dual-track UX with fundraising and launch playbooks.",
    takeaways: [
      {
        index: "01 · Triple-Fit Framework",
        title: "FMF Defines DNA, NMF Aggregates Reach, PMF Builds Moats",
        body: "Clarify irreplaceable team edge (FMF) and product-anchored market narratives (NMF) first, then compound retention via faster shipping and tiered UX (self-custody low-risk rails for whales + zero-slippage convenience for retail).",
      },
      {
        index: "02 · Liquidity Timing",
        title: "Synchronize Product & Asset Launches with Macro Liquidity",
        body: "Major feature releases and TGEs should align with secondary-market macro/micro liquidity windows (rate-cut cycles, policy milestones, APAC liquidity hours) to amplify conversion leverage.",
      },
      {
        index: "03 · Capital & Cold Start",
        title: "Raise From Strength, Compound Growth Through Trust",
        body: "Fundraise proactively with 18–24 months of runway while mapping investor incentives (GP/LP horizons); asset launches should build long-term conviction rather than subsidy-fueled mercenary churn.",
      },
    ],
  },
  "user-lifecycle-research": {
    tocLabel: "User Lifecycle Research",
    title: "User Lifecycle Segmentation Research Report",
    subtitle:
      "Benchmarking Legacy One-Way Tiers, Dynamic 6-Stage Peer Models & Dual-Layer Big-Tech Systems",
    category: "User Growth & Lifecycle Ops",
    focusArea: "Dynamic 6-Stage Model · Churn Early-Warning · 11-Segment Playbooks",
    sourceLabel: "Original Portfolio Research",
    summary:
      "Replaces static upward-only tiers with a dynamic 6-stage lifecycle model, using a 7-day conversion window and ≥ $10 balance line across 11 cohorts.",
    takeaways: [
      {
        index: "01 · Diagnosis",
        title: "One-Way Progression Hides Onboarding Drop-Off & Silent Churn",
        body: "Static upward-only labels blur KYC, deposit, and first-trade bottlenecks for newcomers, while keeping inactive or zero-balance veterans tagged as 'Mature'—missing pre-churn intervention windows.",
      },
      {
        index: "02 · Architecture",
        title: "Dynamic 6-Stage Operations + Historical Peak Tier",
        body: "Retain historical peak status to audit channel acquisition quality and VIP pedigree; switch live CRM operations to a dynamic 6-stage state machine driven by 14-day active trading days and ≥ $10 balance thresholds.",
      },
      {
        index: "03 · Budget Focus",
        title: "Replace Blanket Coupons with High-Marginal-Lift Cohorts",
        body: "Concentrate product nudges and fee rebates on funded newcomers who haven't traded within 7 days, active traders newly slipping into decline, and dormant users still holding ≥ $10 balances.",
      },
    ],
  },
  "paymight-ucard-growth": {
    tocLabel: "PayMight U-Card Growth",
    title: "PayMight Crypto Card (U-Card) Growth Operations Plan",
    subtitle:
      "Competitor Benchmarks, UX & Social Audit, Core Growth Levers & Compliance Red Lines",
    category: "Cross-Border Payments & Growth",
    focusArea: "Competitor Benchmarks · UX/Social Audit · Risk Guardrails",
    sourceLabel: "Original Portfolio Plan",
    summary:
      "Skips cashback wars to focus on local-bank off-ramping and T+1 KYC—fixing onboarding UX blockers first, then driving retention via points and transparent fees.",
    takeaways: [
      {
        index: "01 · Positioning",
        title: "Skip Cashback Wars; Lead with Local-Bank Off-Ramps & Fast KYC",
        body: "Rivals rely on token lockups and high cashback. PayMight should highlight T+1 ID/passport KYC and local-bank off-ramping while publishing a clear public fee schedule.",
      },
      {
        index: "02 · Fix UX First",
        title: "Patch Conversion Bugs Before Scaling Incentives",
        body: "Live walkthroughs found broken Telegram redirects, duplicate referral tasks, and mainnet-only USDC fees. Fix these blockers first, then layer small PPT point rewards across KYC, deposit, Apple Pay, and first spend.",
      },
      {
        index: "03 · Risk Red Lines",
        title: "Card Rails Depend on Issuers—Never Over-Promise",
        body: "From Morph Black's exit: never over-promise fees or yields, avoid tying card utility to fragile token narratives, stay cautious on mainland China features, and publish clear refund rules upfront.",
      },
    ],
  },
  "cex-futures-calculator-comparison": {
    tocLabel: "CEX Futures Product Teardown",
    title: "CEX Futures Product Comparison: Calculator Benchmark, Pair Coverage & KCEX Redesign",
    subtitle:
      "Hands-on App & Web Teardown Across Binance, OKX, Bitget, MEXC, KCEX, and Bybit",
    category: "Trading Product Teardown",
    focusArea: "8-Dimension Calculator Benchmark · Pair Strategy · KCEX Web Redesign",
    sourceLabel: "Original Product Research (20-Slide PPTX)",
    externalLinkLabel: "Download Full PPTX Deck ↗",
    summary:
      "Benchmarks futures calculators across 6 exchanges on 8 dimensions (MEXC 36/40, KCEX 33/40), pairs long-tail listing data, and delivers a dual-mode KCEX Web redesign.",
    takeaways: [
      {
        index: "01 · Calculator Benchmark",
        title: "MEXC Leads (36/40), KCEX Second (33/40)",
        body: "Only MEXC and KCEX cover all 6 modules including funding fees; Binance leads in beginner guidance (30/40), while Bybit lacks clear entry and disclaimers.",
      },
      {
        index: "02 · Listing Strategy",
        title: "Pair Breadth Diverges from Volume—Long-Tail Alpha Wins",
        body: "MEXC (822) and KCEX (645) capture high-beta traders via breadth; OKX (352) curates for compliance while top venues rely on liquidity moats.",
      },
      {
        index: "03 · KCEX Web Redesign",
        title: "Beginner/Pro Dual Modes, Pre-Trade Risk & Low-Fee Callouts",
        body: "Adds customizable workspace layouts and enlarged volume panels, surfaces pre-trade liquidation previews, and highlights 0% Maker fees.",
      },
    ],
  },
  "yala-bitsmiley-btcfi": {
    tocLabel: "Yala vs. BitSmiley (BTCFi)",
    title: "Deep Dive: Yala vs. BitSmiley | Unlocking Trillion-Dollar BTC Liquidity",
    subtitle:
      "Over-Collateralized Stablecoins & On-Chain Lending: Multi-Chain Yield Aggregation vs. Native Mainnet Settlement",
    category: "Financial Infrastructure Research",
    focusArea: "Collateralized Stablecoins · Liquidation Risk · Dynamic Rate Pricing",
    sourceLabel: "WeChat Research Publication",
    externalLinkLabel: "Read Original on WeChat ↗",
    summary:
      "Examines post-staking BTC lending and stablecoin growth, comparing Yala and BitSmiley across custody architecture, liquidation buffers, and rate pricing.",
    takeaways: [
      {
        index: "01 · Whitespace",
        title: "Beyond Staking: Stablecoins & Lending Drive Next-Wave Velocity",
        body: "With staking protocols capturing 80%+ of early BTCFi TVL, unlocking capital velocity across idle trillion-dollar BTC holdings requires trust-minimized collateralized stablecoins and credit markets.",
      },
      {
        index: "02 · Architecture Split",
        title: "Yala Targets Multi-Chain Yield; BitSmiley Anchors Mainnet",
        body: "Yala uses threshold-signature bridges and MetaMint to circulate $YU natively across chains with layered restaking yields; BitSmiley anchors bitUSD on Bitcoin mainnet via bitRC-20 while offloading liquidations and P2P matching to an L2 DAO.",
      },
      {
        index: "03 · Risk vs. Yield",
        title: "Dynamic Yield Flywheel vs. Liquidation Buffer First",
        body: "Yala routes dynamic borrow interest back into stability pools and savings rates to reinforce stickiness; BitSmiley channels 90% of stability fees into a Dutch-auction liquidation buffer to prioritize zero bad debt during tail-risk volatility.",
      },
    ],
  },
  "bitcoin-ecosystem-three-leaps": {
    tocLabel: "Bitcoin Ecosystem Map",
    title: "Bitcoin Ecosystem Landscape: Three Leaps from Digital Gold to Infrastructure",
    subtitle:
      "Security Layer → Settlement Layer → Compute Layer: 4 Scaling Paths, Native Yield & High-Frequency Apps",
    category: "Sector Landscape Research",
    focusArea: "4 Scaling Architectures · Babylon Staking · Native App Layer",
    sourceLabel: "Co-Authored Longform on X (@0xFaelan)",
    externalLinkLabel: "Read Original Thread on X ↗",
    summary:
      "Maps Bitcoin's evolution across Infrastructure, BTCFi, and Native Apps—analyzing the engineering tradeoffs of Lightning, BitVM, RGB, Babylon, and Odin.fun.",
    takeaways: [
      {
        index: "01 · Scaling Tradeoffs",
        title: "Four Infrastructure Routes with Clear Physical & Economic Limits",
        body: "Taproot lays the signature-aggregation and privacy base; Lightning faces the store-of-value spending paradox and node centralization; BitVM unlocks optimistic off-chain compute with high multi-party coordination overhead; RGB leverages client-side validation for stablecoins and private assets.",
      },
      {
        index: "02 · Financial Paradigm",
        title: "Shifting from Custodial Wrappers (WBTC) to Native Timelock Yield",
        body: "While WBTC commands 70%+ wrapped share, it carries custodian risk and zero native yield; Babylon exports Bitcoin's security to PoS chains via remote script timelocks, catalyzing multi-billion-dollar native yield derivatives (BTC-LSTs).",
      },
      {
        index: "03 · Application Layer",
        title: "Sub-Second L2 UX Validates Demand; Custody Security Decides Longevity",
        body: "Odin.fun paired Runes with ICP-backed L2 Valhalla for 2-second gasless trading—topping $84M volume in month one—yet threshold-multisig custody and speculative retention remain long-term stress tests.",
      },
    ],
  },
};
