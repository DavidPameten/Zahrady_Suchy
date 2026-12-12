import type { CSSProperties, ReactNode } from "react";
import Photo, { sizesFor } from "@/components/Photo";
import { alt } from "@/data/fotky";
import type { Promena } from "@/data/promeny";

/**
 * Zahrady před a po: pod sebou řádky, v každém jedna zahrada — název a věta, pod nimi dvě
 * stejně velké fotky téhož místa vedle sebe („Před" vlevo, „Po" vpravo od společné linky splitů,
 * sloupec 7). Nic se nehýbe ani nepřepíná: obě fotky jsou vidět najednou, aby šly porovnat.
 *
 * Výška sekce: na tři zahrady dvě obrazovky (--h); fotky si zbylou výšku rozdělí, takže pod
 * posledním řádkem nezůstává prázdno. Na telefonu jsou fotky pod sebou (3 : 2) a sekce je
 * vysoká podle obsahu (--hm: 1 = aspoň jedna obrazovka, nic se nenatahuje).
 */
export default function Promeny({
  id,
  title,
  lead,
  items,
  foot,
  surface = false,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  items: Promena[];
  /** Řádek pod poslední zahradou (např. odkaz do galerie). */
  foot?: ReactNode;
  surface?: boolean;
}) {
  const screens = Math.ceil((items.length * 2) / 3);
  return (
    <section
      className={surface ? "section promeny ground-surface" : "section promeny"}
      id={id}
      aria-labelledby={`${id}-h`}
      style={{ "--h": screens, "--hm": 1 } as CSSProperties}
    >
      <div className="wrap">
        <div className={lead ? "section-head head-split" : "section-head"}>
          <h2 id={`${id}-h`}>{title}</h2>
          {lead ? <p>{lead}</p> : null}
        </div>
        <ul className="promeny__list">
          {items.map((p) => (
            <li className="promena" key={p.id}>
              <div className="promena__head">
                <p className="promena__nazev">{p.nazev}</p>
                <p>{p.text}</p>
              </div>
              <div className="promena__dvojice" data-spolu="">
                {(["pred", "po"] as const).map((kdy) => (
                  <figure className={`promena__foto promena__foto--${kdy}`} key={kdy}>
                    <Photo name={p[kdy]} alt={alt(p[kdy])} sizes={sizesFor(p[kdy], 628, 440)} />
                    <figcaption className={kdy === "pred" ? "promena__tag" : "promena__tag promena__tag--po"}>
                      {kdy === "pred" ? "Před" : "Po"}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </li>
          ))}
        </ul>
        {foot ? <div className="promeny__foot">{foot}</div> : null}
      </div>
    </section>
  );
}
