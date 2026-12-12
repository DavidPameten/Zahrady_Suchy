import type { CSSProperties, ReactNode } from "react";
import Srovnani from "@/components/Srovnani";
import type { PromenaPosuvna } from "@/data/promeny";

/**
 * Zahrady před a po s posuvníkem: vedle sebe dvě nebo tři zahrady, u každé jeden rám s posuvníkem
 * (Srovnani.tsx), pod ním název a věta. Sekce je jedna obrazovka; rámy si vezmou výšku, která
 * zbude, takže pod větami nezůstává prázdno. Na tabletu a telefonu jsou zahrady pod sebou a rám
 * je 4 : 3 přes celou šířku (dva malé rámy vedle sebe by na tabletu nechaly třetinu obrazovky prázdnou).
 *
 * Patří sem jen dvojice, jejichž fotky si sednou na sebe (promeny.ts, `vyrez`); ostatní ukazuje
 * Promeny.tsx jako dvě fotky vedle sebe.
 */
export default function PromenyPosuvne({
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
  items: PromenaPosuvna[];
  /** Řádek pod zahradami (např. odkaz do galerie). */
  foot?: ReactNode;
  surface?: boolean;
}) {
  const cols = items.length >= 3 ? 3 : 2;
  return (
    <section
      className={surface ? "section posuvne ground-surface" : "section posuvne"}
      id={id}
      aria-labelledby={`${id}-h`}
      style={{ "--h": 1, "--hm": 1 } as CSSProperties}
    >
      <div className="wrap">
        <div className={lead ? "section-head head-split" : "section-head"}>
          <h2 id={`${id}-h`}>{title}</h2>
          {lead ? <p>{lead}</p> : null}
        </div>
        <ul className={`posuvne__list posuvne__list--${cols}`}>
          {items.map((p) => (
            <li className="posuvna" key={p.id}>
              <Srovnani
                promena={p}
                ramec={cols === 3 ? [410, 480] : [628, 460]}
                tablet={[928, 696]}
              />
              <p className="promena__nazev">{p.nazev}</p>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        {foot ? <div className="promeny__foot">{foot}</div> : null}
      </div>
    </section>
  );
}
