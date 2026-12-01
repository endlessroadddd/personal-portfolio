import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.scss";

const experiences = {
  bingx: {
    company: "BingX",
    role: "增长运营",
    summary: "面向东南亚市场，推进社群用户转化与合作渠道重新激活。",
    cases: [
      {
        title: "印尼社群用户转化",
        description:
          "围绕注册、入金、首次交易和留存，准备交易教程与社群内容，协同当地商务团队和合作伙伴开展传播；结合每周数据复盘，针对互动不足增加定期线上答疑。",
      },
      {
        title: "菲律宾合作渠道再激活",
        description:
          "整理停止合作的渠道名单，匹配历史业务数据，与原负责团队确认后重新分配资源，跟进重新联系和合作进度。",
      },
    ],
  },
  mexc: {
    company: "MEXC",
    role: "增长运营",
    summary: "参与区域交易活动策划、推广执行与活动效果复盘。",
    cases: [
      {
        title: "区域交易活动策划",
        description:
          "根据区域业务数据变化，参与梳理活动目标、用户分层与交易奖励规则，复核推广和执行计划。",
      },
      {
        title: "推广执行与复盘",
        description:
          "配置站内推广资源，推进商务团队及合作渠道宣发，跟踪推广进度；活动后结合交易量、净手续费和渠道来源分析效果。",
      },
    ],
  },
  yala: {
    company: "Yala",
    role: "市场运营",
    summary: "参与比特币金融产品的用户教育、社区运营与增长活动。",
    cases: [
      {
        title: "产品教育与社区答疑",
        description:
          "将产品机制和操作流程整理成教程、常见问题说明及社区内容，帮助用户理解参与规则和使用步骤。",
      },
      {
        title: "增长活动与内容传播",
        description:
          "参与 Lite Mode 等活动的宣传、规则解释和社区反馈收集，并协同社区成员开展内容创作与传播。",
      },
    ],
  },
  netease: {
    company: "网易",
    role: "内容运营",
    summary: "负责“青媒计划”双端账号增长、AI 内容生产体系搭建与 5,000+ 人私域社群运营。",
    cases: [
      {
        title: "双端账号增长与爆款 SOP",
        description:
          "负责大学生求职成长项目“青媒计划”公众号与小红书运营，通过数据复盘拆解爆款逻辑与平台分发机制，提炼标准化内容生产 SOP；累计产出 4 篇 3W+、15 篇 1W+ 爆款（7 篇进入账号历史曝光 Top10），次月阅读量增长 342%，2 个月超额达成全年涨粉 KPI。",
      },
      {
        title: "AI 内容提效与裂变传播",
        description:
          "运用 AI 工具拆解 30+ 对标账号与 100+ 爆款样本，搭建竞品分析模型并落地「内容矩阵 + 标准化生产」流程，单篇制作周期缩短 50%、产能翻倍；结合互动裂变机制推动总浏览量环比提升 216%，双月粉丝累计增长 218%。",
      },
      {
        title: "5,000+ 人私域社群精细化运营",
        description:
          "针对 5,000+ 用户求职社群开展用户分层与痛点拆解，设计「经验交换 + 内推激励」互助机制，推动社群由单向通知转向高活跃互助社区，新增用户翻倍并稳定承接 10 倍以上流量峰值。",
      },
    ],
  },
  sparklab: {
    company: "SparkLab",
    role: "开发者关系",
    summary: "对接 30+ 独立开发者，负责开发者网络搭建、内部研究合集撰写与线下 Hacker House 组织。",
    cases: [
      {
        title: "独立开发者生态连接与产研沉淀",
        description:
          "在 AI 产品孵化器体系（训练营—黑客松—孵化器）中担任开发者关系，搭建开发者关系网络台账，对接 30+ 独立开发者与早期 AI 创作者，并负责幕后内部研究合集的整理与撰写。",
      },
      {
        title: "线下 Hacker House 驻地统筹与执行",
        description:
          "参与上海 Hacker House 驻地运营、核心开发者定向邀约与线下活动现场执行，打通技术交流、项目打磨与合作匹配的驻地协作闭环。",
      },
    ],
  },
} as const;

export function generateStaticParams() {
  return Object.keys(experiences).map((slug) => ({ slug }));
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = experiences[slug as keyof typeof experiences];
  if (!experience) notFound();

  return (
    <main className={styles.page}>
      <Link href="/about#Work%20Experience" className={styles.back}>
        ← 返回工作经历
      </Link>
      <header className={styles.hero}>
        <span className={styles.eyebrow}>WORK EXPERIENCE</span>
        <h1>{experience.company}</h1>
        <p className={styles.role}>{experience.role}</p>
        <p className={styles.summary}>{experience.summary}</p>
      </header>
      <section className={styles.cases} aria-label="代表经历">
        {experience.cases.map((item, index) => (
          <article className={styles.case} key={item.title}>
            <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
