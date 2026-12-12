import type { Metadata } from "next";
import { SITE, withBase } from "@/config";
import { stranka } from "@/meta";
import Site, { AKCE, ZAVOLAT } from "@/components/Site";
import HeroPredPo from "@/components/HeroPredPo";
import Photo, { sizesFor } from "@/components/Photo";
import { alt } from "@/data/fotky";
import SluzbyPeek from "@/components/SluzbyPeek";
import PromenyPosuvne from "@/components/PromenyPosuvne";
import { POSUVNE } from "@/data/promeny";

export const metadata: Metadata = stranka({ description: SITE.description, path: "/" });

/* Úvod (HeroPredPo): Šimonův slogan a pod ním první zahrada „Před" a „Po" v jednom rámu
   s posuvníkem. Hned pod úvodem „Zahrady před a po" (PromenyPosuvne.tsx): další dvě zahrady,
   každá se svým posuvníkem. Kromě posuvníků se na stránce hýbe jen fotka v #o-nas
   (picture-develops ze skillu). */

const KROKY = [
  {
    foto: "pozemek-pred-realizaci",
    title: "Projdeme zahradu s\u00a0Vámi",
    text: "Na schůzce u\u00a0Vás probereme, jak chcete zahradu používat, a\u00a0možnosti, jak to uskutečnit.",
  },
  {
    foto: "navrh-zahrady-plan",
    title: "Připravíme návrh zahrady",
    text: "Projekt Vám ukáže, jak bude zahrada vypadat. Změny a\u00a0úpravy doladíme společně.",
  },
  {
    foto: "sucha-zidka-stavba",
    title: "Zahradu založíme",
    text: "Terénní úpravy, výsadby, trávník i\u00a0práce s\u00a0kamenem a\u00a0dřevem — vše podle návrhu.",
  },
] as const;

/** Na telefonu je fotka pod textem v rámečku 4 : 5 (asi 342 × 428 px, globals.css).
    Výřez z fotky na šířku pak potřebuje zdroj kolem 580 px. */
const TALL_PHONE = "580px";

export default function Home() {
  return (
    <Site current="uvod" close={{ foto: "chodnik-zahony-trvalek", alt: alt("chodnik-zahony-trvalek"), pos: "50% 60%" }}>
      <HeroPredPo
        kicker="Návrhy, realizace a&nbsp;údržba zahrad"
        title={
          <>
            Zahrada. <span className="veta">Místo nekonečných možností.</span>
          </>
        }
        lead="Stačí je objevit. Navrhujeme, zakládáme a&nbsp;udržujeme zahrady v&nbsp;Českých Budějovicích a&nbsp;po celém Jihočeském kraji."
        primary={AKCE}
        secondary={ZAVOLAT}
        promena={POSUVNE[0]}
      />

      <PromenyPosuvne
        id="promeny"
        title={<>Zahrady před a&nbsp;po</>}
        lead={<>Stejné místo na začátku prací a&nbsp;po dokončení.</>}
        items={POSUVNE.slice(1, 3)}
        foot={
          <a className="link" href={withBase("/galerie/#promeny")}>
            Další zahrady před a&nbsp;po v&nbsp;galerii
          </a>
        }
      />

      <section className="section ground-surface" id="o-nas" aria-labelledby="onas-h">
        <div className="wrap">
          <div className="grid fill split-fill">
            <div className="span-6">
              <div className="section-head">
                <h2 id="onas-h">
                  Zahrada jako další část Vašeho bydlení
                </h2>
                <p>Dovolte nám být u&nbsp;toho s&nbsp;Vámi.</p>
              </div>
              <div className="stack-4 onas">
                <p>
                  Jsme firma z&nbsp;Českých Budějovic, odraz naší práce však můžete vidět po celém
                  Jihočeském kraji. Věnujeme se návrhům, realizacím a&nbsp;údržbám zahrad.
                </p>
                <p>
                  Při realizacích zahrad se zabýváme terénními úpravami, výsadbou dřevin a&nbsp;trvalkových záhonů, výsevem travních ploch či pokládkou travních koberců. Máme
                  zkušenosti také s&nbsp;prací se dřevem, kamenem, kovem a&nbsp;vodou.
                </p>
                <p>
                  Naším cílem je vytvořit z&nbsp;Vaší zahrady další část Vašeho bydlení, kde budete trávit
                  svůj volný čas s&nbsp;rodinou a&nbsp;odpočívat po dlouhém pracovním dni.
                </p>
                <p>
                  Uvědomujeme si, že každý klient je jedinečný, a&nbsp;proto každé realizaci předchází
                  schůzka, na které prodiskutujeme Vaše představy a&nbsp;možnosti, jak je uskutečnit.
                </p>
              </div>
            </div>
            <figure
              className="develop span-6 start-7"
              data-moment="picture-develops"
              data-moment-opts={JSON.stringify({ look: "film" })}
            >
              <Photo name="posezeni-pod-brizou" alt={alt("posezeni-pod-brizou")} sizes={sizesFor("posezeni-pod-brizou", 628, 708, TALL_PHONE)} />
            </figure>
          </div>
        </div>
      </section>

      <section className="section" id="postup" aria-labelledby="postup-h">
        <div className="wrap">
          <div className="section-head head-split">
            <h2 id="postup-h">
              Tři kroky k&nbsp;Vaší zahradě
            </h2>
            <p>O&nbsp;hotovou zahradu se pak postaráme i&nbsp;dál — pravidelnou údržbou zeleně.</p>
          </div>
          <div className="grid" data-spolu="rady">
            {KROKY.map((k, i) => (
              <article className="card card--row span-4" key={k.foto}>
                <span className="step-num">{i + 1}</span>
                <h3>{k.title}</h3>
                <p>{k.text}</p>
                <div className="panel">
                  <Photo
                    name={k.foto}
                    alt={alt(k.foto)}
                    className="frame__img"
                    sizes={sizesFor(k.foto, 405, 336)}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Služby: seznam vedle fotky, která se mění podle řádku pod ukazatelem (SluzbyPeek).
          Slova vlevo, fotka vpravo na společné lince splitů (sloupec 7) přes výšku sekce; na telefonu
          jsou slova první obrazovka sekce a fotka druhá. */}
      <section className="section ground-surface" id="sluzby" aria-labelledby="sluzby-h">
        <div className="wrap">
          <SluzbyPeek
            head={
              <div className="section-head">
                <h2 id="sluzby-h">Návrh, realizace a&nbsp;údržba zahrad</h2>
                <p>Zahradu s&nbsp;Vámi projdeme celou cestou, od první čáry v&nbsp;návrhu po pravidelnou péči.</p>
              </div>
            }
            foot={
              <p>
                <a className="link" href={withBase("/galerie/")}>
                  Prohlédnout zahrady v&nbsp;galerii
                </a>
              </p>
            }
          />
        </div>
      </section>
    </Site>
  );
}
