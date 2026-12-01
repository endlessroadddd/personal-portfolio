"use client";

import Link from "next/link";
import { Avatar } from "@once-ui-system/core";
import { formatDate } from "@/utils/formatDate";
import { person } from "@/resources";
import styles from "./Post.module.scss";

interface PostProps {
  post: {
    slug: string;
    metadata: { title: string; publishedAt: string; image?: string; tag?: string };
  };
  thumbnail: boolean;
  direction?: "row" | "column";
}

export default function Post({ post, thumbnail, direction }: PostProps) {
  const isRow = direction !== "column" && Boolean(post.metadata.image && thumbnail);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`${styles.postCard} ${isRow ? styles.postRow : ""}`}
    >
      {post.metadata.image && thumbnail && (
        <div className={styles.thumbWrap}>
          <img
            src={post.metadata.image}
            alt={`Thumbnail of ${post.metadata.title}`}
            className={styles.thumbImg}
          />
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.metaRow}>
          <span className={styles.author}>
            <Avatar src={person.avatar} size="xs" aria-label={person.name} />
            <span>{person.name}</span>
          </span>
          <span className={styles.date}>{formatDate(post.metadata.publishedAt, false)}</span>
        </div>

        <h3 className={styles.title}>{post.metadata.title}</h3>

        <div className={styles.footerRow}>
          {post.metadata.tag && <span className={styles.tag}>{post.metadata.tag}</span>}
          <span className={styles.readMore}>Read article -&gt;</span>
        </div>
      </div>
    </Link>
  );
}
