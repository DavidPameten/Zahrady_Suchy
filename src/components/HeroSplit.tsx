import type { CSSProperties, ReactNode } from "react";
import { withBase } from "@/config";
import Photo, { sizesFor, type PhotoName } from "@/components/Photo";
import { alt } from "@/data/fotky";

type Akce = { label: string; href: string };

/**
 * Hero „split" (rozdán skillem: text vlevo na span-5, fotka vpravo na
 * span-6 od sloupce 7). Celý je na první obrazovce; data-enter = vstupní
 * animace z motion.js. Tlačítka: hlavní akce + nejvýš jedna další.
 *
 * `druha`: menší fotka pod textem, která na počítači vyplní zbytek sloupce až k patě velké
 * fotky (jen ve větším okně, viz globals.css). Úvodní stránka má vlastní úvod (HeroPredPo).
 */
export default function HeroSplit({
  kicker,
  title,
  lead,
  primary,
  secondary,
  foto,
  pos = "50% 50%",
  druha,
}: {
  kicker?: string;
  /** Nadpis; věta, která má zůstat pohromadě na vlastním řádku, jde do <span className="veta">. */
  title: ReactNode;
  lead: string;
  primary: Akce;
  secondary?: Akce;
  foto: PhotoName;
  pos?: string;
  druha?: { foto: PhotoName; pos?: string };
}) {
  const href = (a: Akce) => (a.href.startsWith("/") ? withBase(a.href) : a.href);
  return (
    <section className={druha ? "hero hero--split hero--duo" : "hero hero--split"} data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid" data-spolu="">
          <div className="hero__text span-5">
            {kicker ? (
              <p className="hero__kicker">
                <span className="dot" aria-hidden="true"></span>
                {kicker}
              </p>
            ) : null}
            <h1 id="hero-h">{title}</h1>
            <p className="hero__lead">{lead}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={href(primary)}>
                {primary.label}
              </a>
              {secondary ? (
                <a className="btn btn--secondary" href={href(secondary)}>
                  {secondary.label}
                </a>
              ) : null}
            </div>
          </div>
          {druha ? (
            // data-enter-media: pro vstup hera (motion.js) je to fotka jako ta velká — neschová se se
            // slovy a nenaskočí po nich, obě se usadí naráz
            <figure className="hero__druha" data-enter-media="">
              <Photo
                name={druha.foto}
                alt={alt(druha.foto)}
                sizes="(min-width: 1100px) and (min-height: 820px) 600px, 1px"
                // ukáže se naráz s velkou fotkou (data-spolu), tak se stahuje hned s ní; kde je skrytá,
                // vybere si sizes nejmenší soubor
                priority
                style={{ "--ly-pos": druha.pos ?? "50% 50%" } as CSSProperties}
              />
            </figure>
          ) : null}
          <figure className="hero__media span-6 start-7">
            <Photo
              name={foto}
              alt={alt(foto)}
              priority
              sizes={sizesFor(foto, 628, 716, [390, 460])}
              style={{ "--ly-pos": pos } as CSSProperties}
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
