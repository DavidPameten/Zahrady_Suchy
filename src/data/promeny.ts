import type { PhotoName } from "@/components/Photo";

/** Výřez fotky: levý horní roh (x, y) a šířka (w) jako díl fotky. Výška výřezu je stejný díl
    výšky — fotky i rám posuvníku jsou 4 : 3. */
export type Vyrez = readonly [x: number, y: number, w: number];

export type Promena = {
  id: string;
  nazev: string;
  /** Jedna věta k dvojici fotek: co bylo na začátku a co je tam teď. */
  text: string;
  pred: PhotoName;
  po: PhotoName;
  /**
   * Jen u dvojic focených z téměř stejného místa: výřezy, ve kterých si obě fotky sednou na sebe
   * (stejný dům, plot nebo kmen je na stejném místě rámu). Taková dvojice se ukazuje jako posuvník
   * (Srovnani.tsx), dvojice bez výřezů jako dvě fotky vedle sebe (Promeny.tsx) — posuvník mezi
   * fotkami z různých míst by nic neporovnal.
   */
  vyrez?: { pred: Vyrez; po: Vyrez };
  /** Co má zůstat vidět, když rám posuvníku není 4 : 3 a výřez se ořízne: [vodorovně, svisle], 0–1. */
  stred?: readonly [number, number];
};

export type PromenaPosuvna = Promena & { vyrez: { pred: Vyrez; po: Vyrez } };

/**
 * Zahrady před a po: vždy dvě fotky TÉHOŽ místa — na začátku prací a po dokončení.
 * Nejdřív dvojice s posuvníkem (první nese úvod úvodní stránky), za nimi dvojice vedle sebe.
 * Nová dvojice: obě fotky přes `npm run photos:import`, popisy do fotky.ts a sem jeden záznam.
 * Do dvojice patří jen fotky, na kterých je místo poznat (stejný dům, plot, strom).
 * Výřezy pro posuvník: na obou fotkách najděte dva stejné body (roh domu, sloupek plotu) a výřezy
 * zvolte tak, aby oba body vyšly v rámu na stejné místo; pak to zkontrolujte tažením v prohlížeči.
 */
export const PROMENY: Promena[] = [
  {
    id: "dvur-s-bazenem",
    nazev: "Dvůr s\u00a0bazénem",
    text: "Z\u00a0holé hlíny a\u00a0čerstvě položených šlapáků je trávník a\u00a0štěrkový záhon s\u00a0kvetoucí verbenou.",
    pred: "dvur-bazen-zalozeni",
    po: "dvur-bazen-hotovo",
    vyrez: { pred: [0.123, 0.222, 0.768], po: [0, 0, 0.96] },
    stred: [0.6, 0.42],
  },
  {
    id: "bozi-muka",
    nazev: "Zákoutí u\u00a0božích muk",
    text: "Rozkopanou plochu za lavičkou nahradil trávník a\u00a0záhon kvetoucích trvalek nad kamennou zídkou.",
    pred: "bozi-muka-stavba",
    po: "bozi-muka-hotovo",
    vyrez: { pred: [0.114, 0.176, 0.553], po: [0.2, 0.02, 0.8] },
    stred: [0.75, 0.45],
  },
  {
    id: "svah",
    nazev: "Zahrada ve svahu",
    text: "Svah mezi břízami od terénních úprav po hotovou zpevněnou plochu.",
    pred: "terenni-upravy-svah",
    po: "sterkova-plocha-hotovo",
    vyrez: { pred: [0, 0.011, 0.949], po: [0.04, 0.14, 0.66] },
    stred: [0.4, 0.5],
  },
  {
    id: "prirodni-zahrada",
    nazev: "Přírodní zahrada u\u00a0stodoly",
    text: "Na jaře mlatová cesta, balvany a\u00a0první vyvýšené záhony, v\u00a0létě zahrada plná zeleniny a\u00a0květin.",
    pred: "prirodni-zahrada-jaro",
    po: "prirodni-zahrada-leto",
  },
  {
    id: "dum-s-pergolou",
    nazev: "Zahrada u\u00a0domu s\u00a0pergolou",
    text: "Kolem nových záhonů se schody z\u00a0trámů vyrostl z\u00a0čerstvého výsevu hustý trávník.",
    pred: "dum-pergola-zalozeni",
    po: "dum-pergola-travnik",
  },
  {
    id: "kruhove-posezeni",
    nazev: "Kruhové posezení",
    text: "Ocelová obruba vymezila kruh a\u00a0kolem něj se vysázely první trvalky. Dnes za posezením kvetou astry.",
    pred: "zalozeni-zahonu-kruh",
    po: "kruhove-posezeni-spalky",
  },
];

/** Dvojice s posuvníkem (fotky si sednou na sebe). */
export const POSUVNE = PROMENY.filter((p): p is PromenaPosuvna => Boolean(p.vyrez));
/** Dvojice, které se ukazují jako dvě fotky vedle sebe. */
export const DVOJICE = PROMENY.filter((p) => !p.vyrez);
