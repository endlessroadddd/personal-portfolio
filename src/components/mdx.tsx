import { MDXRemote, MDXRemoteProps } from "next-mdx-remote/rsc";
import React, { ReactNode } from "react";
import { slugify as transliterate } from "transliteration";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import blogStyles from "@/components/blog/blog.module.scss";
import { LightboxMedia } from "@/components/hackathons/LightboxMedia";

import {
  Heading,
  HeadingLink,
  Text,
  InlineCode,
  MediaProps,
  Accordion,
  AccordionGroup,
  Table,
  Feedback,
  Button,
  Card,
  Grid,
  Row,
  Column,
  Icon,
  Media,
  SmartLink,
  Line,
} from "@once-ui-system/core";
import { CodeBlock } from "@once-ui-system/core/code";

type CustomLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

function CustomLink({ href, children, ...props }: CustomLinkProps) {
  if (href.startsWith("/")) {
    return (
      <SmartLink href={href} {...props}>
        {children}
      </SmartLink>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function createImage({ alt, src, ...props }: MediaProps & { src: string }) {
  if (!src) {
    return null;
  }

  return (
    <LightboxMedia
      src={src}
      alt={alt || ""}
      label={alt || ""}
      frameClassName={blogStyles.inlineDiagramFrame}
      imgClassName={blogStyles.inlineDiagramImg}
      {...(props as object)}
    />
  );
}

function Diagram({
  src,
  alt,
  label,
  theme = "paper",
}: {
  src: string;
  alt: string;
  label?: string;
  theme?: "paper" | "dark";
}) {
  return (
    <LightboxMedia
      src={src}
      alt={alt}
      label={label ?? alt}
      frameClassName={`${blogStyles.inlineDiagramFrame} ${theme === "dark" ? blogStyles.inlineDiagramDark : ""}`}
      imgClassName={blogStyles.inlineDiagramImg}
    />
  );
}

function LedgerTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className={blogStyles.ledgerWrap}>
      <table className={blogStyles.ledgerTable}>
        <thead>
          <tr>
            {headers.map((head) => (
              <th key={head}>{head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={`${row[0] ?? "r"}-${rIdx}`}>
              {row.map((cell, cIdx) => (
                <td key={`${rIdx}-${cIdx}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function slugify(str: string): string {
  const plain = typeof str === "string" ? str : String(str ?? "");
  const strWithAnd = plain.replace(/&/g, " and ");
  return transliterate(strWithAnd, {
    lowercase: true,
    separator: "-",
  }).replace(/\-\-+/g, "-");
}

function createHeading(as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  const CustomHeading = ({
    children,
  }: {
    children?: ReactNode;
  }) => {
    const id = slugify(typeof children === "string" ? children : "");
    const Tag = as;
    return <Tag id={id || undefined}>{children}</Tag>;
  };

  CustomHeading.displayName = `${as}`;
  return CustomHeading;
}

function createInlineCode({ children }: { children: ReactNode }) {
  return <InlineCode>{children}</InlineCode>;
}

function createCodeBlock(props: any) {
  if (props.children && props.children.props && props.children.props.className) {
    const { className, children } = props.children.props;
    const language = className.replace("language-", "");
    const label = language.charAt(0).toUpperCase() + language.slice(1);

    return (
      <CodeBlock
        marginTop="8"
        marginBottom="16"
        codes={[
          {
            code: children,
            language,
            label,
          },
        ]}
        copyButton={true}
      />
    );
  }

  return <pre {...props} />;
}

const components = {
  h1: createHeading("h1") as any,
  h2: createHeading("h2") as any,
  h3: createHeading("h3") as any,
  h4: createHeading("h4") as any,
  h5: createHeading("h5") as any,
  h6: createHeading("h6") as any,
  img: createImage as any,
  a: CustomLink as any,
  code: createInlineCode as any,
  pre: createCodeBlock as any,
  Diagram,
  LedgerTable,
  Heading,
  HeadingLink,
  Text,
  CodeBlock,
  InlineCode,
  Accordion,
  AccordionGroup,
  Table,
  Feedback,
  Button,
  Card,
  Grid,
  Row,
  Column,
  Icon,
  Media,
  SmartLink,
  Line,
};

type CustomMDXProps = MDXRemoteProps & {
  components?: typeof components;
};

export function CustomMDX(props: CustomMDXProps) {
  return (
    <MDXRemote
      options={{
        blockJS: false,
        mdxOptions: {
          remarkPlugins: [[remarkMath, { singleDollarTextMath: false }]],
          rehypePlugins: [rehypeKatex],
        },
      }}
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
