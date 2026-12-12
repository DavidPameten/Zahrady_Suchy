import type { Metadata } from "next";
import { stranka } from "@/meta";
import Site, { AKCE, ZAVOLAT } from "@/components/Site";
import HeroSplit from "@/components/HeroSplit";
import Photo, { sizesFor, type PhotoName } from "@/components/Photo";
import Faq from "@/components/Faq";
import Srovnani from "@/components/Srovnani";
import { alt } from "@/data/fotky";
import { FAQ_REALIZACE } from "@/data/faq";
import { POSUVNE } from "@/data/promeny";

export const metadata: Metadata = stranka({
  title: "Realizace zahrad",
  description:
    "Realizace zahrad v Českých Budějovicích a Jihočeském kraji — terénní úpravy, výsadby dřevin a trvalek, trávníky, práce se dřevem, kamenem, kovem a vodou.",
  path: "/realizace-zahrad/",
});

/* #promena: zahrada ve svahu „Před" a „Po" v jednom rámu s posuvníkem (stejná dvojice jako v galerii). */
const SVAH = POSUVNE.find((p) => p.id === "svah")!;

/* #co-umime: čtyři práce vedle sebe, každá se svou fotkou — stránka se posouvá normálně,
   nic se nepřipíná k obrazovce ani nepřepíná. */

const UMIME: { foto: PhotoName; title: string; text: string }[] = [
  {
    foto: "sterkova-plocha-svah",
    title: "Terénní úpravy zahrady",
    text: "Modelace terénu, svahy, zpevněné plochy a\u00a0přípravné práce.",
  },
  {
    foto: "cerstva-vysadba-mulc",
    title: "Dřeviny a\u00a0trvalky do zahrady",
    text: "Trvalkové záhony a\u00a0dřeviny, které mění zahradu s\u00a0ročními obdobími.",
  },
  {
    foto: "detske-hriste-houpacky",
    title: "Zahradní trávníky",
    text: "Výsev travních ploch i\u00a0pokládka travních koberců.",
  },
  {
    foto: "schody-prazce-balvany",
    title: "Dřevo, kámen, kov a\u00a0voda v\u00a0zahradě",
    text: "Suché zídky, schody z\u00a0pražců, štěrkové záhony i\u00a0vodní prvky.",
  },
];

export default function RealizaceZahrad() {
  return (
    <Site
      current="realizace"
      close={{ foto: "sucha-zidka-stavba", alt: alt("sucha-zidka-stavba"), pos: "50% 62%" }}
    >
      <HeroSplit
        kicker="Ing. Šimon Suchý · České Budějovice"
        title="Realizace Vaší zahrady"
        lead="Po vyhotovení projektu následuje samotná realizace. S&nbsp;naším týmem se vždy snažíme odvést tu nejlepší práci, abyste se ve Vaší zahradě cítili opravdu příjemně."
        primary={AKCE}
        secondary={ZAVOLAT}
        foto="nova-zahrada-terasa"
        pos="50% 60%"
        druha={{ foto: "dvur-bazen-zalozeni", pos: "50% 70%" }}
      />

      <section className="section" id="co-umime" aria-labelledby="co-umime-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="co-umime-h">
              Co při realizaci zahrady děláme
            </h2>
          </div>
          <ul className="umime" data-spolu="rady">
            {UMIME.map((u) => (
              <li className="umime__prace" key={u.foto}>
                <figure className="umime__foto">
                  <Photo name={u.foto} alt={alt(u.foto)} sizes={sizesFor(u.foto, 302, 460, [342, 228])} />
                </figure>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="promena" aria-labelledby="promena-h">
        <div className="wrap">
          <div className="section-head head-split">
            <h2 id="promena-h">
              Proměna zahrady ve svahu
            </h2>
            <p>Stejné místo ve svahu při terénních úpravách a&nbsp;po dokončení zpevněné plochy.</p>
          </div>
          <Srovnani className="srovnani--fit" promena={SVAH} ramec={[1280, 560]} tablet={[928, 860]} telefon={[342, 560]} />
        </div>
      </section>

      <Faq title="Otázky k&nbsp;realizaci zahrady" items={FAQ_REALIZACE} foto="predzahradka-gabiony-vysadba" />
    </Site>
  );
}
