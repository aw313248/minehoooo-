"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/* 消失的畢業典禮：20 張精選，丟帽子大合照開場，其餘大致照當天順序
   一列一張＝滿版；其餘兩張或三張一列，全部維持 3:2 原比例不裁切 */
const ROWS: number[][] = [
  [1], [2], [3,4,5], [6,7], [8], [9,10,11], [12,13], [14], [15,16], [17], [18,19], [20],
];

/* 預設只露這 7 張（約兩個畫面），按「看全部」才展開整組 */
const PREVIEW: number[][] = [[1], [14, 17], [2, 8, 12, 20]];

const COUNT = ROWS.flat().length;
const src = (n: number) => `/photo/vanished-graduation/vg-${String(n).padStart(2, "0")}.jpg`;

export default function VanishedGraduation({
  renderLightbox,
}: {
  renderLightbox: (p: {
    src: string; idx: number; total: number;
    hasPrev: boolean; hasNext: boolean;
    onClose: () => void; onPrev: () => void; onNext: () => void;
  }) => React.ReactNode;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  function toggle() {
    // 收起時頁面會突然變短，先把畫面帶回標題
    if (all) topRef.current?.scrollIntoView({ block: "start" });
    setAll(!all);
  }

  return (
    <>
      {open !== null && renderLightbox({
        src: src(open + 1), idx: open, total: COUNT,
        hasPrev: open > 0, hasNext: open < COUNT - 1,
        onClose: () => setOpen(null),
        onPrev: () => setOpen(o => (o !== null && o > 0 ? o - 1 : o)),
        onNext: () => setOpen(o => (o !== null && o < COUNT - 1 ? o + 1 : o)),
      })}

      <div ref={topRef} className="px-4 md:px-14 py-16 border-t" style={{ borderColor: "var(--border)", background: "#000" }}>
        <div className="mb-8">
          <p className="font-mono-label text-[8px] tracking-[0.42em] mb-2" style={{ color: "rgba(255,225,140,0.75)" }}>SELECTED SET</p>
          <h2 className="font-display leading-none" style={{ fontSize: "clamp(1.8rem, 4.2vw, 3.6rem)", color: "var(--text)" }}>
            消失的畢業典禮
          </h2>
          <p className="font-mono-label text-[9px] tracking-[0.28em] mt-2" style={{ color: "var(--text-3)" }}>
            EVENT PHOTOGRAPHY · {COUNT} SELECTS
          </p>
        </div>

        <div className={all ? "vg-set" : "vg-set vg-short"}>
          {(all ? ROWS : PREVIEW).map((row, r) => (
            <div key={`${all}-${r}`} className={`vg-row vg-row-${row.length}`}>
              {row.map(n => (
                <button key={n} type="button" className="vg-item" onClick={() => setOpen(n - 1)}
                  aria-label={`放大第 ${n} 張`}>
                  <Image src={src(n)} alt={`消失的畢業典禮 ${n}`} width={2000} height={1333}
                    sizes={`(max-width: 767px) ${row.length === 1 || (!all && row.length === 2) ? "100vw" : "50vw"}, ${Math.round(100 / row.length)}vw`}
                    className="w-full h-auto block" />
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <button type="button" onClick={toggle} aria-expanded={all} className="vg-more">
            {all ? "收起" : `看全部 ${COUNT} 張`}
          </button>
        </div>

        <style>{`
          .vg-set { display: grid; gap: 8px; }
          .vg-row { display: grid; gap: 8px; }
          .vg-row-2 { grid-template-columns: 1fr 1fr; }
          .vg-row-3 { grid-template-columns: 1fr 1fr; }
          .vg-row-3 .vg-item:first-child { grid-column: 1 / -1; }
          .vg-row-4 { grid-template-columns: 1fr 1fr; }
          .vg-more { padding: 12px 24px; border-radius: 999px; font-size: 13px; letter-spacing: 0.08em; color: var(--text);
            background: rgba(255,255,255,0.08); border: 1px solid var(--white-soft); cursor: pointer; transition: background .2s ease; }
          .vg-more:hover { background: rgba(255,255,255,0.18); }
          .vg-more:focus-visible { outline: 2px solid var(--white-primary); outline-offset: 2px; }
          .vg-item { display: block; padding: 0; border: 0; background: none; overflow: hidden; border-radius: 10px; cursor: zoom-in; }
          .vg-item:focus-visible { outline: 2px solid var(--white-primary); outline-offset: 2px; }
          @media (max-width: 767px) { .vg-short .vg-row-2 { grid-template-columns: 1fr; } }
          @media (min-width: 768px) {
            .vg-set, .vg-row { gap: 14px; }
            .vg-row-4 { grid-template-columns: repeat(4, 1fr); }
            .vg-row-3 { grid-template-columns: 1fr 1fr 1fr; }
            .vg-row-3 .vg-item:first-child { grid-column: auto; }
            .vg-item { border-radius: 14px; }
          }
        `}</style>
      </div>
    </>
  );
}
