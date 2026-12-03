"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/LocaleContext";
import { person } from "@/resources";
import styles from "./Header.module.scss";

interface RailItem {
  href: string;
  matchPrefix: string;
  label: string;
  shortLabel: { zh: string; en: string };
}

const navItems: RailItem[] = [
  { href: "/", matchPrefix: "/", label: "HOME", shortLabel: { zh: "Home", en: "Home" } },
  { href: "/about", matchPrefix: "/about", label: "ABOUT", shortLabel: { zh: "About", en: "About" } },
  {
    href: "/about#Work%20Experience",
    matchPrefix: "#exp",
    label: "EXP",
    shortLabel: { zh: "工作经历", en: "Exp" },
  },
  {
    href: "/hackathons",
    matchPrefix: "/hackathons",
    label: "AWARDS",
    shortLabel: { zh: "比赛", en: "Awards" },
  },
  { href: "/blog", matchPrefix: "/blog", label: "BLOG", shortLabel: { zh: "Blog", en: "Blog" } },
];

export const Header = () => {
  const pathname = usePathname() ?? "/";
  const { locale } = useLocale();
  const currentYear = new Date().getFullYear();
  const initial = (person.firstName?.[0] || "F").toUpperCase();

  // Full-bleed dark cinematic homepage manages its own header
  if (pathname === "/") {
    return null;
  }

  const isActive = (matchPrefix: string) => {
    if (matchPrefix === "/") return pathname === "/";
    if (matchPrefix.startsWith("#")) return false;
    return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
  };

  return (
    <>
      <aside className={styles.rail} aria-label="Primary section navigation">
        <Link href="/" className={styles.mark} aria-label={`${person.name} Home`}>
          {initial}
        </Link>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.railLink} ${isActive(item.matchPrefix) ? styles.active : ""}`}
            >
              <span className={styles.dot} aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <Link href="/" className={styles.railFoot} title="Back to Home">
          {currentYear}
        </Link>
      </aside>

      <nav className={styles.mobileDock} aria-label="Mobile section navigation">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.mobileLink} ${isActive(item.matchPrefix) ? styles.mobileActive : ""}`}
          >
            {item.shortLabel[locale]}
          </Link>
        ))}
      </nav>
    </>
  );
};
