import type { ReactNode } from "react";
import { withBase } from "@/config";
import Srovnani from "@/components/Srovnani";
import type { PromenaPosuvna } from "@/data/promeny";

type Akce = { label: string; href: string };

/**
 * Úvod úvodní stránky: nahoře řádek se slovy (nadpis vlevo, věta a tlačítka vpravo), pod ním
 * jedna zahrada „Před" a „Po" v jednom rámu s posuvníkem (Srovnani.tsx) přes celou šířku —
 * rám si vezme zbytek první obrazovky. Po načtení je vidět celá fotka „Před" a hotová zahrada
 * přes ni přejede do poloviny; dál už čárou táhne návštěvník.
 */
export default function HeroPredPo({
  kicker,
  title,
  lead,
  primary,
  secondary,
  promena,
}: {
  kicker?: string;
  /** Nadpis; věta, která má zůstat pohromadě na vlastním řádku, jde do <span className="veta">. */
  title: ReactNode;
  lead: string;
  primary: Akce;
  secondary?: Akce;
  promena: PromenaPosuvna;
}) {
  const href = (a: Akce) => (a.href.startsWith("/") ? withBase(a.href) : a.href);
  return (
    <section className="hero hero--predpo" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero__in">
          <div className="hero__slova">
            {kicker ? (
              <p className="hero__kicker">
                <span className="dot" aria-hidden="true"></span>
                {kicker}
              </p>
            ) : null}
            <h1 id="hero-h">{title}</h1>
            <div className="hero__bok">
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
          </div>
          <Srovnani
            className="hero__media hero__srovnani"
            promena={promena}
            ramec={[1280, 620]}
            tablet={[928, 640]}
            telefon={[342, 400]}
            priority
            uvod
          />
        </div>
      </div>
    </section>
  );
}
