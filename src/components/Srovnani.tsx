"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import Photo from "@/components/Photo";
import { alt } from "@/data/fotky";
import type { PromenaPosuvna, Vyrez } from "@/data/promeny";

/** Kde dělicí čára stojí v klidu: kolik procent šířky patří fotce „Před" (zleva). */
const KLID = 50;

type Ramec = readonly [w: number, h: number];

/**
 * Posuvník před/po: jeden rám, v něm obě fotky téhož místa na sobě. Vlevo od dělicí čáry je vidět
 * „Před", vpravo „Po"; čárou se táhne myší nebo prstem kdekoli v rámu. Z klávesnice se ovládá
 * knoflík na čáře (role="slider": šipky po 2 %, PageUp / PageDown po 10 %, Home a End na kraj);
 * čtečkám říká, kolik je vidět z které fotky.
 *
 * Fotky na sebe sedí díky výřezům z promeny.ts: obě leží ve stejném „plátně" 4 : 3, které rám
 * vyplní jako object-fit: cover (globals.css, jednotky cqw/cqh), takže si sednou v rámu
 * jakéhokoli tvaru. Bez JavaScriptu zůstává čára uprostřed.
 *
 * `uvod`: jen v úvodu stránky — po načtení je vidět celá fotka „Před" a hotová zahrada přes ni
 * přejede zprava do poloviny (jeden pohyb; při omezeném pohybu stojí čára rovnou uprostřed).
 * `ramec` / `tablet` / `telefon`: rozměr rámu v px, jen pro atribut sizes.
 */
export default function Srovnani({
  promena,
  ramec,
  tablet,
  telefon = [342, 257],
  className,
  priority = false,
  uvod = false,
}: {
  promena: PromenaPosuvna;
  ramec: Ramec;
  tablet?: Ramec;
  telefon?: Ramec;
  className?: string;
  priority?: boolean;
  uvod?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const knoflik = useRef<HTMLSpanElement>(null);
  const pos = useRef(KLID);
  const tween = useRef(0);
  const tah = useRef<{ x: number; y: number; pos: number; dotyk: boolean } | null>(null);

  const nastav = (p: number) => {
    const el = root.current;
    const k = knoflik.current;
    if (!el || !k) return;
    const v = Math.max(0, Math.min(100, p));
    pos.current = v;
    el.style.setProperty("--pos", `${v}%`);
    el.dataset.side = v < 8 ? "po" : v > 92 ? "pred" : "obe";
    k.setAttribute("aria-valuenow", String(Math.round(v)));
    k.setAttribute("aria-valuetext", popis(v));
  };

  /** Plynule dojede na `cil` (procenta); jakýkoli zásah návštěvníka pohyb zruší. */
  const dojed = (cil: number, trva: number, odklad = 0) => {
    cancelAnimationFrame(tween.current);
    const z = pos.current;
    const zacatek = performance.now() + odklad;
    const krok = (ted: number) => {
      const t = Math.max(0, Math.min(1, (ted - zacatek) / trva));
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      nastav(z + (cil - z) * e);
      if (t < 1) tween.current = requestAnimationFrame(krok);
    };
    tween.current = requestAnimationFrame(krok);
  };

  // úvod: celá fotka „Před", pak hotová zahrada přejede zprava do klidové polohy
  useEffect(() => {
    const el = root.current;
    if (!el || !uvod) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    nastav(100);
    el.dataset.ready = "";
    let zruseno = false;
    // obě fotky se ukážou naráz (data-spolu); přejezd začne, až jsou vidět
    const fotky = Array.from(el.querySelectorAll<HTMLImageElement>(".srovnani__platno img"));
    const nacteno = Promise.all(fotky.map((f) => (f.decode ? f.decode().catch(() => undefined) : undefined)));
    const cekani = new Promise((ok) => window.setTimeout(ok, 8000));
    Promise.race([nacteno, cekani]).then(() => {
      if (zruseno || tah.current || pos.current !== 100) return;
      dojed(KLID, 1400, 700);
    });
    return () => {
      zruseno = true;
      cancelAnimationFrame(tween.current);
    };
    // jednou po připojení
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zMista = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  };
  const dolu = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    cancelAnimationFrame(tween.current);
    const dotyk = e.pointerType === "touch";
    tah.current = { x: e.clientX, y: e.clientY, pos: pos.current, dotyk };
    e.currentTarget.classList.add("is-dragging");
    // myš: čára skočí pod ukazatel. Prst: čára se posouvá o tolik, o kolik se posune prst —
    // dotyk, kterým člověk stránku jen roluje, s ní tak necukne.
    if (!dotyk) nastav(zMista(e));
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ukazatel už není aktivní: tah doběhne i bez zachycení
    }
  };
  const pohyb = (e: ReactPointerEvent<HTMLDivElement>) => {
    const t = tah.current;
    if (!t) return;
    if (!t.dotyk) return nastav(zMista(e));
    const sirka = e.currentTarget.getBoundingClientRect().width;
    nastav(t.pos + ((e.clientX - t.x) / sirka) * 100);
  };
  const konec = (e: ReactPointerEvent<HTMLDivElement>) => {
    const t = tah.current;
    tah.current = null;
    e.currentTarget.classList.remove("is-dragging");
    // ťuknutí prstem (bez tažení): čára dojede pod prst
    if (!t?.dotyk || e.type !== "pointerup") return;
    if (Math.abs(e.clientX - t.x) > 6 || Math.abs(e.clientY - t.y) > 6) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) nastav(zMista(e));
    else dojed(zMista(e), 320);
  };

  const klavesa = (e: ReactKeyboardEvent<HTMLSpanElement>) => {
    const kroky: Record<string, number> = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10 };
    let cil: number;
    if (e.key in kroky) cil = Math.round(pos.current) + kroky[e.key];
    else if (e.key === "Home") cil = 0;
    else if (e.key === "End") cil = 100;
    else return;
    e.preventDefault();
    cancelAnimationFrame(tween.current);
    nastav(cil);
  };

  const { pred, po } = promena.vyrez;
  const stred = promena.stred ?? [0.5, 0.5];
  // potřebná šířka zdroje: plátno vyplní rám (cover) a fotka je 1 / w plátna
  const potreba = (r: Ramec, v: Vyrez) => Math.ceil(Math.max(r[0], (r[1] * 4) / 3) / v[2] / 20) * 20;
  const sizes = (v: Vyrez) =>
    `(min-width: 1024px) ${potreba(ramec, v)}px, (min-width: 640px) ${potreba(tablet ?? ramec, v)}px, ${potreba(telefon, v)}px`;
  const vyrez = (v: Vyrez) => ({ "--vx": v[0], "--vy": v[1], "--vw": v[2] }) as CSSProperties;

  return (
    <div
      ref={root}
      className={className ? `srovnani ${className}` : "srovnani"}
      data-side="obe"
      data-spolu=""
      data-uvod={uvod ? "" : undefined}
      style={{ "--fx": stred[0], "--fy": stred[1] } as CSSProperties}
      onPointerDown={dolu}
      onPointerMove={pohyb}
      onPointerUp={konec}
      onPointerCancel={konec}
    >
      <div className="srovnani__vrstva">
        <div className="srovnani__platno" style={vyrez(po)}>
          <Photo name={promena.po} alt={alt(promena.po)} sizes={sizes(po)} priority={priority} />
        </div>
      </div>
      <div className="srovnani__vrstva srovnani__vrstva--pred">
        <div className="srovnani__platno" style={vyrez(pred)}>
          <Photo name={promena.pred} alt={alt(promena.pred)} sizes={sizes(pred)} priority={priority} />
        </div>
      </div>
      <div className="srovnani__delic">
        <span className="srovnani__stitek srovnani__stitek--pred" aria-hidden="true">
          <span>Před</span>
        </span>
        <span
          ref={knoflik}
          className="srovnani__knoflik"
          role="slider"
          tabIndex={0}
          aria-label={`Porovnat fotky před a po: ${promena.nazev}`}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={KLID}
          aria-valuetext={popis(KLID)}
          onKeyDown={klavesa}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M7 5 2 10l5 5M13 5l5 5-5 5" />
          </svg>
        </span>
        <span className="srovnani__stitek srovnani__stitek--po" aria-hidden="true">
          <span>Po</span>
        </span>
      </div>
    </div>
  );
}

function popis(v: number): string {
  if (v > 92) return "Jen fotka před";
  if (v < 8) return "Jen fotka po";
  const n = Math.round(v);
  return `Fotka před ${n} %, fotka po ${100 - n} %`;
}
