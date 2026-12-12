import type { Metadata } from "next";
import { stranka } from "@/meta";
import Site, { AKCE, ZAVOLAT } from "@/components/Site";
import HeroSplit from "@/components/HeroSplit";
import Galerie from "@/components/Galerie";
import { alt } from "@/data/fotky";
import Promeny from "@/components/Promeny";
import PromenyPosuvne from "@/components/PromenyPosuvne";
import { DVOJICE, POSUVNE } from "@/data/promeny";

export const metadata: Metadata = stranka({
  title: "Galerie",
  description:
    "Fotogalerie zahrad, které jsme navrhli, založili nebo o ně pečujeme — hotové zahrady, záhony a výsadby, práce s kamenem a dřevem.",
  path: "/galerie/",
});

/* Pod úvodem „Zahrady před a po": nejdřív tři zahrady s posuvníkem (fotky focené ze stejného
   místa), pak „Další zahrady před a po" jako dvojice fotek vedle sebe — a pod nimi tři kategorie
   galerie. Žádná fotka se na stránce neopakuje: hero, dvojice, 50 fotek galerie a závěr jsou různé. */

export default function GaleriePage() {
  return (
    <Site current="galerie" close={{ foto: "pozemek-pred-realizaci", alt: alt("pozemek-pred-realizaci") }}>
      <HeroSplit
        kicker="Ing. Šimon Suchý · České Budějovice"
        title="Galerie našich zahrad"
        lead="Všechny fotky jsou z&nbsp;našich zahrad v&nbsp;Jihočeském kraji — žádná ilustrační, žádná z&nbsp;fotobanky."
        primary={AKCE}
        secondary={ZAVOLAT}
        foto="chodnik-zahony-trvalek"
        pos="50% 55%"
        druha={{ foto: "dvorek-lavicky" }}
      />

      <PromenyPosuvne
        id="promeny"
        title={<>Zahrady před a&nbsp;po</>}
        lead={<>Stejné místo na začátku prací a&nbsp;po dokončení.</>}
        items={POSUVNE}
      />
      <Promeny id="promeny-dalsi" title={<>Další zahrady před a&nbsp;po</>} items={DVOJICE} surface />

      <Galerie />
    </Site>
  );
}
