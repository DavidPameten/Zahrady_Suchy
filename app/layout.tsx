import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SITE, absoluteUrl, withBase } from "@/config";
import { HOME_TITLE, OG_BASE } from "@/meta";
import JsonLd from "@/components/JsonLd";
import KitRuntime from "@/components/KitRuntime";
import "./globals.css";

// Písma podle páru „bricolage" z kitu taste-skill: nadpisy Bricolage Grotesque (proměnné písmo
// s osou optické velikosti a šířky — velké nadpisy mají vlastní kresbu), text Figtree.
// Vlastní dvojice tohoto webu, žádný jiný náš web ji nemá. latin-ext kvůli české diakritice.
// next/font je hostuje u webu — žádný Google za běhu.
const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  variable: "--font-nadpis",
  display: "swap",
});

const text = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: HOME_TITLE,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: { ...OG_BASE, title: HOME_TITLE, description: SITE.description },
  twitter: { card: "summary_large_image" },
  // ikony vypsané celé: favicon.ico pro Safari a starší prohlížeče (SVG ikonu neumí), SVG pro
  // ostatní, apple-touch-icon pro plochu iPhonu — vše pod basePath, ať funguje i na github.io
  icons: {
    icon: [
      { url: withBase("/favicon.ico"), sizes: "32x32" },
      { url: withBase("/icon.svg"), type: "image/svg+xml" },
    ],
    apple: withBase("/apple-icon.png"),
  },
  // iPhone jinak dělá z IČO v patičce odkaz na volání; telefon je odkazem i tak (tel:)
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
  // druh stránky pro kit taste-skill (služba, ne technologie)
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = { themeColor: "#f8f7f1" };

// Hlavičkové řádky kitu: vstup hera (m-enter) a pojistka momentů (mo-js/mo-safe).
const HEAD_ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const HEAD_MOMENTS =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

// Fotky, které patří k sobě (úvod s dvěma fotkami, posuvník, dvojice před/po, řada dlaždic), se
// ukážou naráz: skupina má atribut data-spolu, její fotky čekají (globals.css), dokud nejsou načtené
// všechny vykreslené fotky skupiny — pak se rozsvítí v jednom snímku. data-spolu="rady": po řadách
// (dlaždice v jedné výšce). Stav se nezapisuje do prvků Reactu, ale do vlastního <style> v hlavičce
// (pravidlo podle data-subject fotky). Pojistka pro fotku, která nedorazí: 8 s po první načtené fotce skupiny se ukáže, co je.
const HEAD_SPOLU = `(function(){var d=document,h=d.documentElement,css=null,hot=new WeakSet;h.classList.add('spolu-js');
function ukaz(l){var s=[];l.forEach(function(i){if(hot.has(i))return;hot.add(i);var k=i.getAttribute('data-subject');if(k)s.push('html.spolu-js [data-spolu] img[data-subject="'+CSS.escape(k)+'"]')});
if(!s.length)return;if(!css){css=d.createElement('style');d.head.appendChild(css)}css.appendChild(d.createTextNode(s.join(',')+'{opacity:1;animation:var(--spolu-anim,none)} '))}
function vidim(g){return[].filter.call(g.querySelectorAll('img'),function(i){return!hot.has(i)&&i.getClientRects().length>0})}
function dek(l){return Promise.all(l.map(function(i){return i.decode?i.decode().catch(function(){}):0}))}
function hotova(l){return l.every(function(i){return i.complete})}
function davky(g,l){if(g.getAttribute('data-spolu')!=='rady')return[l];var r={};l.forEach(function(i){var c=i;while(c.parentElement&&c.parentElement!==g)c=c.parentElement;var k=Math.round(c.getBoundingClientRect().top);(r[k]=r[k]||[]).push(i)});return Object.keys(r).map(function(k){return r[k]})}
function zkus(g){if(d.readyState==='loading')return;davky(g,vidim(g)).forEach(function(l){if(l.length&&hotova(l))dek(l).then(function(){ukaz(l)})})}
function pojistka(g){vidim(g).forEach(function(i){if(i.complete)ukaz([i])})}
function priNacteni(e){var t=e.target;if(!t||t.tagName!=='IMG')return;var g=t.closest('[data-spolu]');if(!g)return;zkus(g);setTimeout(function(){pojistka(g)},8000)}
d.addEventListener('load',priNacteni,true);d.addEventListener('error',priNacteni,true);
function vse(){d.querySelectorAll('[data-spolu]').forEach(zkus)}d.addEventListener('DOMContentLoaded',vse);addEventListener('load',vse)})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="cs"
      data-type="service"
      data-radius="round"
      data-buttons="pill"
      data-motion=""
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_ENTER }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_MOMENTS }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_SPOLU }} />
        <link rel="stylesheet" href={withBase("/assets/motion/motion.css")} />
        <link rel="modulepreload" href={withBase("/assets/system.js")} />
        <link rel="modulepreload" href={withBase("/assets/motion/motion.js")} />
        <link rel="modulepreload" href={withBase("/assets/moments/moments.js")} />
        <link rel="modulepreload" href={withBase("/assets/moments/lib.js")} />
      </head>
      <body>
        {children}
        <KitRuntime />
        <JsonLd />
      </body>
    </html>
  );
}
