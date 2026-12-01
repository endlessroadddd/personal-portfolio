"use client";

import Link from "next/link";
import { AvatarGroup, Carousel } from "@once-ui-system/core";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  /** Whether the project has a case study page to link to. */
  hasContent: boolean;
  description: string;
  avatars: { src: string; "aria-label"?: string }[];
  link: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  hasContent,
  description,
  avatars,
  link,
}) => {
  return (
    <article className={styles.card}>
      <div className={styles.carouselFrame}>
        <Carousel
          sizes="(max-width: 960px) 100vw, 960px"
          items={images.map((image) => ({
            slide: image,
            alt: title,
          }))}
        />
      </div>

      <div className={styles.body}>
        <div className={styles.leftCol}>
          {title &&
            (hasContent ? (
              <Link href={href} className={styles.titleLink}>
                <h2>{title}</h2>
              </Link>
            ) : (
              <h2 className={styles.titleText}>{title}</h2>
            ))}
          {avatars?.length > 0 && (
            <div className={styles.avatarRow}>
              <AvatarGroup avatars={avatars} size="m" reverse />
            </div>
          )}
        </div>

        <div className={styles.rightCol}>
          {description?.trim() && <p className={styles.description}>{description}</p>}

          <div className={styles.actions}>
            {hasContent && (
              <Link href={href} className="b-violet-pill">
                <span>Read case study</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            )}
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="b-ghost-pill"
              >
                <span>View project</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
