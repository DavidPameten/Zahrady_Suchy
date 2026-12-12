"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Photo, { type PhotoName } from "@/components/Photo";
import { alt } from "@/data/fotky";
import { KATEGORIE } from "@/data/galerie";

const VSECHNY = KATEGORIE.flatMap((k) => k.fotky);

/**
 * Fotogalerie: tři sekce kategorií, v každé stejně velké dlaždice v plných řadách — první a třetí
 * sekce ve třech sloupcích, prostřední ve čtyřech (sousední sekce tak nevypadají stejně). Na
 * počítači je každá sekce dvě obrazovky a pět řad si výšku rozdělí; na telefonu jsou dva sloupce
 * a dlaždice 3 : 2 (lichá poslední fotka jde přes oba).
 * Náhled přes celou obrazovku je nativní <dialog>: showModal() dává focus trap i zavření
 * Escapem, šipky a tah prstem listují. Bez popisků — fotku popisuje alt text.
 */
export default function Galerie() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (foto: PhotoName) => {
    openerRef.current = document.activeElement as HTMLElement;
    setIndex(VSECHNY.indexOf(foto));
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + VSECHNY.length) % VSECHNY.length)),
    [],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && index !== null && !dialog.open) dialog.showModal();
  }, [index]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setIndex(null);
      openerRef.current?.focus();
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  /** Kolik místa fotka potřebuje (dlaždice je ořez „cover" z fotky 4 : 3). */
  const SIZES = {
    3: "(min-width: 1024px) 420px, (min-width: 640px) 34vw, 50vw",
    4: "(min-width: 1024px) 400px, (min-width: 640px) 34vw, 50vw",
  } as const;

  const fotky = (k: (typeof KATEGORIE)[number], cols: 3 | 4) => {
    // telefon má dva sloupce: lichá poslední fotka jde přes oba (jinak by vedle ní zůstala díra)
    const licha = k.fotky.length % 2 === 1;
    return (
      <ul className={`fotky fotky--plna fotky--${cols}`} data-spolu="rady">
        {k.fotky.map((f, i) => {
          const siroka = licha && i === k.fotky.length - 1;
          return (
            <li key={f} className={siroka ? "je-siroka" : undefined}>
              <button
                type="button"
                className="fotka"
                onClick={() => open(f)}
                aria-haspopup="dialog"
                aria-label={`Zvětšit fotku: ${alt(f)}`}
              >
                <Photo name={f} alt={alt(f)} sizes={siroka ? SIZES[cols].replace("50vw", "100vw") : SIZES[cols]} />
              </button>
            </li>
          );
        })}
      </ul>
    );
  };

  const head = (k: (typeof KATEGORIE)[number]) => (
    <div className="section-head head-split">
      <h2 id={`${k.id}-h`}>{k.nazev}</h2>
      <p>{k.uvod}</p>
    </div>
  );

  const current = index !== null ? VSECHNY[index] : null;

  return (
    <>
      {KATEGORIE.map((k, i) => (
        <section
          className={i % 2 === 1 ? "section ground-surface" : "section"}
          id={k.id}
          aria-labelledby={`${k.id}-h`}
          style={{ "--h": 2, "--hm": 1 } as CSSProperties}
          key={k.id}
        >
          <div className="wrap">
            {head(k)}
            {fotky(k, k.id === "vysadby" ? 4 : 3)}
          </div>
        </section>
      ))}

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label="Zvětšená fotografie"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current ? (
          <div className="viewer__stage">
            <Photo name={current} alt={alt(current)} sizes="100vw" />
            <div className="viewer__bar">
              <button type="button" className="viewer__btn" onClick={() => step(-1)} aria-label="Předchozí fotka">
                ←
              </button>
              <span className="viewer__count" aria-live="polite">
                {index! + 1} / {VSECHNY.length}
              </span>
              <button type="button" className="viewer__btn" onClick={() => step(1)} aria-label="Další fotka">
                →
              </button>
              <button type="button" className="viewer__btn" onClick={close}>
                Zavřít
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
