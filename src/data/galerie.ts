import type { PhotoName } from "@/components/Photo";

export type GalerieKategorie = {
  id: "hotove" | "vysadby" | "kamen-a-drevo";
  nazev: string;
  uvod: string;
  /** Pořadí v poli = pořadí v galerii. Popis (alt) bere z src/data/fotky.ts. */
  fotky: PhotoName[];
};

/**
 * Fotogalerie po kategoriích. Bez popisků pod fotkami — co na fotce je,
 * říká alt text (src/data/fotky.ts).
 *
 * Počty drží plné řady: hotové zahrady a kámen jsou ve třech sloupcích (15 fotek = 5 řad),
 * záhony ve čtyřech (20 fotek = 5 řad). Kdo přidá fotku, přidá jich tolik, aby řady zůstaly
 * plné (po třech, po čtyřech) — jinak v poslední řadě zůstane díra.
 * Fotky z dvojic „před a po" (promeny.ts) sem nepatří — na stránce galerie by byly dvakrát.
 */
export const KATEGORIE: GalerieKategorie[] = [
  {
    id: "hotove",
    nazev: "Hotové zahrady",
    uvod: "Zahrady, které už žijí svým životem — od posezení po dětské koutky.",
    fotky: [
      "ohniste-travnik-brizy",
      "kamenna-cesta-rozchodniky",
      "vnitroblok-slapaky",
      "zahrada-trvalky-podzim",
      "travy-u-plotu",
      "posezeni-pod-brizou",
      "chodnik-k-pergole",
      "lavice-kolem-stromu",
      "detske-hriste-houpacky",
      "mlatove-posezeni-zidka",
      "ostruvek-skalka-vecer",
      "skalka-u-domu",
      "zahon-u-zdi-travnik",
      "predzahradka-slapaky",
      "travnik-trvalkovy-zahon",
    ],
  },
  {
    id: "vysadby",
    nazev: "Zahradní záhony a\u00a0výsadby",
    uvod: "Trvalkové záhony, trávy a\u00a0dřeviny krátce po výsadbě i\u00a0v\u00a0plné síle.",
    fotky: [
      "slapaky-materidouska-rozchodnik",
      "sasanky-hortenzie",
      "zahon-denivky-detail",
      "trapatky-hortenzie-plot",
      "zahon-u-terasy-gabiony",
      "tulipany-mlatova-cesta",
      "hortenzie-u-terasy",
      "nova-zahrada-terasa",
      "rozchodniky-kamenna-cesta",
      "zahon-u-ziveho-plotu",
      "mlatova-cesta-zahony",
      "atrium-skoly-lavicky",
      "cerstva-vysadba-mulc",
      "tulipany-zahradni-domek",
      "slapaky-prazce-kere",
      "zahon-u-kamenne-podezdivky",
      "zahon-kasna-corten",
      "predzahradka-gabiony-vysadba",
      "zahon-u-zluteho-domu",
      "slapaky-kolem-stromu",
    ],
  },
  {
    id: "kamen-a-drevo",
    nazev: "Kámen a\u00a0dřevo v\u00a0zahradě",
    uvod: "Suché zídky, štěrkové záhony a\u00a0schody z\u00a0pražců — přírodní materiály a\u00a0ruční práce.",
    fotky: [
      "jezirko-sucha-zidka",
      "kamenne-schody-svah",
      "kamenne-koryto",
      "ohniste-suche-zidky",
      "sucha-zidka-stavba",
      "drevene-schody-skalka",
      "schody-prazce-balvany",
      "jezirko-kamenne-terasy",
      "sterkovy-zahon-balvany",
      "zelena-strecha",
      "vyvysene-zahony-drevo",
      "jezirko-vysadba",
      "prazcove-schody-detail",
      "slapaky-ke-kadi",
      "svah-schody-vysadba",
    ],
  },
];
