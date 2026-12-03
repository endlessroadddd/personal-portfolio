import { Meta, Schema } from "@once-ui-system/core";
import type { Metadata } from "next";
import { SztuPageContent } from "@/components/sztu/SztuPageContent";
import { about, baseURL, person } from "@/resources";

const PAGE_TITLE = "SZTU 链协 · 创始人 – Faelan";
const PAGE_DESC =
  "从 0-1 创立深圳技术大学区块链协会，围绕教育、技术与行业研究搭建 Web3 生态，负责组织架构建设、用户增长、品牌运营、商务拓展及项目管理。";
const PAGE_PATH = "/work/sztu-blockchain";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = Meta.generate({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    baseURL: baseURL,
    image: "/images/about/sztu-blockchain.jpg",
    path: PAGE_PATH,
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function SztuBlockchainPage() {
  return (
    <SztuPageContent>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={PAGE_PATH}
        title={PAGE_TITLE}
        description={PAGE_DESC}
        image={`${baseURL}/images/about/sztu-blockchain.jpg`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
    </SztuPageContent>
  );
}
