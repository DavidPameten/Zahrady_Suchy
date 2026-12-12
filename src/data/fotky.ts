import type { PhotoName } from "@/components/Photo";

/**
 * Popis každé fotky (alt text) — jedno místo pro celý web. Píše se, co na
 * fotce opravdu je; čte ho nevidomý návštěvník i vyhledávač.
 * Nová fotka: `npm run photos:import`, `npm run photos`, pak sem jeden řádek.
 */
export const FOTKY: Partial<Record<PhotoName, string>> = {
  "predzahradka-slapaky":
    "Předzahrádka u domu: nášlapné kameny v mulči mezi jehličnany, trvalkami a trávníkem",
  "zahon-u-terasy-gabiony":
    "Trvalkový záhon u dlážděné terasy s třapatkami, levandulí a trávami, v pozadí gabionové zdi",
  "posezeni-pod-brizou":
    "Dřevěné posezení pod břízou na zpevněné ploše, kolem nově osázené záhony",
  "zalozeni-zahonu-kruh":
    "Založení zahrady: kruh s ocelovou obrubou a kolem něj první vysázené trvalky",
  "kruhove-posezeni-spalky":
    "Kruhové štěrkové posezení s dřevěnými špalky a stojanem na houpací síť, za ním kvetoucí astry",
  "zahrada-trvalky-podzim":
    "Zahrada na podzim: fialové astry, levandule a okrasné trávy kolem štěrkového posezení",
  "pozemek-pred-realizaci":
    "Srovnaný pozemek u novostavby s chodníkem, připravený pro založení zahrady",
  "navrh-zahrady-plan":
    "Situační návrh zahrady u rodinného domu s terasou, saunou, vodní plochou a trávníkem",
  "sucha-zidka-stavba":
    "Ručně skládaná suchá zídka z lomového kamene s nově připraveným záhonem",
  "dvorek-lavicky":
    "Dvě lavičky se stolkem a slunečníkem u zdi, kolem mladé stromky a nové záhony",
  "zahon-denivky-detail":
    "Záhon u domu s kvetoucími denivkami, třapatkami a perovskií",
  "schody-prazce-balvany":
    "Schody z dřevěných pražců mezi balvany nad kamennou zdí",
  "chodnik-zahony-trvalek":
    "Dlážděný chodník mezi záhony trvalek a keřů, nad ním borovice",
  "sterkovy-zahon-balvany":
    "Štěrková zahrada s balvany a cestou z kamenných šlapáků",
  "prazcove-schody-detail":
    "Detail schodů z dřevěných pražců s kamennou výplní",
  "nova-zahrada-terasa":
    "Čerstvě založená zahrada: namulčované záhony, mlatová cesta a plocha připravená pro trávník",
  "cerstva-vysadba-mulc":
    "Nová výsadba trvalek a trav v mulči s nášlapnými deskami",
  "predzahradka-gabiony-vysadba":
    "Nově osázená předzahrádka s mladým stromkem u gabionového plotu",
  "detske-hriste-houpacky":
    "Dětský koutek s houpačkami, skluzavkou a pískovištěm v zahradě",
  "terenni-upravy-svah":
    "Terénní úpravy ve svahu mezi břízami v průběhu prací",
  "sterkova-plocha-svah":
    "Štěrková plocha s ocelovou obrubou zapuštěná do svahu",
  "sterkova-plocha-hotovo":
    "Dokončená zpevněná štěrková plocha ve svahu mezi břízami",
  "rez-stromu-vyska":
    "Výškový řez borovice ze žebříku",
  "kaceni-jehlicnanu":
    "Postupné kácení vzrostlého jehličnanu",
  "prorezavka-keru":
    "Prořezávka přerostlého jehličnatého živého plotu, odřezané větve na zemi",
  "vycisteny-pozemek":
    "Vyčištěný pruh pozemku podél plotu připravený pro novou výsadbu",

  // zahrady před a po (src/data/promeny.ts)
  "dvur-bazen-zalozeni":
    "Dvůr u statku při zakládání zahrady: holá hlína, čerstvě položené šlapáky ve štěrku a zakrytý bazén",
  "dvur-bazen-hotovo":
    "Tentýž dvůr po dokončení: trávník, štěrkový záhon s kvetoucí verbenou a šlapáky podél bazénu",
  "bozi-muka-stavba":
    "Zákoutí u božích muk při stavbě: za lavičkou u kamenné zídky rozkopaná plocha, hromada kamene a bagr",
  "bozi-muka-hotovo":
    "Hotové zákoutí u božích muk: kamenná dlažba, lavička u zídky a za ní záhon kvetoucích trvalek",
  "dum-pergola-zalozeni":
    "Dům s pergolou po založení zahrady: namulčované záhony se schody z trámů a čerstvě osetá plocha",
  "dum-pergola-travnik":
    "Tatáž zahrada se vzrostlým trávníkem: záhon se schody z trámů u domu a živý plot",
  "prirodni-zahrada-jaro":
    "Přírodní zahrada na jaře při stavbě: mlatová cesta, balvany a první vyvýšené záhony před stodolou",
  "prirodni-zahrada-leto":
    "Tatáž zahrada v létě: vyvýšené záhony plné zeleniny a květin mezi balvany, za nimi stodola",

  // galerie: hotové zahrady
  "ohniste-travnik-brizy":
    "Trávník s ohništěm na štěrkovém kruhu, kolem břízy a záhony okrasných trav",
  "travy-u-plotu":
    "Záhon okrasných trav a mladých stromků podél betonového plotu, před ním trávník",
  "kamenna-cesta-rozchodniky":
    "Cesta z kamenných šlapáků mezi rozchodníky a okrasnými trávami, za trávníkem moderní dům a duha",
  "vnitroblok-slapaky":
    "Zahrada ve vnitrobloku: trávník s kamennými šlapáky, kolem skalka s javory a jehličnany",
  "skalka-u-domu":
    "Skalka u domu s okrasnými trávami, klečí a kamennými šlapáky v trávníku",
  "lavice-kolem-stromu":
    "Kruhová dřevěná lavice kolem kmene stromu, za ní kvetoucí okrasné česneky",
  "chodnik-k-pergole":
    "Chodník z kamenných desek mezi okrasnými trávami vede k terase s pergolou",
  "ostruvek-skalka-vecer":
    "Trávník s ostrůvkem trvalek, kamenů a schodů při západu slunce",
  "mlatove-posezeni-zidka":
    "Mlatové posezení s ohništěm a špalky, kolem suchá zídka s kvetoucími trvalkami",
  "zahon-u-zdi-travnik":
    "Trávník se záhonem trvalek, trav a keřů u zdi, k němu vede cesta z kamenných šlapáků",
  "travnik-trvalkovy-zahon":
    "Trávník lemovaný záhonem s okrasnými trávami, třapatkami a hortenziemi",

  // galerie: záhony a výsadby
  "sasanky-hortenzie":
    "Záhon s růžovými sasankami, hortenziemi a okrasnými trávami",
  "slapaky-materidouska-rozchodnik":
    "Kamenné šlapáky prorostlé mateřídouškou mezi okrasnými trávami, perovskií a rozchodníkem",
  "trapatky-hortenzie-plot":
    "Záhon žlutých třapatek a hortenzií podél plotu u trávníku",
  "hortenzie-u-terasy":
    "Záhon s hortenziemi kolem terasy v podvečerním slunci",
  "tulipany-mlatova-cesta":
    "Mlatová cesta mezi namulčovanými záhony s kvetoucími tulipány",
  "tulipany-zahradni-domek":
    "Záhon s tulipány před zahradním domkem",
  "zahon-u-kamenne-podezdivky":
    "Trvalkový záhon se žlutě kvetoucími trvalkami podél kamenné podezdívky domu",
  "atrium-skoly-lavicky":
    "Atrium školy: záhon trvalek mezi barevnými lavicemi",
  "mlatova-cesta-zahony":
    "Mlatová cesta mezi nově osázenými záhony s rododendrony a trvalkami",
  "slapaky-prazce-kere":
    "Šlapáky z dřevěných pražců v mulči mezi keři",
  "rozchodniky-kamenna-cesta":
    "Záhon s kvetoucími rozchodníky u cesty z kamenných šlapáků",
  "zahon-kasna-corten":
    "Záhon s kovovou kašnou u cihlové cesty, kolem trávník",
  "slapaky-kolem-stromu":
    "Šlapáky z dřevěných pražců kolem stromu, pod ním trsy trvalek v mulči",
  "zahon-u-ziveho-plotu":
    "Záhon s hortenziemi, bohyškami a okrasnými trávami podél živého plotu z tújí",
  "zahon-u-zluteho-domu":
    "Nově osázený záhon s keři a trvalkami u domu, kolem mlatová cesta a trávník",

  // galerie: kámen, dřevo a voda
  "kamenne-koryto":
    "Kamenné koryto s vodou a kamenným sloupkem, za ním záhon trvalek s balvanem",
  "jezirko-sucha-zidka":
    "Zahradní jezírko s kamenným šlapákem, kolem suchá zídka a trvalky",
  "jezirko-kamenne-terasy":
    "Jezírko s břehem z kamenných teras a nově osázenými záhony",
  "ohniste-suche-zidky":
    "Ohniště na štěrkové ploše pod terasami ze suchých zídek, v pozadí kamenná stodola",
  "kamenne-schody-svah":
    "Kamenné schody v osázeném svahu s trvalkami, trávami a balvany",
  "drevene-schody-skalka":
    "Schody z dřevěných trámů mezi kameny ve štěrkové skalce",
  "zelena-strecha":
    "Zelená střecha zahradního domku s výhledem do krajiny",
  "vyvysene-zahony-drevo":
    "Tři vyvýšené záhony z dřevěných fošen u trávníku",
  "jezirko-vysadba":
    "Zahradní jezírko obložené kameny a osázené trvalkami a travami",
  "slapaky-ke-kadi":
    "Dřevěné šlapáky v trávníku vedou ke koupací kádi pod stromy",
  "svah-schody-vysadba":
    "Svah s betonovými schody a novou výsadbou v mulči, nahoře zahradní domek",
};

/** Alt text fotky; bez záznamu build spadne na typové kontrole použití. */
export function alt(name: PhotoName): string {
  const text = FOTKY[name];
  if (!text) throw new Error(`Chybí popis fotky „${name}" v src/data/fotky.ts`);
  return text;
}
