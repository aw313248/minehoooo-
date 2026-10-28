"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollUnlock from "@/components/ScrollUnlock";
import { fieldNotes, type NoteCategory } from "@/data/fieldNotes";
import HiggsfieldRef from "@/components/HiggsfieldRef";
import InnerPageNav from "@/components/InnerPageNav";
import { useEffect } from "react";

// 兩個入口：AI 工具 ／ 旅遊（Kino 拍片與旅行筆記都算旅遊）
const GROUPS: { key: "ALL" | "AI" | "TRAVEL"; label: string; cats: NoteCategory[] }[] = [
  { key: "ALL",    label: "全部", cats: [] },
  { key: "AI",     label: "AI",   cats: ["AI", "COLOR", "GEAR"] },
  { key: "TRAVEL", label: "旅遊", cats: ["KINO", "TRAVEL", "STREET"] },
];

export default function FieldNotesIndex() {
  const [active, setActive] = useState<"ALL" | "AI" | "TRAVEL">("ALL");
  const [views, setViews] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    fetch(`/api/views?slugs=${fieldNotes.map(n => n.slug).join(",")}`)
      .then(r => r.json())
      .then(d => { if (d.views) setViews(d.views); })
      .catch(() => {});
  }, []);

  const sorted = [...fieldNotes].sort((a, b) => b.date.localeCompare(a.date));

  const activeGroup = GROUPS.find((g) => g.key === active);
  const visible =
    active === "ALL"
      ? sorted
      : sorted.filter((n) => activeGroup?.cats.includes(n.category));

  const hasActive = fieldNotes.length > 0;

  return (
    <main className="fn-root">
      <ScrollUnlock />

      <InnerPageNav active="notes" />

      <div className="fn-body">
        {/* ── Masthead ── */}
        <div className="fn-masthead">
          <p className="fn-eyebrow">06 — Field Notes</p>
          <h1 className="fn-h1">FIELD NOTES<span>現場筆記</span></h1>
          <p className="fn-sub">
            Oscar 的影像工作筆記，Kino 設定、電影感色調、AI 工具、街拍思維——
            <br />
            從拿起相機到輸出的完整過程
          </p>
        </div>

        {/* ── Category tabs ── */}
        {hasActive && (
          <div className="fn-tabs-wrap" role="tablist" aria-label="文章分類">
            {GROUPS.map((cat) => {
              const count =
                cat.key === "ALL"
                  ? fieldNotes.length
                  : fieldNotes.filter((n) => cat.cats.includes(n.category)).length;
              if (cat.key !== "ALL" && count === 0) return null;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={active === cat.key}
                  onClick={() => setActive(cat.key)}
                  className="fn-tab"
                  data-active={active === cat.key}
                >
                  {cat.label}
                  <span className="fn-tab-count">{count}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ── Article list ── */}
        <div className="fn-list">
          {visible.length === 0 && (
            <p className="fn-empty">這個分類的筆記還在路上，敬請期待</p>
          )}

          {visible.map((note, i) => (
            <Link
              key={note.slug}
              href={`/field-notes/${note.slug}`}
              className="fn-card"
              style={{ animationDelay: `${0.05 + i * 0.06}s` }}
            >
              {/* Image */}
              <div className="fn-card-img">
                {note.heroImage ? (
                  <Image
                    src={note.heroImage}
                    alt={note.title}
                    fill
                    className="object-cover fn-img"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 720px"
                    priority={i === 0}
                  />
                ) : (
                  <div className="fn-img-placeholder">{note.categoryLabel}</div>
                )}
                {/* Category overlay */}
                <span className="fn-card-cat">{note.categoryLabel}</span>
              </div>

              {/* Meta */}
              <div className="fn-card-body">
                <div className="fn-card-meta">
                  <span className="fn-card-date">{note.date}</span>
                  <span className="fn-card-sep" aria-hidden>·</span>
                  <span className="fn-card-time">{note.readingTime} min</span>
                  {views && typeof views[note.slug] === "number" && (
                    <>
                      <span className="fn-card-sep" aria-hidden>·</span>
                      <span className="fn-card-views">{views[note.slug].toLocaleString()} views</span>
                    </>
                  )}
                  {note.tool && (
                    <>
                      <span className="fn-card-sep" aria-hidden>·</span>
                      <span className="fn-card-tool">{note.tool}</span>
                    </>
                  )}
                </div>
                <h2 className="fn-card-title">{note.title}</h2>
                {note.subtitle && (
                  <p className="fn-card-subtitle">{note.subtitle}</p>
                )}
                <p className="fn-card-excerpt">{note.excerpt}</p>
                <span className="fn-card-read">閱讀筆記 <span aria-hidden>↗</span></span>
              </div>
            </Link>
          ))}
        </div>

        <div className="fn-referral"><HiggsfieldRef variant="banner" /></div>

        {/* ── Back CTA ── */}
        <div className="fn-footer">
          <Link href="/" className="fn-footer-back">
            ← 回到 MINEH4O 作品集
          </Link>
          <a href="https://www.instagram.com/minehoooo.arw/" target="_blank" rel="noopener noreferrer" className="fn-footer-back">@minehoooo.arw ↗</a>
        </div>
      </div>

      <style>{`
        body:has(.fn-root) { overflow: visible !important; }
        .fn-root { min-height: 100dvh; background: #050505; color: #f5f5f7; }
        .fn-body { max-width: 1440px; margin: 0 auto; padding: 62px clamp(20px, 4vw, 64px) 64px; }
        .fn-masthead { position: relative; padding-bottom: 44px; }
        .fn-eyebrow, .fn-card-meta, .fn-card-cat, .fn-card-read, .fn-footer-back { font-family: var(--font-space-mono), monospace; }
        .fn-eyebrow { margin: 0 0 22px; font-size: 10px; letter-spacing: .28em; text-transform: uppercase; color: #a1a1a6; }
        .fn-h1 { display: flex; align-items: baseline; gap: 28px; font-family: var(--font-bebas), Impact, sans-serif; font-size: clamp(74px, 11.6vw, 168px); line-height: .94; letter-spacing: -.015em; font-weight: 400; margin: 0 0 26px; }
        .fn-h1 span { font-family: var(--font-geist-sans), 'PingFang TC', sans-serif; font-size: clamp(18px, 2vw, 28px); letter-spacing: -.03em; font-weight: 500; }
        .fn-sub { max-width: 640px; color: #a1a1a6; font-size: 15px; line-height: 1.85; margin: 0; }
        .fn-tabs-wrap { display: flex; gap: 8px; padding: 0 0 28px; margin-bottom: 32px; }
        .fn-tab { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 11px 20px; background: #ffffff08; border: 1px solid transparent; border-radius: 999px; color: #b8b6b1; font-size: 12px; cursor: pointer; transition: background .2s, color .2s; }
        .fn-tab[data-active="true"] { color: #050505; background: #f2f0ea; }
        .fn-tab:hover { color: #fff; background: #ffffff18; }
        .fn-tab[data-active="true"]:hover { color: #050505; background: #fff; }
        .fn-tab-count { font-family: var(--font-space-mono), monospace; font-size: 10px; opacity: .7; }
        .fn-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; row-gap: 72px; }
        .fn-card { min-width: 0; display: flex; flex-direction: column; text-decoration: none; background: #ffffff04; border-radius: 28px; padding: 18px; transition: background .2s; }
        .fn-card:hover { background: #ffffff08; }
        .fn-card:first-child { grid-column: 1 / -1; display: grid; grid-template-columns: 1.25fr 1fr; gap: clamp(28px, 5vw, 72px); padding: 24px; border-radius: 32px; }
        .fn-card-img { position: relative; aspect-ratio: 16 / 10; background: #151517; overflow: hidden; border-radius: 22px; }
        .fn-card:first-child .fn-card-img { aspect-ratio: 4 / 3; }
        .fn-img { transition: transform .65s cubic-bezier(.16,1,.3,1); }
        .fn-card-cat { position: absolute; top: 16px; left: 16px; padding: 8px 12px; border-radius: 999px; background: #050505a6; backdrop-filter: blur(12px); font-size: 9px; letter-spacing: .12em; color: #f5f5f7; }
        .fn-img-placeholder { display: grid; place-items: center; height: 100%; color: #a1a1a6; }
        .fn-card-body { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: 24px 6px 6px; }
        .fn-card:first-child .fn-card-body { justify-content: center; padding: 20px 0; }
        .fn-card-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: #a1a1a6; font-size: 10px; letter-spacing: .08em; }
        .fn-card-sep { color: #77777b; }
        .fn-card-tool { background: #ffffff0a; border-radius: 999px; padding: 4px 8px; }
        .fn-card-title { font-family: var(--font-geist-sans), 'PingFang TC', sans-serif; font-size: clamp(22px, 2.4vw, 32px); line-height: 1.45; letter-spacing: -.03em; font-weight: 500; color: #f5f5f7; margin: 0; text-wrap: balance; }
        .fn-card:first-child .fn-card-title { font-size: clamp(30px, 3.15vw, 44px); line-height: 1.4; }
        .fn-card-subtitle { font-size: 14px; color: #bebec2; line-height: 1.75; margin: 0; }
        .fn-card-excerpt { font-size: 14px; color: #a1a1a6; line-height: 1.85; margin: 0; }
        .fn-card-read { display: inline-flex; gap: 24px; align-items: center; min-height: 44px; padding: 12px 16px; margin-top: 6px; border-radius: 999px; background: #ffffff0a; color: #f5f5f7; font-size: 11px; letter-spacing: .08em; }
        .fn-card-read span { transition: transform .2s; }
        @media (hover: hover) { .fn-card:hover .fn-img { transform: scale(1.015); } .fn-card:hover .fn-card-read span { transform: translate(2px,-2px); } }
        .fn-empty { padding: 40px 0; color: #a1a1a6; }
        .fn-referral { margin-top: 64px; }
        .fn-footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 24px; margin-top: 36px; border-top: 1px solid #ffffff24; padding-top: 32px; }
        .fn-footer-back { display: inline-flex; min-height: 44px; align-items: center; padding: 12px 16px; border-radius: 999px; background: #ffffff06; text-decoration: none; color: #d1d1d6; font-size: 11px; letter-spacing: .08em; }
        .fn-root a:focus-visible, .fn-root button:focus-visible { outline: 2px solid #f2f0ea; outline-offset: 6px; }
        @media(max-width: 760px) {
          .fn-body { padding-top: 44px; }
          .fn-h1 { flex-direction: column; align-items: flex-start; gap: 18px; font-size: clamp(64px, 14vw, 108px); }
          .fn-h1 span { font-size: 24px; }
          .fn-masthead { padding-bottom: 30px; }
          .fn-list { gap: 52px 28px; }
          .fn-card, .fn-card:first-child { padding: 16px; border-radius: 28px; }
          .fn-card:first-child { grid-template-columns: 1fr; gap: 0; }
          .fn-card:first-child .fn-card-img { aspect-ratio: 16 / 10; }
          .fn-card:first-child .fn-card-body { padding-top: 24px; }
          .fn-card:first-child .fn-card-title { font-size: 30px; }
        }
        @media(max-width: 540px) {
          .fn-list { grid-template-columns: 1fr; }
          .fn-card:first-child .fn-card-title { font-size: 28px; }
          .fn-card-title { font-size: 24px; }
          .fn-sub { font-size: 14px; }
          .fn-card-img { aspect-ratio: 16 / 10; }
        }
        @media(prefers-reduced-motion: reduce) { .fn-root *, .fn-root *::before, .fn-root *::after { animation: none !important; transition: none !important; } .fn-card:hover .fn-img, .fn-card:hover .fn-card-read span { transform: none; } }
      `}</style>
    </main>
  );
}
