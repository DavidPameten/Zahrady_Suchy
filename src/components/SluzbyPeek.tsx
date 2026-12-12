"use client";

import { useEffect, useState, type ReactNode } from "react";
import { withBase } from "@/config";
import Photo, { sizesFor, type PhotoName } from "@/components/Photo";
import { alt } from "@/data/fotky";
import { SLUZBY, type Sluzba } from "@/data/sluzby";

/** Fotka ke každé službě: vybrané tak, aby obstály ve vysokém rámečku (výřez ze středu fotky na šířku). */
const FOTO: Record<Sluzba["slug"], PhotoName> = {
  "navrh-zahrady": "predzahradka-slapaky",
  "realizace-zahrad": "nova-zahrada-terasa",
  "udrzba-zelene": "zahon-denivky-detail",
};

/** Kterou část fotky rámeček ukáže (object-position), kde střed nestačí. */
const POS: Partial<Record<Sluzba["slug"], string>> = { "udrzba-zelene": "82% 50%" };

/** Na telefonu je fotka pod seznamem v rámečku 4 : 5, asi 342 × 428 px (globals.css). */
const TALL_PHONE = "580px";

/**
 * Služby jako seznam vedle jedné fotky, která se mění podle řádku pod ukazatelem nebo
 * s fokusem (vzhled komponenty „peek" z kitu: tečka za názvem, tmavší linka).
 *
 * Proč vlastní chování místo peek() ze system.js: kit načte všechny fotky hned, i na telefonu,
 * kde se nikdy nevymění (bez ukazatele není čím) — to jsou dvě velké fotky navíc. Tady se
 * fotky dalších služeb vykreslí jen na širokém displeji s ukazatelem; telefon má jen první.
 * Bez JavaScriptu zůstane první fotka a seznam odkazů — nic se neztratí.
 */
export default function SluzbyPeek({ head, foot }: { head: ReactNode; foot?: ReactNode }) {
  const [on, setOn] = useState(0);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const shown = wide ? on : 0;

  return (
    <div className="grid fill split-fill peek">
      <div className="peek__words span-5">
        {head}
        <ul className="rows">
          {SLUZBY.map((s, i) => (
            <li
              key={s.slug}
              data-peek-to={s.slug}
              className={wide && i === on ? "is-on" : undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setOn(i);
              }}
              onFocus={() => setOn(i)}
            >
              <a className="rows__name" href={withBase(`/${s.slug}/`)}>
                {s.nazev}
              </a>
              <p>{s.radek}</p>
            </li>
          ))}
        </ul>
        {foot}
      </div>
      <div className="frame frame--photo frame--fill peek__frame span-6 start-7">
        {SLUZBY.map((s, i) =>
          i === 0 || wide ? (
            <Photo
              key={s.slug}
              name={FOTO[s.slug]}
              alt={alt(FOTO[s.slug])}
              className="frame__img"
              sizes={sizesFor(FOTO[s.slug], 628, 708, TALL_PHONE)}
              style={POS[s.slug] ? { objectPosition: POS[s.slug] } : undefined}
              data={i === shown ? undefined : { "data-off": "" }}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}
