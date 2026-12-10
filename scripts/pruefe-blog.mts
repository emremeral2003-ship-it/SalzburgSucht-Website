/**
 * Prueft die Blogbeitraege — vor allem ihre ZAHLEN.
 *
 * Aufruf: npx tsx --tsconfig tsconfig.json scripts/pruefe-blog.mts
 *
 * Der Grund fuer diese Datei steht im Kopf von src/data/blog.ts: keine
 * erfundenen Fakten. Ein Beitrag, der "39 Betriebe" schreibt, ist in dem
 * Moment falsch, in dem ein Partner dazukommt — und niemand merkt es, weil
 * der Satz weiterhin plausibel klingt. Dasselbe gilt fuer "16 davon sind
 * Gastro", "zwanzig auf der Karte" und "zwei Stellen".
 *
 * Genau das ist hier schon passiert: Der Beitrag ueber die Geldverstecke
 * sagte "36 Verstecke", nachdem Versteck 19 verortet wurde und es 37 waren.
 *
 * Deshalb liest dieses Skript die Zahlen aus den Datendateien und vergleicht
 * sie mit dem, was in den Beitraegen steht. Wer eine Zahl in einem Beitrag
 * aendert, aendert die Behauptung hier mit.
 */

import { blogPosts, getAlleBlogPosts, getBlogPosts, getBlogPost } from "@/data/blog";
import { partners } from "@/data/partners";
import { verstecke, verstecktePunkte } from "@/data/karte/verstecke";
import { demoJobs } from "@/data/jobs";
import { services } from "@/data/services";
import { contentKarten } from "@/data/discovery";
import { existsSync, readFileSync } from "node:fs";
import { stats } from "@/lib/site";

let fehler = 0;
function heuteIso(): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Vienna" }).format(new Date());
}

const CODE = "SALZBURG SUCHT";

const ok = (b: boolean, t: string) => { console.log((b ? "\u2713" : "\u2717") + " " + t); if (!b) fehler++; };

const heute = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Vienna" }).format(new Date());
const erschienen = getBlogPosts();
const vorrat = blogPosts.filter((p) => p.publishedAt > heute);

console.log(`Stichtag ${heute}: ${erschienen.length} erschienen, ${vorrat.length} im Vorrat\n`);

/* --- Technik ------------------------------------------------------------ */
ok(new Set(blogPosts.map((p) => p.slug)).size === blogPosts.length, "keine doppelten Slugs");
for (const p of blogPosts) {
  ok(p.beschreibung.length <= 155, `Meta-Description \u2264155 (${p.slug}: ${p.beschreibung.length})`);
  ok(/^\d{4}-\d{2}-\d{2}$/.test(p.publishedAt), `Datum als JJJJ-MM-TT (${p.slug})`);
  ok(p.abschnitte.length > 0 && p.abschnitte.every((a) => a.absaetze.length > 0), `Abschnitte gefuellt (${p.slug})`);
}
ok(getAlleBlogPosts().length === blogPosts.length, "getAlleBlogPosts zeigt auch den Vorrat");

/* --- Der Vorrat darf nirgends durchscheinen ----------------------------- */
for (const p of vorrat) {
  ok(getBlogPost(p.slug) === null, `Vorrat liefert 404 (${p.slug})`);
  ok(!erschienen.some((e) => e.slug === p.slug), `Vorrat nicht in der Uebersicht (${p.slug})`);
}
for (const p of erschienen) ok(getBlogPost(p.slug) !== null, `erschienen und erreichbar (${p.slug})`);
ok(
  erschienen.every((p, i) => i === 0 || erschienen[i - 1].publishedAt >= p.publishedAt),
  "neueste zuerst sortiert",
);

/* --- Behauptungen gegen die Daten --------------------------------------- */
const text = (slug: string) => {
  const p = blogPosts.find((x) => x.slug === slug)!;
  return [p.titel, p.auszug, ...p.abschnitte.flatMap((a) => [a.titel ?? "", ...a.absaetze])].join(" ");
};

const partnerText = text("partnernetz-salzburg");
const zaehl = (b: string) => partners.filter((p) => p.branche === b).length;
ok(partners.length === 39 && partnerText.includes("39 Betriebe") && partnerText.includes("39 Namen"), `39 Partner (ist: ${partners.length})`);
ok(zaehl("Gastro") === 16 && partnerText.includes("16 Betriebe"), `16 Gastro (ist: ${zaehl("Gastro")})`);
ok(partners.filter((p) => p.standort !== null).length === 20 && partnerText.includes("Zwanzig"), "20 verortet");
ok(zaehl("Freizeit") === 5 && zaehl("Mobility") === 5, "5 Freizeit / 5 Mobility");
ok(zaehl("Institution") === 4 && zaehl("Medien") === 3 && zaehl("Handel") === 2, "4 Institution / 3 Medien / 2 Handel");
for (const n of ["Fifty 4 Burgers", "Elixhausner Wirt", "AK Salzburg", "WIFI Salzburg"])
  ok(partners.some((p) => p.name === n), `Partner existiert: ${n}`);

const jobText = text("stellen-aus-salzburg");
const echte = demoJobs.filter((j) => !j.demo && j.active);
ok(echte.length === 3 && jobText.includes("drei Stellen"), `3 aktive echte Stellen (ist: ${echte.length})`);
ok(echte.every((j) => j.applicationEmail === "office@salzburgsucht.at"), "beide Bewerbungen an office@salzburgsucht.at");
ok(echte.every((j) => j.employmentType && j.location), "jede echte Stelle hat Anstellungsart und Ort");
ok(echte.some((j) => j.company === "icmedia") && echte.some((j) => j.company === "Naya"), "icmedia und Naya genannt");
/* BranIT ist weiterhin Partner, hat aber seit 30.10. kein Inserat mehr —
   kein Beitrag darf noch eine offene Stelle dort behaupten. */
ok(!demoJobs.some((j) => j.company === "BranIT") && !blogPosts.some((p) => JSON.stringify(p).includes("BranIT")),
   "keine BranIT-Stelle mehr, in keinem Beitrag");

const geldText = text("geld-verstecken-in-salzburg");
ok(verstecke.length === 37 && verstecktePunkte.length === 37, `37 Verstecke, alle verortet (${verstecktePunkte.length}/${verstecke.length})`);
ok(geldText.includes("37 Verstecke") && !geldText.includes("36"), "Beitrag nennt 37, nicht mehr 36");

/* --- Vorratsbeitraege --------------------------------------------------- */
const karteText = text("wie-die-salzburg-karte-funktioniert");
const stufe = (g: string) => verstecke.filter((v) => v.genauigkeit === g).length;
ok(stufe("punkt") === 17 && karteText.includes("siebzehn"), `17 punktgenau (ist: ${stufe("punkt")})`);
ok(stufe("strasse") === 7 && karteText.includes("Bei sieben kennen wir nur die Stra\u00dfe"), `7 strassengenau (ist: ${stufe("strasse")})`);
ok(stufe("viertel") === 8 && karteText.includes("Bei acht nur den Stadtteil"), `8 stadtteilgenau (ist: ${stufe("viertel")})`);
ok(stufe("ort") === 5 && karteText.includes("bei f\u00fcnf nur die Gemeinde"), `5 gemeindegenau (ist: ${stufe("ort")})`);
ok(verstecke.filter((v) => v.mehrfach).length === 3, "3 Orte mit mehr als einem Versteck");
ok(verstecke.some((v) => v.name === "Bergerbr\u00e4uhofstra\u00dfe") && karteText.includes("Bergerbr\u00e4uhofstra\u00dfe"), "Bergerbraeuhofstrasse stimmt mit den Daten ueberein");

const stadtText = text("salzburg-ist-groesser-als-die-getreidegasse");
const stadt = verstecke.filter((v) => v.gebiet === "stadt").length;
const umland = verstecke.filter((v) => v.gebiet === "umland").length;
ok(stadt === 30 && stadtText.includes("30 Verstecke in der Stadt"), `30 in der Stadt (ist: ${stadt})`);
ok(umland === 7 && stadtText.includes("Sieben Verstecke lagen au\u00dferhalb"), `7 im Umland (ist: ${umland})`);

const ablaufText = text("so-laeuft-eine-zusammenarbeit");
const dauerhaft = services.filter((s) => s.featured).length;
ok(dauerhaft === 3 && ablaufText.includes("Drei Dinge machen wir dauerhaft"), `3 Kernleistungen (ist: ${dauerhaft})`);
ok(services.length - dauerhaft === 4 && ablaufText.includes("vier Anlassf\u00e4lle"), `4 Anlassfaelle (ist: ${services.length - dauerhaft})`);
ok(!/\u20ac|\bab \d/.test(ablaufText), "keine Preisangabe im Text");

/* --- "Warum Salzburgsucht?" ------------------------------------------- */
const warumText = text("warum-salzburgsucht");
ok(warumText.includes(stats.instagramFollower.wert.replace("+", "")), `Followerzahl im Text = site.ts (${stats.instagramFollower.wert})`);
for (const n of ["Sahil Barbershop", "Fifty 4 Burgers", "Salz und Zucker B\u00e4ckerei"])
  ok(partners.some((p) => p.name === n), `Beispielbetrieb ist Partner: ${n}`);
ok(!/gegr\u00fcndet|seit 20\d\d/i.test(warumText), "kein erfundenes Gruendungsdatum");

/* --- Naya-Aktion (Karte ist seit 10.10. durch Novaluna ersetzt) -------- */
const nayaText = text("zwei-matcha-um-zwei-euro-bei-naya");
ok(partners.some((p) => p.name === "Naya"), "Naya ist als Partner eingetragen");
ok(!/Rainerstra\u00dfe|Hofstallgasse/.test(nayaText), "keine Adresse im Text, solange sie ungeklaert ist");
ok(!/\d{1,2}(:|\.)\d{2}\s*Uhr/.test(nayaText), "keine erfundene Uhrzeit");
const rueckblick = text("700-matcha-bei-naya");
ok(rueckblick.includes("700"), "Rueckblick nennt die Zahl");
ok(rueckblick.includes("2. Oktober"), "Rueckblick nennt das Datum der Aktion");

/* --- Karten in "Gerade in Salzburg" ------------------------------------- */
ok(!contentKarten.some((d) => d.id === "event-naya-matcha"),
   "die abgelaufene Naya-Karte ist von der Startseite genommen");
ok(!contentKarten.some((d) => d.id === "event-novaluna-doener"),
   "die Novaluna-Karte ist von der Startseite genommen");
/* Die Code-Karte nennt vier Betriebe — im Text und im Bild. Weicht sie vom
   Uebersichtsbeitrag ab, ist eine der beiden Stellen veraltet. */
const codeKarte = contentKarten.find((d) => d.id === "aktion-code-salzburg-sucht")!;
ok(!!codeKarte && codeKarte.code === CODE, "Code-Karte traegt den Code");
for (const name of ["Soja", "Kennys"])
  ok(codeKarte.text.includes(name) && codeKarte.alt.includes(name), `Code-Karte nennt ${name} in Text und Bildbeschreibung`);
ok(existsSync(`public${codeKarte.bild}`), `Bild der Code-Karte liegt vor (${codeKarte.bild})`);
/* Kein Fehler, aber ein Hinweis: Platzhalterbilder sollen nicht liegen
   bleiben. Sie sehen aus wie Design und sind in Wahrheit eine Luecke. */
for (const k of contentKarten.filter((d) => d.bild.includes("/platzhalter/")))
  console.log(`  ! ${k.id} nutzt noch ein Platzhalterbild (${k.bild})`);

/* --- "Was nicht auf die Seite kommt" ------------------------------------ */
const regelText = text("was-nicht-auf-die-seite-kommt");
ok(Object.keys(stats).length === 1 && regelText.includes("genau eine Reichweitenzahl"),
   `genau eine belegte Kennzahl (ist: ${Object.keys(stats).length})`);
ok(demoJobs.some((j) => j.demo) && demoJobs.filter((j) => j.demo).every((j) => !j.active),
   "Demo-Inserate existieren, sind aber abgeschaltet");
const sz = blogPosts.find((p) => p.slug === "salz-und-zucker-linzergasse")!;
ok(sz.abschnitte.flatMap((a) => a.absaetze).join(" ").includes("Eröffnungsdatum steht noch nicht fest"),
   "Salz & Zucker hat weiterhin kein Datum");

/* --- SEO-Beitraege vom Oktober ------------------------------------------ */
const werbung = text("werbung-in-salzburg-lokale-reichweite");
ok(werbung.includes(stats.instagramFollower.wert.replace("+", "")), `Werbebeitrag nennt ${stats.instagramFollower.wert}`);
ok(werbung.includes("37 Orte") && verstecke.length === 37, "Werbebeitrag: 37 Orte auf der Karte");
ok(werbung.includes("39 Betriebe") && partners.length === 39, "Werbebeitrag: 39 Partner");

const anzeige = text("stellenanzeige-salzburg-schalten");
for (const firma of ["icmedia", "Naya", "Fifty 4 Burgers"])
  ok(anzeige.includes(firma) && echte.some((j) => j.company === firma), `Stellenbeitrag nennt echte Firma: ${firma}`);
ok(anzeige.includes("Voll- oder Teilzeit") && echte.some((j) => j.employmentType === "Voll- oder Teilzeit"),
   "Stellenbeitrag: Anstellungsart stimmt mit dem Inserat ueberein");

const wen = text("mr-wen-salzburg");
/* Mr. Wen und KOI sind seit 10.12.2026 aus den laufenden Aktionen raus.
   Die Beitraege bleiben erreichbar und muessen das selbst sagen. */
ok(wen.includes("Diese Aktion ist beendet"), "Mr.-Wen-Beitrag sagt, dass die Aktion beendet ist");
ok(!contentKarten.some((d) => d.id === "gastro-mr-wen"), "Mr.-Wen-Karte ist von der Startseite genommen");
for (const k of contentKarten)
  ok(!k.text.includes("Mr. Wen") && !k.text.includes("KOI"),
     `Keine Karte nennt noch Mr. Wen oder KOI (${k.id})`);

const umlandText = text("salzburg-umland-flachgau-tennengau");
ok(umlandText.includes("sieben im Umland") && verstecke.filter((v) => v.gebiet === "umland").length === 7,
   "Umland-Beitrag: sieben Verstecke ausserhalb der Stadt");
for (const n of ["Elixhausner Wirt", "Jumpdome Salzburg", "Chef Döner Bergheim"])
  ok(partners.some((p) => p.name === n), `Umland-Beitrag: Partner existiert (${n})`);

/* --- Beitraege vom 02.10. ----------------------------------------------- */
const fifty = text("fifty-4-burgers-linzer-gasse");
const fiftyStelle = echte.find((j) => j.company === "Fifty 4 Burgers");
ok(!!fiftyStelle, "Fifty 4 Burgers hat ein aktives Inserat");
ok(fifty.includes("Voll- oder Teilzeit") && fiftyStelle?.employmentType === "Voll- oder Teilzeit",
   "Fifty-Beitrag: Anstellungsart wie im Inserat");
ok(fifty.includes("Linzer Gasse") && partners.some((p) => p.name === "Fifty 4 Burgers"),
   "Fifty-Beitrag: Betrieb ist Partner, Ort genannt");
ok(!/Pommes|Sauce|Men\u00fc|schmeckt|beste[rn]? Burger/i.test(fifty),
   "Fifty-Beitrag behauptet nichts ueber die Speisekarte");

const gewinn = text("gewinnspiele-mit-lokalen-betrieben");
ok(partners.some((p) => p.name === "Jumpdome Salzburg"), "JumpDome ist als Partner eingetragen");
ok(gewinn.includes("zehn Tickets"), "Gewinnspiel-Beitrag nennt die Zahl aus dem Beitragsbild");
ok(services.some((x) => x.slug === "gewinnspiele" && x.bild), "Leistung 'Gewinnspiele' hat das Beispielbild, auf das der Text verweist");

/* --- Oktober-Beitraege --------------------------------------------------- */
const doener = text("zwei-doener-zwei-euro-novaluna");
ok(doener.includes("18. Oktober"), "Ankuendigungsbeitrag nennt den Aktionstag");
ok(doener.includes("Rainerstraße 27"), "Ankuendigungsbeitrag nennt die Adresse");
ok(/nicht ab diesem Tag|ausschließlich am 18/.test(doener),
   "Ankuendigungsbeitrag stellt klar, dass es nur dieser eine Tag war");
ok(!/\d{1,2}(:|\.)\d{2}\s*Uhr/.test(doener), "keine erfundene Uhrzeit im Doener-Beitrag");
ok(!blogPosts.some((p) => JSON.stringify(p).includes("17. Oktober")),
   "kein Beitrag nennt mehr den verworfenen Termin");

/* Der Novaluna-Rueckblick steht seit 30.10. nicht mehr auf der Startseite,
   der Beitrag selbst aber weiterhin im Blog. */
const doenerRueckblick = text("800-doener-novaluna-eroeffnung");
ok(doenerRueckblick.includes("800") && doenerRueckblick.includes("18. Oktober"),
   "Rueckblick nennt Zahl und Tag");
ok(doenerRueckblick.includes("700"), "Rueckblick stellt den Bezug zur Naya-Aktion her");
ok(/Planung und Ablauf lagen bei Salzburgsucht/.test(doenerRueckblick) &&
   /Videodreh/.test(doenerRueckblick) && /Sicherheitspersonal/.test(doenerRueckblick),
   "Rueckblick nennt Planung, Dreh und Sicherheitspersonal als Leistung");

const oktober = text("salzburg-im-oktober-2026");
ok(oktober.includes(CODE), "Monatsuebersicht nennt den Code");
ok(oktober.includes("Die Aktionen bei Mr. Wen und KOI sind beendet"),
   "Oktoberuebersicht sagt, dass die Aktionen beendet sind");
ok(oktober.includes("37 Verstecke") && verstecke.length === 37, "Monatsuebersicht: 37 Verstecke");
for (const ort of ["Maxglan", "Mirabell", "Kaigasse", "Himmelreich"])
  ok(oktober.includes(ort), `Monatsuebersicht nennt Standort ${ort}`);

/* --- Aktionsbeitraege vom 23.10. ----------------------------------------
   Drei Beitraege, die denselben Code tragen wie die Mr.-Wen-Karte. Wenn der
   Code je wechselt, faellt es hier auf und nicht erst an der Theke. */
const soja = text("soja-salzburg-edamame");
const koi = text("koi-salzburg-gratis-getraenk");
const kennys = text("kennys-salzburg-smoothie");
for (const [name, t] of [["Soja", soja], ["KOI", koi], ["Kennys", kennys]] as const)
  ok(t.includes(CODE), `${name}-Beitrag nennt den Code`);
ok(koi.includes("Diese Aktion ist beendet"), "KOI-Beitrag sagt, dass die Aktion beendet ist");
ok(soja.includes("Edamame") && soja.includes("50 €"), "Soja-Beitrag: Edamame und 50-Euro-Gutschein");
ok(koi.includes("Rainerstraße") && partners.some((p) => p.name === "KOI Salzburg"),
   "KOI-Beitrag: Partner existiert, Standort wie in den Partnerdaten");
ok(koi.includes("nicht auf der Karte") && koi.includes("50 €"), "KOI-Beitrag: Getraenk ausser Karte, 50-Euro-Gutschein");
/* Kennys verlost ZWEIMAL 25 EUR, nicht 50 — der haeufigste Fehler beim
   Abschreiben von einem Beitrag in den naechsten. */
ok(kennys.includes("je 25 €") && !kennys.includes("50 €"), "Kennys-Beitrag: zweimal 25 €, kein 50-Euro-Gutschein");
ok(kennys.includes("mittleren Smoothie"), "Kennys-Beitrag: mittlerer Smoothie");
ok(wen.includes("folgen"), "Mr.-Wen-Beitrag nennt das Folgen als damalige Bedingung");

/* --- Uebersicht ueber die Code-Aktionen ---------------------------------
   Der Sammelbeitrag wiederholt Konditionen, die anderswo stehen. Genau das
   ist die Stelle, an der etwas still falsch wird, wenn sich eine Aktion
   aendert — also wird jede Angabe gegen den Einzelbeitrag geprueft. */
const uebersicht = text("code-salzburg-sucht-vorteile");
ok(uebersicht.includes(CODE), "Uebersicht nennt den Code");
for (const name of ["Soja", "Kennys"])
  ok(uebersicht.includes(name), `Uebersicht nennt ${name}`);
/* Mr. Wen und KOI duerfen nur noch unter "Beendet" vorkommen, nicht mehr
   als laufende Aktion. */
ok(uebersicht.includes("Nicht mehr dabei sind Mr. Wen und KOI"),
   "Uebersicht nennt Mr. Wen und KOI als beendet");
ok(!uebersicht.includes("Frühlingsrollen") && !uebersicht.includes("Getränk"),
   "Uebersicht beschreibt die beendeten Aktionen nicht mehr");
ok(uebersicht.includes("Edamame") && soja.includes("Edamame"), "Uebersicht/Soja: Edamame");
ok(uebersicht.includes("mittlerer Smoothie") && kennys.includes("mittleren Smoothie"), "Uebersicht/Kennys: mittlerer Smoothie");
ok(uebersicht.includes("je 25 €") && kennys.includes("je 25 €"), "Uebersicht/Kennys: zweimal 25 €");

for (const s of ["mr-wen-salzburg", "soja-salzburg-edamame", "kennys-salzburg-smoothie", "koi-salzburg-gratis-getraenk"])
  ok(!!getBlogPost(s), `Uebersicht: Einzelbeitrag ${s} ist veroeffentlicht`);

/* --- Novemberuebersicht und Naya-Portraet (15.11.) -----------------------
   Die Monatsuebersicht wiederholt Konditionen, Stellen und Zahlen, die
   anderswo stehen — also wird jede gegen ihre Quelle geprueft. */
const november = text("salzburg-im-november-2026");
ok(november.includes(CODE), "Novemberuebersicht nennt den Code");
ok(november.includes("Die Aktionen bei Mr. Wen und KOI sind beendet"),
   "Novemberuebersicht sagt, dass die Aktionen beendet sind");
for (const name of ["Mr. Wen", "Soja", "Kennys", "KOI"])
  ok(november.includes(name), `Novemberuebersicht nennt ${name}`);
ok(november.includes("37 Verstecke") && verstecke.length === 37, "Novemberuebersicht: 37 Verstecke");
ok(november.includes("drei Stellen") && echte.length === 3, `Novemberuebersicht: drei offene Stellen (ist: ${echte.length})`);
for (const j of echte)
  ok(november.includes(j.company) && november.includes(j.employmentType),
     `Novemberuebersicht: ${j.company} mit Anstellungsart ${j.employmentType}`);
ok(november.includes("je 25 €") && kennys.includes("je 25 €"), "Novemberuebersicht: zweimal 25 € bei Kennys");

const nayaPortraet = text("naya-salzburg-matcha");
ok(partners.some((p) => p.name === "Naya"), "Naya-Portraet: Partner existiert");
ok(!/Rainerstra\u00dfe 24|Hofstallgasse/.test(nayaPortraet), "Naya-Portraet: keine ungeklaerte Adresse");
ok(nayaPortraet.includes("700") && nayaPortraet.includes("2. Oktober") && rueckblick.includes("700"),
   "Naya-Portraet: Zahl und Datum wie im Aktionsrueckblick");
const nayaStelle = echte.find((j) => j.company === "Naya")!;
ok(!!nayaStelle && nayaPortraet.includes(nayaStelle.employmentType) && nayaPortraet.includes("Barista"),
   "Naya-Portraet: offene Stelle stimmt mit dem Inserat ueberein");
ok(nayaPortraet.includes(stats.instagramFollower.wert.replace("+", "")),
   `Naya-Portraet nennt ${stats.instagramFollower.wert}`);

/* --- Adventskalender (24.11.) -------------------------------------------
   Ein Werbebeitrag fuer Betriebe ist die Stelle, an der am ehesten eine
   Zusage hineinrutscht, die niemand gegeben hat. */
const advent = text("adventskalender-salzburg-unternehmen");
ok(advent.includes("1. Dezember") && advent.includes("24"), "Adventskalender: Zeitraum und Zahl der Tuerchen");
ok(advent.includes("office@salzburgsucht.at"), "Adventskalender nennt die Kontaktadresse");
ok(advent.includes(stats.instagramFollower.wert.replace("+", "")),
   `Adventskalender nennt ${stats.instagramFollower.wert}`);
/* Keine Preise, kein zweiter Reichweitenwert, keine Betriebe, die nicht
   schon als Partner eingetragen sind. */
ok(!/\d+\s*(€|EUR|Euro)/.test(advent), "Adventskalender nennt keinen Preis");
ok(!/\b\d{3,}(\.\d{3})*\s*(Aufrufe|Views|Reichweite|Impressionen)/i.test(advent),
   "Adventskalender nennt keine erfundene Reichweitenzahl");

/* --- Adventstuerchen ----------------------------------------------------
   Ein Gewinnspielbeitrag darf nichts zusagen, was nicht zugesagt wurde:
   kein Geldwert, kein Teilnahmeschluss, der nirgends steht. */
const tuerchen1 = text("adventskalender-tuerchen-1-mozart-car-clean");
ok(partners.some((p) => p.name === "Mozart Car Clean") && tuerchen1.includes("Mozart Car Clean"),
   "Tuerchen 1: Betrieb ist als Partner eingetragen");
ok(tuerchen1.includes("Immo Carwash"), "Tuerchen 1 nennt den Ort der Waesche");
ok(!/\d+\s*(€|EUR|Euro)/.test(tuerchen1), "Tuerchen 1 nennt keinen Geldwert");
/* Der Teilnahmeschluss steht auf den Kanaelen, nicht hier — der Beitrag
   verweist darauf, statt ein Datum zu behaupten. */
ok(!tuerchen1.includes("Teilnahmeschluss") && tuerchen1.includes("bis wann ihr dabei sein könnt"),
   "Tuerchen 1 verweist fuer die Frist auf die Kanaele");
ok(advent.includes("24") && tuerchen1.includes("23 Türchen"),
   "Tuerchen 1 rechnet richtig weiter: 24 minus das erste");

const tuerchen2 = text("adventskalender-tuerchen-2-erciyes");
ok(tuerchen2.includes("Erciyes Restaurant"), "Tuerchen 2 nennt den Betrieb");
ok(tuerchen2.includes("je 50 €") && tuerchen2.includes("Kommentaren") && tuerchen2.includes("im Laden"),
   "Tuerchen 2: zwei Gutscheine auf zwei Wegen");
ok(tuerchen2.includes("12. Dezember"), "Tuerchen 2 nennt den Tag der Neueroeffnung");
/* Keine Adresse, solange keine vorliegt — und keine Teilnahmefrist, die
   nirgends steht. */
ok(!/stra\u00dfe|gasse|platz/i.test(tuerchen2), "Tuerchen 2 nennt keine erfundene Adresse");
ok(!tuerchen2.includes("Teilnahmeschluss"), "Tuerchen 2 behauptet keine Frist");
ok(tuerchen2.includes("22 Türchen") && tuerchen1.includes("23 Türchen"),
   "Die Tuerchen zaehlen richtig herunter");

/* Alle Tuerchen zaehlen gemeinsam herunter: am Tag N sind 24 - N offen.
   Einmal falsch abgeschrieben, und der Kalender widerspricht sich selbst. */
const tuerchenSlugs: Record<number, string> = {
  1: "adventskalender-tuerchen-1-mozart-car-clean",
  2: "adventskalender-tuerchen-2-erciyes",
  3: "adventskalender-tuerchen-3-wolfgangsee",
  4: "adventskalender-tuerchen-4-level-up",
  5: "adventskalender-tuerchen-5-zwei-gutscheine",
  6: "adventskalender-tuerchen-6-gaudicard",
  7: "adventskalender-tuerchen-7-koi",
  8: "adventskalender-tuerchen-8-europark",
  9: "adventskalender-tuerchen-9-reisegutschein",
  10: "adventskalender-tuerchen-10-ninjas-jetzt",
};
for (const [tag, slug] of Object.entries(tuerchenSlugs)) {
  const n = Number(tag);
  const post = getBlogPost(slug);
  ok(!!post, `Tuerchen ${n}: Beitrag ist veroeffentlicht`);
  ok(post?.publishedAt === `2026-12-${String(n).padStart(2, "0")}`,
     `Tuerchen ${n}: Datum passt zum Tag (ist: ${post?.publishedAt})`);
  ok(text(slug).includes(`${24 - n} Türchen`),
     `Tuerchen ${n}: noch ${24 - n} offen`);
}
/* Partner, die in einem Tuerchen vorkommen, stehen auch im Partnernetz. */
for (const [slug, name] of [
  ["adventskalender-tuerchen-4-level-up", "Level UP"],
  ["adventskalender-tuerchen-7-koi", "KOI Salzburg"],
  ["adventskalender-tuerchen-10-ninjas-jetzt", "Ninjas Jetzt"],
] as const)
  ok(partners.some((p) => p.name === name), `${slug}: ${name} ist Partner`);

/* --- Die neuen Karten ---------------------------------------------------- */
const erciyesKarte = contentKarten.find((d) => d.id === "event-erciyes-eroeffnung")!;
ok(!!erciyesKarte && erciyesKarte.text.includes("12. Dezember"), "Karte nennt den Eroeffnungstag");
const salzKarte = contentKarten.find((d) => d.id === "gastro-salz-und-zucker-linzergasse")!;
ok(!!salzKarte && salzKarte.text.includes("Linzergasse 2"), "Karte nennt den neuen Standort");
for (const k of [erciyesKarte, salzKarte])
  ok(existsSync(`public${k.bild}`), `Bild der Karte liegt vor (${k.bild})`);
/* Eine Karte, die einen Tag ankuendigt, darf nach dem Tag nicht so stehen
   bleiben — dieselbe Falle wie bei Naya und Novaluna. */
if (heuteIso() > "2026-12-12")
  console.log("  ! Die Erciyes-Karte kuendigt den 12.12. noch an — umschreiben oder ersetzen");

/* --- Die beiden Eroeffnungen (10.12.) ------------------------------------ */
const erciyes = text("erciyes-restaurant-neueroeffnung");
ok(erciyes.includes("12. Dezember") && tuerchen2.includes("12. Dezember"),
   "Erciyes: Eroeffnungstag steht im Beitrag und im Tuerchen gleich");
ok(erciyes.includes("Elisabethstraße 8b") && erciyesKarte.text.includes("Elisabethstraße 8b"),
   "Erciyes: Adresse steht im Beitrag und auf der Karte gleich");
const salz2 = text("salz-und-zucker-linzergasse-2-neueroeffnung");
ok(salz2.includes("Linzergasse 2"), "Salz und Zucker: Adresse steht im Beitrag");
ok(salz2.includes("10. Dezember") && salzKarte.text.includes("10. Dezember"),
   "Salz und Zucker: Eroeffnungstag im Beitrag und auf der Karte gleich");

/* --- Der Datenschutz-Beitrag darf der Datenschutzerklaerung nicht widersprechen */
const dsq = readFileSync("src/app/datenschutz/page.tsx", "utf8");
ok(dsq.includes("Derzeit kein Analysedienst"), "Datenschutz sagt weiterhin: kein Analysedienst");
ok(dsq.includes("openfreemap.org"), "Datenschutz nennt weiterhin OpenFreeMap");
ok(dsq.includes("Supabase"), "Datenschutz nennt Supabase als vorbereitet");
const unt = readFileSync("src/app/unternehmen/page.tsx", "utf8");
ok(unt.includes("Preise stehen bewusst nicht auf der Seite"), "Unternehmensseite hat weiterhin keine Preisliste");

console.log(fehler === 0 ? "\nalles stimmt" : `\n${fehler} Abweichung(en)`);
process.exit(fehler === 0 ? 0 : 1);
