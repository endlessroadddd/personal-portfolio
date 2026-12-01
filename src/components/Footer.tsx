"use client";

import { usePathname } from "next/navigation";
import { person } from "@/resources";
import { SocialLinks } from "@/components/SocialLinks";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const pathname = usePathname() ?? "/";
  const currentYear = new Date().getFullYear();

  // Full-bleed cinematic homepage includes its own subtle footer bar
  if (pathname === "/") {
    return null;
  }

  return (
    <footer className={`${styles.footer} ${styles.compact}`}>
      <div className={styles.bottomBar}>
        <div className={styles.meta}>
          <span>© {currentYear}</span>
          <span className={styles.sep}>/</span>
          <strong>{person.name}</strong>
        </div>

        <div className={styles.socials}>
          <SocialLinks variant="footer" />
        </div>
      </div>
    </footer>
  );
};
