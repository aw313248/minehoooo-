import Link from "next/link";
import styles from "./InnerPageNav.module.css";

export default function InnerPageNav({ active }: { active: "works" | "notes" }) {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="作品集導覽">
        <Link href="/" className={styles.brand} aria-label="MINEH4O 首頁">
          <svg viewBox="0 0 256 256" aria-hidden="true">
            <path d="M128 192v64H64.5L32 223 0 192v-64h64ZM256 192v64h-63.5L160 223l-32-31v-64h64ZM128 64v64H64.5L32 95 0 64V0h64ZM256 64v64h-63.5L160 95l-32-31V0h64Z" fill="currentColor" />
          </svg>
          MINEH4O
        </Link>
        <div className={styles.links}>
          <Link href="/works" aria-current={active === "works" ? "page" : undefined}>WORKS</Link>
          <Link href="/field-notes" aria-current={active === "notes" ? "page" : undefined}>NOTES</Link>
        </div>
        <Link href="/?section=contact" className={styles.contact}>LET&apos;S WORK <span aria-hidden>↗</span></Link>
      </nav>
    </header>
  );
}
