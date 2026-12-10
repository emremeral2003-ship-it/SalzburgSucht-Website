/**
 * Blogbeitraege der Website.
 *
 * Bewusst als Datei statt CMS: Eine Handvoll Beitraege braucht keine
 * Datenbank, und jeder neue Beitrag ist ein Eintrag hier plus automatisch
 * eine Seite unter /blog/[slug]. Wenn der Blog waechst, ist der Wechsel auf
 * Supabase dieselbe Bewegung wie bei den Jobs (Repository-Schicht, Seiten
 * bleiben unveraendert).
 *
 * INHALTLICHE REGEL wie ueberall auf der Seite: keine erfundenen Fakten.
 * Jeder Beitrag stuetzt sich auf Belegtes — die Karte, die Kanaele, die
 * Ankuendigungen von Emre. Was nicht feststeht (Eroeffnungstag
 * Linzergasse), steht auch so im Text.
 *
 * scripts/pruefe-blog.mts vergleicht die Zahlen in den Texten mit den
 * Datendateien. Wer eine Zahl aendert, aendert die Behauptung dort mit.
 *
 * ----------------------------------------------------------------------------
 * VORRAT: BEITRAEGE MIT DATUM IN DER ZUKUNFT
 * ----------------------------------------------------------------------------
 * `publishedAt` ist kein Vermerk, sondern ein Schalter. Ein Beitrag, dessen
 * Datum noch nicht erreicht ist, existiert fuer die Website nicht: Er fehlt
 * in der Uebersicht, in "Weiterlesen", in der Sitemap, und seine eigene
 * Adresse liefert 404. Am Stichtag erscheint er von selbst.
 *
 * Damit das ohne neuen Deploy funktioniert, stehen die Blogseiten auf
 * `revalidate` (siehe src/app/blog/page.tsx). Sie bauen sich stuendlich neu;
 * spaetestens eine Stunde nach Mitternacht ist ein faelliger Beitrag da.
 *
 * WARUM UEBERHAUPT: Sonst muesste jemand am Erscheinungstag am Rechner
 * sitzen und pushen. Beitraege im Vorrat lassen sich stattdessen in Ruhe
 * schreiben, gemeinsam durchsehen und dann liegen lassen.
 *
 * EIN DATUM VERSCHIEBEN oder einen Beitrag zurueckziehen heisst: hier die
 * Zeile `publishedAt` aendern und pushen. Mehr ist es nicht.
 *
 * VORSICHT: Ein Beitrag im Vorrat ist trotzdem im Quelltext des Repositories
 * lesbar. Fuer Geplantes, das niemand vorher wissen darf — ein Versteck, ein
 * Eroeffnungstermin unter Verschluss — ist das hier der falsche Ort.
 */

export type BlogAbschnitt = {
  /** Zwischenueberschrift. `null` fuer den Einstiegsabsatz. */
  titel: string | null;
  absaetze: string[];
};

/** Ein Bild mit Beschreibung. `alt` ist Pflicht, nicht Zierde: Ohne sie ist
    das Bild fuer Screenreader und bei einem Ladefehler schlicht nicht da. */
export type BlogBild = {
  bild: string;
  alt: string;
  /**
   * Die echten Masse der Datei.
   *
   * Sie stehen hier, damit die Galerie jedes Bild in seinem eigenen
   * Seitenverhaeltnis zeigen kann. Vorher lagen alle in demselben hochkanten
   * Rahmen und wurden beschnitten — bei einem Querformat heisst das, dass
   * links und rechts genau das wegfaellt, wofuer man es aufgenommen hat.
   */
  breite: number;
  hoehe: number;
};

export type BlogPost = {
  slug: string;
  titel: string;
  /** Max. 155 Zeichen — geht in die Meta-Description. */
  beschreibung: string;
  kategorie: "Community" | "Gastro" | "Jobs" | "Für Unternehmen" | "Hinter den Kulissen";
  /**
   * Erscheinungstag als `JJJJ-MM-TT`.
   *
   * Liegt er in der Zukunft, ist der Beitrag noch nicht veroeffentlicht —
   * siehe den Kopf dieser Datei.
   */
  publishedAt: string;
  /** Anreisser fuer die Uebersichtsseite. */
  auszug: string;
  abschnitte: BlogAbschnitt[];
  /** Aufmacher: steht oben im Beitrag und als Vorschau in der Uebersicht. */
  cover?: BlogBild;
  /**
   * Weitere Bilder, als Raster unter dem Text.
   *
   * Bewusst am Ende und nicht zwischen den Abschnitten: Ein Beitrag, der
   * zwischen jedem Absatz ein Bild hat, liest sich nicht mehr — und die
   * Bildergroesse muesste dann je Stelle anders sein.
   */
  galerie?: BlogBild[];
};

export const blogPosts: BlogPost[] = [
  {
    /* Tuerchen 6: fuenf Gaudicards, gemeinsam mit Gaudicard. Was genau auf
       der Karte drauf ist und wie lange sie gilt, liegt uns nicht vor. */
    slug: "adventskalender-tuerchen-6-gaudicard",
    titel: "Sechstes Türchen: fünf Gaudicards",
    beschreibung:
      "Hinter dem sechsten Türchen stecken fünf Gaudicards — gemeinsam mit Gaudicard verlost.",
    kategorie: "Community",
    publishedAt: "2026-12-06",
    auszug:
      "Fünf Gewinner statt einem: Hinter dem sechsten Türchen liegen fünf Gaudicards.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Das sechste Türchen machen wir gemeinsam mit Gaudicard: Verlost werden fünf Gaudicards.",
        ],
      },
      {
        titel: "Fünfmal statt einmal",
        absaetze: [
          "Bei den meisten Türchen gibt es einen Gewinner. Hier sind es fünf — die Chance ist also deutlich besser als an den Tagen davor.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum sechsten Türchen auf unseren Kanälen. Dort steht auch, bis wann die Teilnahme läuft und was auf der Karte drauf ist.",
          "Die Gewinner geben wir über dieselben Kanäle bekannt — nie per E-Mail, nie mit der Frage nach Daten oder einer Zahlung.",
        ],
      },
      {
        titel: "18 Türchen sind noch offen",
        absaetze: [
          "Drei Viertel des Kalenders liegen noch vor uns.",
        ],
      },
    ],
  },
  {
    /* Tuerchen 7: All you can eat fuer zwei bei KOI Salzburg. KOI steht als
       Partner mit Standort Rainerstraße in partners.ts. */
    slug: "adventskalender-tuerchen-7-koi",
    titel: "Siebtes Türchen: All you can eat für zwei bei KOI",
    beschreibung:
      "Hinter dem siebten Türchen steht KOI Salzburg: All you can eat für zwei Personen in der Rainerstraße.",
    kategorie: "Community",
    publishedAt: "2026-12-07",
    auszug:
      "Essen für zwei, ohne auf die Karte zu schauen: Das siebte Türchen gehört KOI.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Hinter dem siebten Türchen steht KOI Salzburg in der Rainerstraße — mit All you can eat für zwei Personen.",
        ],
      },
      {
        titel: "Zwei Personen, keine Rechnung im Kopf",
        absaetze: [
          "Das ist der Gewinn, bei dem man wirklich etwas davon hat: zu zweit hingehen und bestellen, ohne mitzurechnen.",
          "KOI in der Rainerstraße kennt ihr vielleicht schon von unseren Kanälen — dort haben wir im Herbst die Aktion mit dem Getränk gemacht, das auf keiner Karte stand.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum siebten Türchen auf unseren Kanälen. Dort steht auch, bis wann die Teilnahme läuft und wie der Gewinn eingelöst wird.",
        ],
      },
      {
        titel: "17 Türchen sind noch offen",
        absaetze: [
          "Und am 24. ist Schluss — jeden Tag ein Betrieb, kein Tag doppelt.",
        ],
      },
    ],
  },
  {
    /* Tuerchen 8: 50 EUR in zehn Gutscheinen zu je 10 EUR, gemeinsam mit
       dem Europark. Die Aufteilung ist Emres Angabe vom 10.12. */
    slug: "adventskalender-tuerchen-8-europark",
    titel: "Achtes Türchen: 50 € in Zehnern für den Europark",
    beschreibung:
      "Hinter dem achten Türchen stecken 50 € in 10-€-Gutscheinen für den Europark — gemeinsam mit dem Europark verlost.",
    kategorie: "Community",
    publishedAt: "2026-12-08",
    auszug:
      "50 € für den Europark, aufgeteilt in Zehner — damit man sie nicht an einem Nachmittag los ist.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Das achte Türchen machen wir gemeinsam mit dem Europark: Verlost werden 50 € in Gutscheinen zu je 10 €.",
        ],
      },
      {
        titel: "Warum Zehner und nicht ein Fünfziger",
        absaetze: [
          "Weil fünf einzelne Gutscheine fünf Gelegenheiten sind statt einer. Ein einzelner Fünfziger ist an einem Samstag weg; fünf Zehner reichen über Wochen — oder man gibt drei davon weiter.",
          "Für einen Dezembergewinn ist das die praktischere Form, gerade wenn man ohnehin noch Geschenke zu besorgen hat.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum achten Türchen auf unseren Kanälen. Dort steht auch, bis wann die Teilnahme läuft.",
          "Die Gewinner geben wir über dieselben Kanäle bekannt. Wir schreiben niemanden per E-Mail an und fragen nie nach Daten oder einer Zahlung.",
        ],
      },
      {
        titel: "16 Türchen sind noch offen",
        absaetze: [
          "Zwei Drittel des Kalenders liegen noch vor uns.",
        ],
      },
    ],
  },
  {
    /* Tuerchen 9: Reisegutschein ueber 100 EUR, gemeinsam mit
       emscape.reisen. Wofuer der Gutschein genau gilt, liegt nicht vor. */
    slug: "adventskalender-tuerchen-9-reisegutschein",
    titel: "Neuntes Türchen: Reisegutschein über 100 €",
    beschreibung:
      "Hinter dem neunten Türchen steckt der größte Gewinn bis hierher: ein Reisegutschein über 100 € mit emscape.reisen.",
    kategorie: "Community",
    publishedAt: "2026-12-09",
    auszug:
      "Ein Gutschein, der nicht in Salzburg endet: 100 € für eine Reise, mit emscape.reisen.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Das neunte Türchen machen wir gemeinsam mit emscape.reisen: Verlost wird ein Reisegutschein im Wert von 100 €.",
        ],
      },
      {
        titel: "Der erste Gewinn, der aus Salzburg hinausführt",
        absaetze: [
          "Alles bisher im Kalender war etwas, das man hier einlöst — ein Essen, eine Karte, eine Wäsche. Dieser Gutschein ist das Gegenteil: Er zählt erst, wenn man wegfährt.",
          "Für den Jänner, in dem in Salzburg bekanntlich wenig los ist, ist das kein schlechter Zeitpunkt.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum neunten Türchen auf unseren Kanälen. Dort steht auch, bis wann die Teilnahme läuft und wofür der Gutschein eingelöst werden kann.",
        ],
      },
      {
        titel: "15 Türchen sind noch offen",
        absaetze: [
          "Und die zweite Hälfte des Kalenders fängt gerade erst an.",
        ],
      },
    ],
  },
  {
    /* Tuerchen 10: Gutschein ueber 75 EUR fuer Ninjas Jetzt — steht als
       Partner mit Standort Röcklbrunnstraße in partners.ts. */
    slug: "adventskalender-tuerchen-10-ninjas-jetzt",
    titel: "Zehntes Türchen: 75 € für Ninjas Jetzt",
    beschreibung:
      "Hinter dem zehnten Türchen steckt ein Gutschein über 75 € für Ninjas Jetzt — gemeinsam mit Ninjas Jetzt verlost.",
    kategorie: "Community",
    publishedAt: "2026-12-10",
    auszug:
      "75 € für einen Nachmittag, an dem sich die Kinder auspowern und nicht ihr.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Das zehnte Türchen machen wir gemeinsam mit Ninjas Jetzt: Verlost wird ein Gutschein über 75 €.",
        ],
      },
      {
        titel: "Ein Gewinn für die Weihnachtsferien",
        absaetze: [
          "Der Zeitpunkt passt: In zwei Wochen beginnen die Ferien, und dann stellt sich in vielen Haushalten dieselbe Frage — was macht man an einem Nachmittag, an dem es draußen nass ist und drinnen zu eng wird.",
          "Ninjas Jetzt findet ihr in der Röcklbrunnstraße, also mitten in der Stadt und nicht am anderen Ende des Landes.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum zehnten Türchen auf unseren Kanälen. Dort steht auch, bis wann die Teilnahme läuft.",
          "Die Gewinner geben wir über dieselben Kanäle bekannt — nie per E-Mail, nie mit der Frage nach Daten oder einer Zahlung.",
        ],
      },
      {
        titel: "14 Türchen sind noch offen",
        absaetze: [
          "Alle bisherigen stehen hier im Blog, von Türchen eins bis heute.",
        ],
      },
    ],
  },
  {
    /* Neueroeffnung Erciyes am 12.12.2026, angesagt von Emre am 10.12.

       ANGABEN AUS DEM GRAND-OPENING-REEL (Erciyes_Grand-Opening_Reel_v01):
       "Frühstück · Türkische Küche · Café" steht so auf der Leuchtschrift,
       "-50 % auf alle Speisen" und "Sulu Yemek, İskender, Beyti, Yaprak
       Döner" stehen als Einblendung im Reel. Das Reel ist eine v01 —
       wenn sich daran etwas aendert, aendert sich dieser Text mit.

       ADRESSE aus der Endkarte desselben Reels: "Elisabethstrasse 8b,
       5020 Salzburg", zusammen mit "Grand Opening Samstag 12.12." und
       "-50 % auf alle Speisen". Das Cover ist ein Standbild aus dem Reel,
       auf 4:5 beschnitten — seit 10.12. der Innenraum statt des Eingangs
       bei Nacht (Emres Wunsch). */
    slug: "erciyes-restaurant-neueroeffnung",
    titel: "Erciyes Restaurant: Neueröffnung am 12. Dezember",
    beschreibung:
      "Türkische Küche, Frühstück und Café: Am 12. Dezember eröffnet das Erciyes Restaurant neu — zur Eröffnung mit 50 % auf alle Speisen.",
    kategorie: "Gastro",
    publishedAt: "2026-12-10",
    auszug:
      "Am Samstag sperrt das Erciyes Restaurant neu auf — mit einem Eröffnungsangebot, das man sich im Kalender anstreichen sollte.",
    cover: {
      bild: "/images/erciyes-eroeffnung.jpg",
      alt: "Innenraum des Erciyes Restaurant: gedeckter Holztisch mit grünen Samtstühlen vor einer Marmorwand, daneben ein Kinderhochstuhl",
      breite: 1080,
      hoehe: 1350,
    },
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Am Samstag, dem 12. Dezember, eröffnet das Erciyes Restaurant neu — in der Elisabethstraße 8b in Salzburg. Über dem Eingang steht in drei Worten, worum es geht: Frühstück, türkische Küche, Café.",
        ],
      },
      {
        titel: "Zur Eröffnung: 50 % auf alle Speisen",
        absaetze: [
          "Am Eröffnungstag gibt es die halbe Karte — und zwar wörtlich: 50 % auf alle Speisen. Nicht auf ein Gericht, nicht auf ein Menü, auf alles.",
          "Wer so etwas schon einmal in Salzburg mitgemacht hat, weiß, was das heißt: früh kommen oder Zeit mitbringen.",
        ],
      },
      {
        titel: "Was es gibt",
        absaetze: [
          "Jeden Tag frisch gekocht: Sulu Yemek, also türkische Hausmannskost mit Sauce, dazu İskender, Beyti und Yaprak Döner. Morgens läuft das Haus als Frühstückslokal, tagsüber als Café.",
          "Das ist der Unterschied zu einem reinen Imbiss: Man setzt sich hin, isst von einem Teller und bleibt sitzen.",
        ],
      },
      {
        titel: "Wo es ist",
        absaetze: [
          "Elisabethstraße 8b, 5020 Salzburg — also in der Elisabeth-Vorstadt, ein paar Minuten vom Hauptbahnhof.",
        ],
      },
      {
        titel: "Und das zweite Türchen",
        absaetze: [
          "Erciyes war schon im Adventskalender: Hinter dem zweiten Türchen am 2. Dezember standen zwei Gutscheine über je 50 €. Die Eröffnung ist jetzt der passende Anlass, einen davon einzulösen.",
        ],
      },
    ],
  },
  {
    /* Salz und Zucker, Neueroeffnung Linzergasse 2 — angesagt von Emre am
       10.12.2026. Der Beitrag vom 27.08. hatte das Datum offengelassen
       ("steht noch nicht fest"). Seit 10.12.2026 ist offen — Emre am
       Eroeffnungstag selbst. Cover ist das vorhandene Foto aus der
       Auslage. */
    slug: "salz-und-zucker-linzergasse-2-neueroeffnung",
    titel: "Salz und Zucker hat in der Linzergasse 2 aufgesperrt",
    beschreibung:
      "Die Bäckerei Salz und Zucker hat ihren neuen Standort in der Linzergasse 2 aufgesperrt — mitten in der Neustadt, wo die Frequenz ohnehin ist.",
    kategorie: "Gastro",
    publishedAt: "2026-12-10",
    auszug:
      "Aus dem angekündigten Standort ist ein offener geworden: Linzergasse 2, seit heute.",
    cover: {
      bild: "/images/salz-und-zucker-auslage.jpg",
      alt: "Hand mit Zange nimmt ein Schoko-Croissant aus der Auslage einer Bäckerei, dahinter weitere Gebäckstücke",
      breite: 569,
      hoehe: 711,
    },
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Im August haben wir über den geplanten Standort der Bäckerei Salz und Zucker in der Linzergasse geschrieben — ohne Hausnummer und ohne Datum, weil beides noch nicht feststand. Jetzt steht beides fest, und zwar gleichzeitig: Linzergasse 2, und seit heute ist offen. Der 10. Dezember war der erste Tag.",
        ],
      },
      {
        titel: "Warum die Adresse etwas aussagt",
        absaetze: [
          "Linzergasse 2 ist das Ende der Gasse direkt an der Staatsbrücke — also die Stelle, an der jeder vorbeikommt, der von der Altstadt in die Neustadt geht. Es gibt in Salzburg wenige Lagen, an denen so viele Leute an einem Schaufenster vorbeilaufen, ohne es sich vorgenommen zu haben.",
          "Für eine Bäckerei ist das die halbe Miete: Man muss niemanden überzeugen herzukommen, man muss nur gut riechen.",
        ],
      },
      {
        titel: "Am ersten Tag",
        absaetze: [
          "Die ersten Tage einer Bäckerei sind die, an denen sich entscheidet, wer wiederkommt. Wer in der Ecke unterwegs ist, schaut also am besten gleich vorbei, solange die Auslage noch voll ist.",
        ],
      },
    ],
  },
  {
    /* Tuerchen 3: zwei Tickets fuer die Wolfgangsee-Schifffahrt, gemeinsam
       mit 5 Schätze. Alles Weitere (Gueltigkeit, Saison, Frist) liegt nicht
       vor und steht deshalb nicht hier. */
    slug: "adventskalender-tuerchen-3-wolfgangsee",
    titel: "Drittes Türchen: zwei Tickets für die Wolfgangsee-Schifffahrt",
    beschreibung:
      "Hinter dem dritten Türchen steckt ein Ausflug: zwei Tickets für die Wolfgangsee-Schifffahrt, gemeinsam mit 5 Schätze.",
    kategorie: "Community",
    publishedAt: "2026-12-03",
    auszug:
      "Ein Gewinn, den man nicht aufisst: zwei Tickets für die Schifffahrt am Wolfgangsee.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Hinter dem dritten Türchen steht kein Gutschein für ums Eck, sondern ein Ausflug: zwei Tickets für die Wolfgangsee-Schifffahrt, gemeinsam mit 5 Schätze.",
        ],
      },
      {
        titel: "Warum das ein guter Dezembergewinn ist",
        absaetze: [
          "Weil man ihn verschenken kann, ohne etwas einzupacken — und weil er auf einen Tag im Jahr zeigt, an dem das Wetter wieder passt. Von den 24 Türchen ist das eines der wenigen, bei denen der Gewinn aus einem Nachmittag besteht statt aus einer Sache.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum dritten Türchen auf unseren Kanälen. Dort steht auch, bis wann ihr dabei sein könnt und wie die Tickets eingelöst werden.",
          "Gewinner geben wir immer auf demselben Weg bekannt. Wir schreiben niemanden per E-Mail an und fragen nie nach Daten oder einer Zahlung.",
        ],
      },
      {
        titel: "21 Türchen sind noch offen",
        absaetze: [
          "Hinter jedem steht ein anderer Salzburger Betrieb mit einem anderen Gewinn — von einem Jahr Autowaschen bis zu Gutscheinen fürs Lokal.",
        ],
      },
    ],
  },
  {
    /* Tuerchen 4: zwei Tickets fuer die Level-Up-Messe, gemeinsam mit
       Level UP (steht als Partner in partners.ts). Messetermin liegt uns
       nicht vor und steht deshalb nicht im Text. */
    slug: "adventskalender-tuerchen-4-level-up",
    titel: "Viertes Türchen: zwei Tickets für die Level-Up-Messe",
    beschreibung:
      "Hinter dem vierten Türchen stecken zwei Tickets für die Level-Up-Messe — gemeinsam mit Level UP verlost.",
    kategorie: "Community",
    publishedAt: "2026-12-04",
    auszug:
      "Zwei Tickets für die Level-Up-Messe — einer für euch, einer für die Person, die ihr sowieso mitgeschleppt hättet.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Das vierte Türchen gehört Level UP: Verlost werden zwei Tickets für die Level-Up-Messe.",
        ],
      },
      {
        titel: "Zwei Tickets, nicht eines",
        absaetze: [
          "Das ist bei Messegewinnen der entscheidende Unterschied. Ein Einzelticket gewinnt man und geht dann allein hin; zwei Tickets sind ein gemeinsamer Tag.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum vierten Türchen auf unseren Kanälen. Dort steht auch, bis wann die Teilnahme läuft und wann die Messe stattfindet.",
          "Die Gewinner geben wir über dieselben Kanäle bekannt — nie per E-Mail, nie mit der Frage nach Daten oder einer Zahlung.",
        ],
      },
      {
        titel: "20 Türchen sind noch offen",
        absaetze: [
          "Jeden Tag ein Salzburger Betrieb, jeden Tag ein anderer Gewinn. Wer eines verpasst hat, findet die größeren hier im Blog.",
        ],
      },
    ],
  },
  {
    /* Tuerchen 5: Salzburgsucht selbst, zweimal 50 EUR. Wofuer die
       Gutscheine gelten, hat Emre nicht gesagt — steht deshalb nicht hier. */
    slug: "adventskalender-tuerchen-5-zwei-gutscheine",
    titel: "Fünftes Türchen: zweimal 50 € von uns",
    beschreibung:
      "Hinter dem fünften Türchen stehen wir selbst: Salzburgsucht verlost zwei Gutscheine über je 50 €.",
    kategorie: "Community",
    publishedAt: "2026-12-05",
    auszug:
      "Einmal ohne Partner: Zwei Gutscheine über je 50 € kommen diesmal von uns.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Hinter dem fünften Türchen steht ausnahmsweise kein Betrieb, sondern wir: Salzburgsucht verlost zwei Gutscheine über je 50 €.",
        ],
      },
      {
        titel: "Warum wir selbst ein Türchen nehmen",
        absaetze: [
          "Weil der Kalender sonst nur aus Betrieben bestünde, die dafür zahlen — und das wäre ein Werbeblock mit Türchen davor. Ein Tag, an dem wir selbst etwas hergeben, gehört dazu.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Über den Beitrag zum fünften Türchen auf unseren Kanälen. Dort steht auch, bis wann ihr dabei sein könnt und wofür die Gutscheine gelten.",
          "Bekannt geben wir die Gewinner über dieselben Kanäle. Wir schreiben niemanden per E-Mail an und fragen nie nach Daten oder einer Zahlung.",
        ],
      },
      {
        titel: "19 Türchen sind noch offen",
        absaetze: [
          "Ab morgen geht es wieder mit Betrieben weiter, die ihr aus der Stadt kennt.",
        ],
      },
    ],
  },
  {
    /* Zweites Tuerchen. Angaben wortwoertlich von Emre (03.12.2026):
       Erciyes Restaurant, tuerkisches Restaurant zum Essen, zweimal 50 EUR —
       einmal im Laden verlost, einmal unter den Kommentaren. Neue
       Eroeffnung am 12.12.

       OFFEN: In der Anfrage davor war von "Erciyes" die Rede, jetzt von
       "Erciyes Restaurant". Hier steht der Name, den Emre zuletzt genannt hat.
       Sollten das zwei verschiedene Betriebe sein, gehoert der andere in
       einen eigenen Beitrag.

       KEINE ADRESSE: liegt nicht vor. Datiert auf den 2. Dezember, weil
       das Tuerchen an dem Tag aufging. */
    slug: "adventskalender-tuerchen-2-erciyes",
    titel: "Zweites Türchen: zweimal 50 € beim Erciyes Restaurant",
    beschreibung:
      "Hinter dem zweiten Türchen steht das Erciyes Restaurant: zweimal 50 € — einmal im Laden, einmal in den Kommentaren. Neueröffnung am 12. Dezember.",
    kategorie: "Community",
    publishedAt: "2026-12-02",
    auszug:
      "Zwei Gutscheine, zwei Wege: einer wird im Lokal gezogen, einer unter den Kommentaren. Dazu eine Neueröffnung am 12. Dezember.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Das zweite Türchen im Adventskalender gehört dem Erciyes Restaurant — einem türkischen Restaurant, in dem man sich hinsetzt und isst, statt am Tresen zu warten.",
        ],
      },
      {
        titel: "Zweimal 50 €, auf zwei Wegen",
        absaetze: [
          "Verlost werden zwei Gutscheine über je 50 €. Der eine wird im Laden gezogen, der andere unter den Kommentaren auf unseren Kanälen.",
          "Das ist bewusst so aufgeteilt. Wer ohnehin vorbeikommt, hat seine Chance vor Ort — und wer das Türchen abends vom Sofa aus sieht, kann trotzdem mitmachen, ohne erst durch die halbe Stadt zu fahren. Zwei Gewinner, zwei Arten dabei zu sein.",
        ],
      },
      {
        titel: "Neueröffnung am 12. Dezember",
        absaetze: [
          "Zehn Tage nach dem Türchen, am 12. Dezember, ist beim Erciyes Restaurant Neueröffnung. Wer den Gutschein gewinnt, hat ihn also gleich für einen Anlass.",
          "Was an dem Tag genau läuft, geben wir rechtzeitig auf unseren Kanälen bekannt.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Für den Gutschein aus den Kommentaren: unter dem Beitrag zum zweiten Türchen kommentieren. Dort steht auch, bis wann das möglich ist.",
          "Für den zweiten: im Lokal vorbeischauen. Die Ziehung dort läuft über das Restaurant selbst.",
          "Bekannt geben wir die Gewinner über dieselben Kanäle. Wir schreiben niemanden per E-Mail an und fragen nie nach Daten oder einer Zahlung — wenn das jemand tut, sind wir das nicht.",
        ],
      },
      {
        titel: "22 Türchen sind noch offen",
        absaetze: [
          "Hinter jedem steht ein anderer Salzburger Betrieb mit einem anderen Gewinn. Das erste gehörte Mozart Car Clean, mit einem Jahr gratis Autowaschen.",
          "Betriebe, die selbst noch einen Tag wollen: Wie das läuft, steht in unserem Beitrag zum Adventskalender — die freien Tage werden jeden Tag weniger.",
        ],
      },
    ],
  },
  {
    /* Erstes Tuerchen des Adventskalenders. Gewinn wortwoertlich von Emre
       (02.12.2026): "ein Jahr gratis Autowaschen an der Immo Carwash ...
       und zwar jeden Tag Autowaschen."

       NICHT ERFUNDEN und deshalb nicht im Text: der Teilnahmeschluss, der
       Geldwert des Gewinns, die Teilnahmebedingungen im Detail und das
       Verhaeltnis zwischen Mozart Car Clean und der Immo Carwash. Der Text
       nennt beide so, wie Emre sie genannt hat, und verweist fuer die
       Teilnahme auf die Kanaele.

       Datiert auf den 1. Dezember, weil das Tuerchen an dem Tag aufging —
       geschrieben wurde der Beitrag am 03.12. */
    slug: "adventskalender-tuerchen-1-mozart-car-clean",
    titel: "Erstes Türchen: ein Jahr gratis Autowaschen",
    beschreibung:
      "Mozart Car Clean macht den Auftakt im Salzburgsucht-Adventskalender: Zu gewinnen gibt es ein Jahr lang gratis Autowaschen an der Immo Carwash.",
    kategorie: "Community",
    publishedAt: "2026-12-01",
    auszug:
      "Hinter dem ersten Türchen steckt der Gewinn, über den im Dezember am meisten geredet wird: ein Jahr waschen, jeden Tag.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Der Adventskalender ist offen. Vom 1. bis zum 24. Dezember steht hinter jedem Türchen ein Salzburger Betrieb mit einem Gewinnspiel — und das erste gehört Mozart Car Clean.",
        ],
      },
      {
        titel: "Der Gewinn: ein Jahr gratis Autowaschen",
        absaetze: [
          "Zu gewinnen gibt es ein Jahr lang gratis Autowaschen an der Immo Carwash. Und zwar nicht einmal im Monat, sondern jeden Tag.",
          "Das muss man einen Moment sacken lassen: Wer das gewinnt, kann ein Jahr lang jeden einzelnen Tag durch die Anlage fahren. Für alle, die beruflich viel unterwegs sind — Außendienst, Handwerk, Lieferdienst —, ist das kein netter Gutschein, sondern ein Posten, der sonst jeden Monat im Budget steht.",
        ],
      },
      {
        titel: "Wie ihr mitmacht",
        absaetze: [
          "Die Teilnahme läuft über den Beitrag zum ersten Türchen auf unseren Kanälen. Dort steht auch, bis wann ihr dabei sein könnt und wie gezogen wird.",
          "Wer gewonnen hat, geben wir auf demselben Weg bekannt — nicht per E-Mail, nicht über Dritte. Wenn euch also jemand anschreibt und nach Daten oder einer Zahlung fragt, sind wir das nicht.",
        ],
      },
      {
        titel: "Mozart Car Clean",
        absaetze: [
          "Mozart Car Clean gehört zu den Betrieben, mit denen wir in Salzburg zusammenarbeiten. Dass ausgerechnet dieser Betrieb den Auftakt macht, passt zum Dezember: Es ist der Monat, in dem Salz, Schneematsch und Streusplitt jedes Auto in Salzburg innerhalb einer Woche gleich aussehen lassen.",
        ],
      },
      {
        titel: "23 Türchen sind noch offen",
        absaetze: [
          "Hinter jedem steht ein anderer Salzburger Betrieb mit einem anderen Gewinn. Wer nichts verpassen will, schaut täglich auf unseren Kanälen vorbei — und findet die größeren Aktionen hier im Blog.",
          "Betriebe, die selbst noch einen Tag wollen: Wie das läuft, steht in unserem Beitrag zum Adventskalender. Je später im Monat, desto weniger Tage sind übrig.",
        ],
      },
    ],
  },
  {
    /* Adventskalender, angekuendigt von Emre am 24.11.2026.

       WAS HIER BEWUSST NICHT STEHT: keine Preise (gilt auf der ganzen
       Seite), keine Namen von Betrieben, die noch nicht zugesagt haben,
       keine Reichweitenzahl ausser der einen belegten aus src/lib/site.ts,
       und keine Anmeldefrist — die hat Emre nicht genannt. Die Zahl 24
       ergibt sich aus dem Format und ist die einzige Zahl im Text, die
       eine Zusage ist: mehr Plaetze als Tage gibt es nicht. */
    slug: "adventskalender-salzburg-unternehmen",
    titel: "24 Türchen, 24 Gewinnspiele: der Salzburgsucht-Adventskalender",
    beschreibung:
      "Im Dezember öffnet sich jeden Tag ein Türchen mit dem Gewinnspiel eines Salzburger Betriebs. Wie Unternehmen einen der 24 Plätze bekommen.",
    kategorie: "Für Unternehmen",
    publishedAt: "2026-11-24",
    auszug:
      "Einen Monat lang jeden Tag ein Salzburger Betrieb und ein Gewinn. Was dahintersteckt — und wie ihr einen der 24 Tage bekommt.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Vom 1. bis zum 24. Dezember öffnen wir jeden Tag ein Türchen. Dahinter steht jeweils ein Salzburger Betrieb mit einem Gewinnspiel — ein Tag, ein Unternehmen, ein Gewinn.",
          "Für die Community ist das ein Grund, einen Monat lang jeden Tag draufzuschauen. Für die Betriebe ist es ein Tag, an dem sie allein im Vordergrund stehen, statt in der Masse der Dezemberwerbung unterzugehen.",
        ],
      },
      {
        titel: "Wie es für euch als Betrieb läuft",
        absaetze: [
          "Ihr stellt den Gewinn — ein Produkt, einen Gutschein, eine Leistung aus eurem Haus. Alles andere liegt bei uns: Planung, Grafik, Dreh und Schnitt, die Ankündigung, das Türchen selbst und die Abwicklung der Verlosung samt Bekanntgabe.",
          "Ihr bekommt dafür einen festen Tag im Kalender, an dem nur ihr vorkommt. Welcher Tag es wird, stimmen wir vorher ab — manche Betriebe wollen früh im Monat dran sein, andere lieber kurz vor Weihnachten.",
        ],
      },
      {
        titel: "Warum ein Gewinnspiel im Dezember funktioniert",
        absaetze: [
          "Weil im Dezember ohnehin jeder etwas sucht — und zwar etwas Konkretes, meistens für jemand anderen. Ein Gewinnspiel ist in diesem Monat kein Unterbrecher, sondern genau das, wonach die Leute scrollen.",
          "Dazu kommt, dass unsere Community aus Stadt und Land Salzburg kommt. Mehr als 20.000 Menschen folgen uns auf Instagram. Wer bei uns gewinnt, kann den Gewinn auch abholen — das ist der Unterschied zu Reichweite, die über ganz Österreich verteilt ist.",
        ],
      },
      {
        titel: "Was wir dafür von euch brauchen",
        absaetze: [
          "Den Gewinn, eine Vorstellung davon, was ihr zeigen wollt, und einen Termin, an dem wir bei euch drehen können. Mehr nicht.",
          "Wenn ihr Material habt, das schon gut ist, nehmen wir das. Wenn nicht, kommen wir vorbei — das ist für die meisten Betriebe ohnehin der einfachere Weg, weil ein Dezembertag im Lokal selten Zeit für ein eigenes Shooting lässt.",
        ],
      },
      {
        titel: "24 Tage sind 24 Plätze",
        absaetze: [
          "Mehr Plätze als Türchen gibt es nicht, und der Kalender startet am 1. Dezember. Wer dabei sein will, meldet sich also besser heute als nächste Woche — Grafik und Dreh brauchen Vorlauf, und je später ein Betrieb dazukommt, desto weiter hinten liegt der freie Tag.",
          "Am schnellsten geht es über unser Kooperationsformular oder direkt per E-Mail an office@salzburgsucht.at. Sagt uns dabei gleich, was ihr als Gewinn vorhabt und ob ihr einen Wunschtag habt.",
        ],
      },
      {
        titel: "Und wenn es dieses Jahr nicht mehr ausgeht",
        absaetze: [
          "Dann sagen wir das. Es ist uns lieber, ein Betrieb hört ein ehrliches „voll“, als dass ein Türchen in zwei Tagen zusammengeschustert wird und am Ende aussieht wie das, was wir eigentlich vermeiden wollen.",
        ],
      },
    ],
  },
  {
    /* Monatsuebersicht November, nach demselben Muster wie der Oktober:
       nur, was feststeht. Die vier Code-Aktionen stehen ausfuehrlich in den
       Einzelbeitraegen, hier nur so weit, dass man es an der Theke anwenden
       kann. Konditionen und Zahlen prueft scripts/pruefe-blog.mts gegen die
       Datendateien. */
    slug: "salzburg-im-november-2026",
    titel: "Was im November bei unseren Partnern läuft",
    beschreibung:
      "Vier Aktionen mit dem Code SALZBURG SUCHT, drei Verlosungen, drei offene Stellen und weiterhin Geld in der Stadt: der November bei Salzburgsucht.",
    kategorie: "Community",
    publishedAt: "2026-11-15",
    auszug:
      "Vier Betriebe geben gerade etwas gratis dazu, drei Gutscheine werden verlost — und im Job-Bereich stehen drei Stellen.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Der Oktober war bei uns voll: zwei Eröffnungsaktionen, über 800 Döner an einem Tag und über 700 Matcha an einem anderen. Der November ist ruhiger — dafür läuft jetzt dauerhaft etwas, das vorher nur an einzelnen Tagen ging.",
        ],
      },
      {
        titel: "Laufend: vier Aktionen mit einem Code",
        absaetze: [
          "Stand Dezember 2026: Die Aktionen bei Mr. Wen und KOI sind beendet. Was mit dem Code noch gilt, steht in unserer Übersicht.",
          "Bei Mr. Wen gab es ab 10 € Bestellwert gratis Frühlingsrollen — bei Abholung im Laden, und man musste Mr. Wen folgen. Bei Soja kommen Edamame gratis zur Bestellung dazu, bei Kennys ein mittlerer Smoothie, und bei KOI in der Rainerstraße gab es ein Getränk, das auf der Karte gar nicht stand.",
          "Der Code ist überall derselbe: SALZBURG SUCHT, einfach beim Bestellen nennen. Was ihr dafür jeweils bekommt, steht ausführlich in unserem Beitrag zu allen Vorteilen.",
        ],
      },
      {
        titel: "Zu gewinnen: zweimal 50 €, zweimal 25 €",
        absaetze: [
          "Gemeinsam mit Soja und mit KOI verlosen wir je einen Gutschein über 50 €, bei Kennys sind es zwei über je 25 €. Teilnahme ist überall gleich: dem jeweiligen Betrieb und uns auf Instagram und TikTok folgen.",
          "Gezogen und bekanntgegeben wird über unsere Kanäle. Dort steht auch, bis wann ihr jeweils mitmachen könnt.",
        ],
      },
      {
        titel: "Drei Stellen im Job-Bereich",
        absaetze: [
          "Offen sind gerade: Foto- und Videograf (m/w/d) in Vollzeit bei icmedia, Barista (m/w/d) in Teilzeit bei Naya und Mitarbeiter:in für Service und Küche bei Fifty 4 Burgers in der Linzer Gasse, dort in Voll- oder Teilzeit.",
          "Bewerbungen laufen per E-Mail, ohne Konto und ohne Formular mit vierzehn Pflichtfeldern. Alle drei Ausschreibungen stehen vollständig im Job-Bereich.",
        ],
      },
      {
        titel: "Jederzeit: wir verstecken Geld",
        absaetze: [
          "Daran ändert sich nichts. Alle bisherigen 37 Verstecke stehen auf der Karte auf unserer Startseite, von der Altstadt bis nach Hallein — das aktuelle steht dort nie, sonst wäre es keines.",
          "Angekündigt wird jedes Versteck auf Instagram. Wer es als Erster findet, behält es.",
        ],
      },
      {
        titel: "Wenn ihr zum Jahresende etwas plant",
        absaetze: [
          "Dezember ist der Monat, in dem in Salzburg am meisten gleichzeitig läuft — und in dem eine Ankündigung drei Tage vorher am wenigsten bringt. Betriebe, die eine Aktion, eine Eröffnung oder ein Gewinnspiel vorhaben, melden sich besser jetzt als Ende November.",
        ],
      },
    ],
  },
  {
    /* Unternehmensvorstellung Naya. Belegt sind: Partner (partners.ts), die
       Aktion am 2. Oktober mit ueber 700 Matcha (eigener Beitrag) und die
       offene Barista-Stelle (jobs.ts).

       KEINE ADRESSE: Die Partnerdaten setzen den Marker in der
       Hofstallgasse, das Kundenprofil nennt die Rainerstraße 24. Solange das
       nicht geklaert ist, steht hier wie im Aktionsbeitrag keine Strasse —
       pruefe-blog.mts haelt das fest. */
    slug: "naya-salzburg-matcha",
    titel: "Naya in Salzburg: Matcha, Kaffee — und ein Job hinter der Theke",
    beschreibung:
      "Über 700 Matcha an einem Tag: Warum Naya in Salzburg funktioniert — und wer gerade als Barista in Teilzeit gesucht wird.",
    kategorie: "Gastro",
    publishedAt: "2026-11-15",
    auszug:
      "Ein Betrieb, bei dem im Oktober die Schlange bis vor die Nachbargeschäfte stand. Was dahintersteckt — und was dort gerade frei ist.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Matcha ist in Salzburg in zwei Jahren von „kennt man aus Wien“ zu etwas geworden, das man an einem normalen Dienstagnachmittag bekommt. Naya gehört zu den Betrieben, die daran ihren Anteil haben — und zu denen, mit denen wir zusammenarbeiten.",
        ],
      },
      {
        titel: "Über 700 Matcha an einem Tag",
        absaetze: [
          "Am 2. Oktober gab es bei Naya zwei Matcha um zwei Euro. Was daraus wurde, haben wir in einem eigenen Beitrag festgehalten: über 700 Becher an einem Tag, und eine Schlange, die bis vor die Nachbargeschäfte reichte.",
          "Solche Zahlen entstehen nicht durch den Preis allein. Zwei Euro bringen Leute einmal herein — wiederkommen tun sie wegen dem, was im Becher ist.",
        ],
      },
      {
        titel: "Gesucht: Barista in Teilzeit",
        absaetze: [
          "Seit Ende Oktober steht im Job-Bereich eine offene Stelle: Barista (m/w/d) in Teilzeit. Kaffee und Matcha zubereiten, Bestellungen aufnehmen, die Theke im Griff haben.",
          "Erfahrung an der Maschine ist willkommen, aber keine Bedingung — eingeschult wird vor Ort. Die Bewerbung läuft per E-Mail, die vollständige Ausschreibung steht im Job-Bereich.",
        ],
      },
      {
        titel: "Warum wir solche Betriebe zeigen",
        absaetze: [
          "Weil sie das sind, was wir unter lokal verstehen: kein Konzept aus einer Zentrale, sondern Leute, die hinter der Theke stehen und am Ende des Tages selbst gezählt haben, wie viele Becher es geworden sind.",
          "Für Betriebe wie diesen ist unsere Reichweite der Unterschied zwischen einem guten Produkt, das niemand kennt, und einer Schlange vor der Tür. Mehr als 20.000 Menschen folgen uns auf Instagram, die meisten davon aus Stadt und Land Salzburg.",
        ],
      },
    ],
  },
  {
    /* Uebersicht ueber alle laufenden Code-Aktionen — bewusst EIN Beitrag,
       der alle vier buendelt, statt einer fuenften Einzelaktion. Wer nach
       "Rabattcode Salzburg" sucht, landet hier und nicht auf einem von vier
       halben Treffern.

       Jede Kondition hier ist aus dem jeweiligen Einzelbeitrag uebernommen
       und wird von scripts/pruefe-blog.mts dagegen geprueft: Wenn sich bei
       Mr. Wen etwas aendert, faellt dieser Beitrag auf, statt still falsch
       zu werden. */
    slug: "code-salzburg-sucht-vorteile",
    titel: "Das bekommt ihr mit dem Code SALZBURG SUCHT",
    beschreibung:
      "Soja und Kennys: Was euch der Code SALZBURG SUCHT in Salzburg gerade bringt — gratis Edamame zur Bestellung und einen mittleren Smoothie.",
    kategorie: "Gastro",
    publishedAt: "2026-10-30",
    auszug:
      "Zwei Wörter an der Theke, und es kommt etwas gratis dazu. Was gerade wo gilt.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Es ist immer derselbe Satz: SALZBURG SUCHT. Salzburger Betriebe geben darauf etwas gratis zu eurer Bestellung dazu — bei jedem etwas anderes. Hier steht, was gerade gilt.",
        ],
      },
      {
        titel: "Soja: Edamame",
        absaetze: [
          "Gratis Edamame zu eurer Bestellung, wenn ihr den Code nennt. Kein Mindestumsatz, kein Screenshot.",
          "Dazu verlosen wir gemeinsam mit Soja einen Gutschein über 50 €. Dabei seid ihr, wenn ihr Soja und Salzburgsucht auf Instagram und TikTok folgt.",
        ],
      },
      {
        titel: "Kennys: mittlerer Smoothie",
        absaetze: [
          "Ein mittlerer Smoothie gratis zu eurer Bestellung — auch hier genügt der Satz an der Theke.",
          "Verlost werden bei Kennys zwei Gutscheine über je 25 €, nicht einer über fünfzig. Teilnahme: Kennys und Salzburgsucht folgen.",
        ],
      },
      {
        titel: "Was ihr dafür tun müsst",
        absaetze: [
          "Den Code beim Bestellen nennen. Das ist alles — es gibt keine Karte zum Vorzeigen, kein Formular und keine Anmeldung. Bei den Gewinnspielen kommt dazu, dass ihr beiden Konten folgt.",
          "Die Aktionen laufen bei den Betrieben selbst, die Verlosungen über unsere Kanäle. Dort steht auch, bis wann ihr jeweils mitmachen könnt und wer gewonnen hat.",
        ],
      },
      {
        titel: "Beendet",
        absaetze: [
          "Nicht mehr dabei sind Mr. Wen und KOI. Beide Aktionen sind seit Dezember beendet; die Beiträge dazu stehen weiterhin hier im Blog, damit niemand umsonst hinfährt.",
        ],
      },
      {
        titel: "Warum wir das so machen",
        absaetze: [
          "Ein Code, den jemand an der Theke nennt, ist ein Besuch, den man zählen kann. Für die Betriebe ist das der Unterschied zwischen Reichweite und Umsatz — und für euch der niederschwelligste Grund, ein Lokal zum ersten Mal auszuprobieren.",
          "Was aktuell läuft, steht hier im Blog und auf der Startseite. Kommt etwas dazu oder fällt etwas weg, ändern wir diesen Beitrag.",
        ],
      },
    ],
  },
  {
    /* Aktion und Gewinnspiel wortwoertlich von Emre (23.10.2026): Code
       SALZBURG SUCHT -> gratis Edamame zur Bestellung; verlost wird ein
       Gutschein ueber 50 EUR unter allen, die Soja UND Salzburgsucht auf
       Instagram und TikTok folgen. Ein Enddatum gibt es (noch) nicht —
       deshalb steht hier auch keins. */
    slug: "soja-salzburg-edamame",
    titel: "Gratis Edamame bei Soja — und ein 50-€-Gutschein zu gewinnen",
    beschreibung:
      "Mit dem Code SALZBURG SUCHT gibt es bei Soja gratis Edamame zur Bestellung. Dazu verlosen wir einen Gutschein über 50 €.",
    kategorie: "Gastro",
    publishedAt: "2026-10-23",
    auszug:
      "Eine Vorspeise, die nichts kostet, und ein Gutschein über 50 €, für den ihr nur zwei Konten folgen müsst.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Soja gehört zu den Betrieben, mit denen wir gerade zusammenarbeiten — und wir starten gleich mit zwei Dingen auf einmal: einer Aktion, die ab sofort an der Theke gilt, und einem Gewinnspiel über unsere Kanäle.",
        ],
      },
      {
        titel: "Gratis Edamame mit dem Code",
        absaetze: [
          "Sagt beim Bestellen den Code SALZBURG SUCHT, dann gibt es Edamame gratis zu eurer Bestellung dazu. Mehr ist nicht zu tun — kein Screenshot, keine Anmeldung, kein Mindestumsatz, von dem wir wüssten.",
          "Es ist genau die Art Aktion, die wir mögen: niederschwellig genug, dass man sie beim ersten Besuch einfach mitnimmt, und groß genug, dass sie einen Grund liefert, überhaupt hinzugehen.",
        ],
      },
      {
        titel: "50 € Gutschein — so seid ihr dabei",
        absaetze: [
          "Zusätzlich verlosen wir gemeinsam mit Soja einen Gutschein über 50 €. Teilnehmen könnt ihr, indem ihr Soja und Salzburgsucht auf Instagram und TikTok folgt.",
          "Die Verlosung läuft über unsere Kanäle, dort sagen wir auch, wann sie endet und wer gewonnen hat. Wer uns ohnehin folgt, muss nur noch Soja dazunehmen.",
        ],
      },
      {
        titel: "Warum wir solche Aktionen zeigen",
        absaetze: [
          "Weil sie beides tun: Sie bringen Leute an einem bestimmten Tag an einen bestimmten Ort — und sie sind messbar. Ein Code, den jemand an der Theke nennt, ist ein Besuch, den man zählen kann. Reichweite allein ist das nicht.",
        ],
      },
    ],
  },
  {
    /* KOI Salzburg steht als Partner mit Standort Rainerstraße in
       src/data/partners.ts — mehr behaupten wir hier nicht. Aktion und
       Gewinnspiel von Emre (23.10.2026): Code SALZBURG SUCHT -> ein Getraenk
       gratis, das nicht auf der Karte steht; 50-EUR-Gutschein unter allen,
       die KOI und Salzburgsucht auf Instagram und TikTok folgen. */
    slug: "koi-salzburg-gratis-getraenk",
    titel: "KOI Salzburg: ein Getränk, das nicht auf der Karte steht",
    beschreibung:
      "Mit dem Code SALZBURG SUCHT gibt es bei KOI in der Rainerstraße ein Getränk gratis, das auf keiner Karte steht. Dazu: 50 € Gutschein zu gewinnen.",
    kategorie: "Gastro",
    publishedAt: "2026-10-23",
    auszug:
      "Bei KOI gibt es mit unserem Code ein Getränk, das ihr auf der Karte vergeblich sucht — und einen Gutschein über 50 € dazu.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Diese Aktion ist beendet. Der Beitrag bleibt stehen, damit niemand wegen etwas hinfährt, das es nicht mehr gibt — was mit dem Code SALZBURG SUCHT noch gilt, steht in unserer Übersicht.",
          "KOI in der Rainerstraße gehört zu den Betrieben in unserem Partnernetz. Was dort lief, war die vielleicht ungewöhnlichste Aktion, die wir angekündigt haben.",
        ],
      },
      {
        titel: "Das Getränk, das nicht auf der Karte steht",
        absaetze: [
          "Nennt beim Bestellen den Code SALZBURG SUCHT, dann bekommt ihr ein Getränk gratis dazu — eines, das auf der Karte gar nicht zu finden ist.",
          "Was es ist, verraten wir hier nicht. Nicht, weil wir geheimnisvoll tun wollen, sondern weil es genau das ist, was die Aktion ausmacht: Ihr müsst hingehen und den Code sagen, um es zu erfahren.",
        ],
      },
      {
        titel: "50 € Gutschein — so seid ihr dabei",
        absaetze: [
          "Gemeinsam mit KOI verlosen wir einen Gutschein über 50 €. Teilnehmen könnt ihr, indem ihr KOI Salzburg und Salzburgsucht auf Instagram und TikTok folgt.",
          "Gezogen und bekanntgegeben wird über unsere Kanäle — dort steht auch, bis wann ihr mitmachen könnt.",
        ],
      },
      {
        titel: "Wo ihr KOI findet",
        absaetze: [
          "In der Rainerstraße, also in der Neustadt zwischen Bahnhof und Mirabellplatz. Für alle, die ohnehin in der Gegend unterwegs sind, ist das kein Umweg, sondern eine Ecke, an der man sonst vorbeigeht.",
        ],
      },
    ],
  },
  {
    /* Kennys: Aktion und Gewinnspiel von Emre (23.10.2026). Code
       SALZBURG SUCHT -> ein mittlerer Smoothie gratis zur Bestellung;
       verlost werden ZWEI Gutscheine ueber je 25 EUR (nicht einer ueber 50)
       unter allen, die Kennys und Salzburgsucht folgen. Eine Adresse liegt
       uns nicht vor, deshalb steht hier keine. */
    slug: "kennys-salzburg-smoothie",
    titel: "Kennys in Salzburg: gratis Smoothie mit dem Code",
    beschreibung:
      "Mit dem Code SALZBURG SUCHT gibt es bei Kennys einen mittleren Smoothie gratis zur Bestellung. Dazu verlosen wir zweimal 25 €.",
    kategorie: "Gastro",
    publishedAt: "2026-10-23",
    auszug:
      "Ein mittlerer Smoothie gratis zu eurer Bestellung — und zwei Gutscheine über je 25 €, die wir verlosen.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Kennys ist der nächste Salzburger Betrieb, mit dem wir eine Aktion für die Community fahren. Und die ist, zugegeben, schwer auszuschlagen.",
        ],
      },
      {
        titel: "Ein mittlerer Smoothie gratis",
        absaetze: [
          "Sagt beim Bestellen den Code SALZBURG SUCHT, dann gibt es einen mittleren Smoothie gratis zu eurer Bestellung dazu.",
          "Kein Formular, kein Screenshot, keine Karte zum Vorzeigen — der Satz an der Theke genügt.",
        ],
      },
      {
        titel: "Zweimal 25 € zu gewinnen",
        absaetze: [
          "Zusätzlich verlosen wir gemeinsam mit Kennys zwei Gutscheine über je 25 €. Zwei statt einem — damit die Chance doppelt so hoch ist.",
          "Teilnehmen könnt ihr, indem ihr Kennys und Salzburgsucht folgt. Die Verlosung läuft über unsere Kanäle; dort steht auch, bis wann.",
        ],
      },
      {
        titel: "Warum immer derselbe Code",
        absaetze: [
          "SALZBURG SUCHT ist bei allen unseren Partnerbetrieben derselbe Satz — bei Kennys genauso wie bei Soja. Ihr müsst euch also nichts merken außer diesen zwei Wörtern, und die kennt ihr schon.",
          "Was ihr dafür bekommt, ist je Betrieb verschieden. Was gerade läuft, steht hier im Blog und auf der Startseite.",
        ],
      },
    ],
  },
  {
    slug: "800-doener-novaluna-eroeffnung",
    titel: "Über 800 Döner an einem Tag — Novaluna feiert Eröffnung",
    beschreibung:
      "Zwei Döner für zwei Euro zur Eröffnung von Novaluna in der Rainerstraße 27: über 800 Stück gingen am 18. Oktober über die Theke.",
    kategorie: "Gastro",
    publishedAt: "2026-10-19",
    auszug:
      "Rotes Band, drei Spieße und eine Schlange, die die halbe Straße entlangging. Wie die Eröffnung von Novaluna gelaufen ist.",
    cover: {
      bild: "/images/blog/novaluna/schlange.jpg",
      alt: "Lange Warteschlange entlang der Häuserfront vor dem Lokal, daneben parkende Autos auf der Straße",
      breite: 1600,
      hoehe: 900,
    },
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Zwei Döner für zwei Euro, einen Tag lang, zur Eröffnung. Am Sonntag, dem 18. Oktober, hat Novaluna in der Rainerstraße 27 aufgesperrt — und was daraus wurde, sieht man oben: Die Schlange ging an den Nachbargeschäften vorbei die halbe Straße entlang.",
        ],
      },
      {
        titel: "Über 800 Döner",
        absaetze: [
          "Am Ende des Tages waren mehr als 800 Döner zubereitet und an die Community ausgegeben. Drei Spieße liefen durchgehend, hinter der Theke arbeitete das Team ohne Pause durch.",
          "Das ist keine Zahl, die man plant. Das ist eine Zahl, bei der im Laden irgendwann niemand mehr mitzählt — und die hinterher aus dem Verbrauch hochgerechnet wird.",
        ],
      },
      {
        titel: "Eröffnung mit rotem Band",
        absaetze: [
          "Begonnen hat der Tag klassisch: rotes Band vor der Tür, die Familie davor, Schere. Novaluna ist Pizza, Kebab und Grill in einem — das steht so auch über dem Eingang.",
          "Für ein Lokal, das zum ersten Mal aufsperrt, ist der erste Tag der wichtigste des Jahres. Wer da nicht kommt, kommt vielleicht nie.",
        ],
      },
      {
        titel: "Organisiert haben wir das",
        absaetze: [
          "Das Event kam nicht von allein zustande: Planung und Ablauf lagen bei Salzburgsucht — von der Idee über die Ankündigung auf unseren Kanälen bis zur Einteilung des Tages. Dazu der Videodreh vor Ort, Schnitt und Produktion, und das Sicherheitspersonal, das bei einer Schlange dieser Länge keine Nettigkeit ist, sondern Voraussetzung.",
          "Für den Betrieb heißt das: Er kümmert sich um das, was er kann — Spieße, Theke, Tempo. Alles andere kommt von uns aus einer Hand.",
        ],
      },
      {
        titel: "Warum zwei und nicht einer",
        absaetze: [
          "Zwei Döner für zwei Euro heißt, dass jemand jemanden mitbringt. Genau dieses Prinzip hat schon bei Naya funktioniert, wo an einem Tag über 700 Matcha über die Theke gingen — auch dort saß an den Tischen niemand allein.",
          "Ein einzelner Döner um einen Euro hätte dieselbe Rechnung ergeben und die halbe Wirkung. Der Preis entscheidet nicht nur, ob jemand kommt, sondern mit wem.",
        ],
      },
      {
        titel: "Danke",
        absaetze: [
          "An das Team von Novaluna, das den Tag durchgezogen hat, und an alle, die angestellt sind und gewartet haben. Wenn es länger gedauert hat: Das waren die 800.",
          "Die nächste Aktion kündigen wir wie immer zuerst auf Instagram an.",
        ],
      },
    ],
    galerie: [
      { bild: "/images/blog/novaluna/eroeffnung.jpg", alt: "Eröffnung mit rotem Band vor dem Eingang von Novaluna, Pizza-Kebab-Grill", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/novaluna/spiesse.jpg", alt: "Drei Dönerspieße nebeneinander, einer wird mit dem Messer abgeschnitten", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/novaluna/sauce.jpg", alt: "Fertig belegter Döner mit Sauce, über der Salattheke gehalten", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/novaluna/reihe.jpg", alt: "Mehrere vorbereitete Döner nebeneinander auf der Theke", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/novaluna/theke.jpg", alt: "Blick in das Lokal mit Menütafeln und dem Team hinter der Theke", breite: 1400, hoehe: 786 },
    ],
  },
  {
    /* Die erste Fassung kuendigte einen Doener um einen Euro am Samstag,
       17.10. an. Emre hat am 14.10. korrigiert: zwei Doener fuer zwei Euro
       am Sonntag, 18.10. Angebot und Tag haben sich geaendert, deshalb auch
       die Adresse des Beitrags - die alte leitet ueber next.config.ts
       dauerhaft hierher um, damit geteilte Links nicht ins Leere laufen. */
    slug: "zwei-doener-zwei-euro-novaluna",
    titel: "Zwei Döner für zwei Euro: Novaluna in der Rainerstraße",
    beschreibung:
      "Am Sonntag, 18. Oktober, gibt es bei Novaluna in der Rainerstraße 27 zwei Döner für zwei Euro — nur an diesem einen Tag.",
    kategorie: "Gastro",
    publishedAt: "2026-10-12",
    auszug:
      "Neues türkisches Restaurant in der Rainerstraße 27 — und ein Sonntag, an dem zwei Döner zusammen zwei Euro kosten.",
    cover: {
      bild: "/images/blog/novaluna/doener.jpg",
      alt: "Döner im Sesamweckerl mit Tomaten, Zwiebeln und Feta, in Papier auf einem Teller",
      breite: 1500,
      hoehe: 1126,
    },
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "In der Rainerstraße 27 hat mit Novaluna ein neues türkisches Restaurant aufgesperrt. Am Sonntag, dem 18. Oktober, gibt es dort zwei Döner für zwei Euro.",
        ],
      },
      {
        titel: "Nur dieser eine Tag",
        absaetze: [
          "Die Aktion gilt ausschließlich am 18. Oktober — nicht ab diesem Tag. Wer am Montag vorbeischaut, zahlt den normalen Preis. Das schreiben wir so deutlich hin, weil genau diese Verwechslung Leute umsonst hinfahren lässt.",
          "Wie lange am Sonntag ausgegeben wird und wann Schluss ist, wissen wir nicht. Erfahrungsgemäß hängt das an dem, was die Küche schafft.",
        ],
      },
      {
        titel: "Zwei Döner, nicht einer",
        absaetze: [
          "Der Zuschnitt ist kein Zufall: Zwei Stück für zwei Euro heißt, dass man jemanden mitbringt. Dasselbe Prinzip hat bei Naya funktioniert — zwei Matcha um zwei Euro, und an den Tischen saß niemand allein.",
          "Für ein Lokal, das gerade erst aufgesperrt hat, ist das der Unterschied zwischen einem vollen Tag und zwei vollen Mundpropaganda-Wochen danach.",
        ],
      },
      {
        titel: "Rechnet mit Andrang",
        absaetze: [
          "Bei Naya gingen an einem einzigen Aktionstag über 700 Becher über die Theke, die Schlange reichte bis zu den Nachbargeschäften. Zwei Döner für zwei Euro ist ein ähnlich eindeutiges Angebot.",
          "Wer nicht warten will, kommt besser früh — und bringt Geduld mit, wenn es doch dauert. Hinter der Theke steht an so einem Tag ein Team, das durchgehend arbeitet.",
        ],
      },
      {
        titel: "Wo genau",
        absaetze: [
          "Rainerstraße 27, also auf der Neustadtseite zwischen Hauptbahnhof und Mirabellplatz — die Gegend, in der man ohnehin vorbeikommt, wenn man vom Bahnhof in die Stadt geht.",
          "Alles Weitere zur Aktion geben wir auf unseren Kanälen bekannt, dort steht auch, falls sich noch etwas ändert.",
        ],
      },
    ],
  },
  {
    slug: "salzburg-im-oktober-2026",
    titel: "Was im Oktober bei unseren Partnern läuft",
    beschreibung:
      "Zwei Döner für zwei Euro bei Novaluna, gratis Frühlingsrollen bei Mr. Wen und irgendwo in der Stadt wieder Geld: der Oktober bei Salzburgsucht.",
    kategorie: "Community",
    publishedAt: "2026-10-12",
    auszug:
      "Drei Dinge, für die es sich diesen Monat auszahlt, in Salzburg aufmerksam zu sein.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Der Oktober ist bei uns ungewöhnlich voll. Damit nichts untergeht, hier alles auf einen Blick — mit dem, was tatsächlich feststeht, und ohne das, was wir noch nicht wissen.",
        ],
      },
      {
        titel: "Sonntag, 18. Oktober: zwei Döner für zwei Euro",
        absaetze: [
          "Novaluna, das neue türkische Restaurant in der Rainerstraße 27, gibt an diesem Sonntag zwei Döner für zwei Euro ab. Nur an diesem Tag. Mehr dazu steht in unserem Beitrag zur Aktion.",
        ],
      },
      {
        titel: "Laufend: gratis Frühlingsrollen bei Mr. Wen",
        absaetze: [
          "Stand Dezember 2026: Die Aktionen bei Mr. Wen und KOI sind beendet. Was mit dem Code noch gilt, steht in unserer Übersicht.",
          "Mit dem Rabattcode SALZBURG SUCHT gab es bei Mr. Wen ab einem Bestellwert von 10 € Frühlingsrollen gratis dazu. Der Code galt bei Abholung im Laden — man nannte ihn einfach beim Bestellen.",
          "Mr. Wen gibt es viermal in Salzburg: in Maxglan, beim Mirabellplatz, in der Kaigasse und im Himmelreich. Eine Befristung gibt es für diese Aktion bislang nicht.",
        ],
      },
      {
        titel: "Jederzeit: wir verstecken Geld",
        absaetze: [
          "Irgendwo in der Stadt liegt immer wieder etwas. Alle bisherigen 37 Verstecke stehen auf der Karte auf unserer Startseite, von der Altstadt bis nach Hallein — das aktuelle steht dort nie, sonst wäre es keines.",
          "Angekündigt wird jedes Versteck auf Instagram. Wer es als Erster findet, behält es.",
        ],
      },
      {
        titel: "Und wenn ihr selbst etwas plant",
        absaetze: [
          "Betriebe, die im November oder zum Jahresende etwas vorhaben — eine Eröffnung, eine Aktion, ein Gewinnspiel —, melden sich am besten jetzt. Je früher wir es wissen, desto besser lässt es sich vorbereiten; eine Aktion, die drei Tage vorher angekündigt wird, verschenkt die Hälfte.",
        ],
      },
    ],
  },
  {
    slug: "700-matcha-bei-naya",
    titel: "Über 700 Matcha an einem Tag — die Aktion bei Naya",
    beschreibung:
      "Zwei Matcha um zwei Euro bei Naya: Am 2. Oktober standen die Leute bis vor die Nachbargeschäfte. Über 700 Becher gingen über die Theke.",
    kategorie: "Gastro",
    publishedAt: "2026-10-03",
    auszug:
      "Zwei Matcha um zwei Euro — und eine Schlange, die bis zum Dönerladen reichte. Wie der 2. Oktober bei Naya gelaufen ist.",
    cover: {
      bild: "/images/blog/naya/schlange.jpg",
      alt: "Lange Warteschlange junger Menschen auf dem Gehsteig vor den Geschäften neben Naya",
      breite: 1600,
      hoehe: 900,
    },
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Zwei Matcha um zwei Euro, einen Tag lang, bei Naya. So stand es hier auf der Seite und auf unseren Kanälen. Was daraus geworden ist, zeigt das Bild oben besser als jeder Satz: Die Schlange reichte am 2. Oktober über die Nachbargeschäfte hinweg bis zum Dönerladen.",
        ],
      },
      {
        titel: "Über 700 Matcha",
        absaetze: [
          "Am Ende des Tages waren mehr als 700 Becher über die Theke gegangen. Das ist keine Zahl, die man plant — das ist eine Zahl, bei der im Laden irgendwann niemand mehr mitzählt und hinterher die Becherstapel zusammengerechnet werden.",
          "Für ein einzelnes Lokal an einem einzelnen Tag ist das viel. Und es erklärt auch, warum wir solche Aktionen überhaupt machen: Sie bringen Leute an einem bestimmten Tag an einen bestimmten Ort. Reichweite allein tut das nicht.",
        ],
      },
      {
        titel: "Wer das gestemmt hat",
        absaetze: [
          "Das Team von Naya. Zwei Euro sind schnell versprochen — dahinter steht jemand, der stundenlang Matcha aufgießt, Becher schichtet und nebenbei eine Schlange bei Laune hält, die nicht kürzer wird.",
          "Wer an dem Tag dort war und gewartet hat: Das war der Grund. Nicht Langsamkeit, sondern 700 Becher.",
        ],
      },
      {
        titel: "Warum das funktioniert hat",
        absaetze: [
          "Der Preis war klar, die Bedingung war eine einzige, und das Angebot war etwas, das man zu zweit holt. Genau daran scheitern die meisten Aktionen: zu viele Regeln, oder ein Preis, den man allein verbraucht.",
          "Zwei Matcha um zwei Euro heißt, dass jemand jemanden mitbringt. Auf den Fotos sieht man das Ergebnis — an den Tischen vor dem Lokal sitzt niemand allein.",
        ],
      },
      {
        titel: "Und jetzt?",
        absaetze: [
          "Danke an Naya für den langen Tag und an alle, die angestellt sind. Die nächste Aktion kündigen wir wie immer zuerst auf Instagram an.",
          "Und wenn ihr einen Betrieb habt und so etwas überlegt: Schreibt uns. Wir sagen auch ehrlich, wenn wir glauben, dass es bei euch nicht aufgeht.",
        ],
      },
    ],
    /* Reihenfolge ist Absicht, nicht Zufall: quer - zwei hoch - zwei hoch
       - quer. So beginnt und endet die Galerie mit einem Querformat, und
       die Hochformate stehen immer paarweise. Steht ein Hochformat allein
       in einer Reihe, bleibt daneben eine leere Haelfte, weil das naechste
       Querformat die volle Breite braucht. */
    galerie: [
      { bild: "/images/blog/naya/team.jpg", alt: "Fünf Mitarbeiterinnen und Mitarbeiter von Naya in schwarzen Schürzen vor dem Lokal", breite: 1400, hoehe: 788 },
      { bild: "/images/blog/naya/eingiessen.jpg", alt: "Matcha wird aus einem Krug in einen Becher mit Erdbeerschicht gegossen", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/naya/vorbereitung.jpg", alt: "Vorbereitete Matcha-Becher und Becherstapel auf der Arbeitsfläche", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/naya/warteschlange.jpg", alt: "Wartende Gäste auf dem Gehsteig entlang der Hausfront", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/naya/gaeste.jpg", alt: "Gäste an den Tischen vor dem Lokal mit Matcha-Bechern", breite: 788, hoehe: 1400 },
      { bild: "/images/blog/naya/theke.jpg", alt: "Blick über die Theke von Naya mit Menütafeln und arbeitendem Team", breite: 1400, hoehe: 788 },
    ],
  },
  {
    slug: "fifty-4-burgers-linzer-gasse",
    titel: "Fifty 4 Burgers in der Linzer Gasse — und eine offene Stelle",
    beschreibung:
      "Ein Burgerlokal mitten in der Salzburger Altstadt, Partner von Salzburgsucht — und gerade auf der Suche nach Verstärkung für Service und Küche.",
    kategorie: "Gastro",
    publishedAt: "2026-10-02",
    auszug:
      "Rechte Altstadtseite, ein paar Schritte von der Staatsbrücke. Wer dort gerade jemanden sucht — und wofür.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Fifty 4 Burgers liegt in der Linzer Gasse, auf der rechten Altstadtseite, ein paar Schritte von der Staatsbrücke entfernt. Der Betrieb gehört zu den Partnern, mit denen wir zusammenarbeiten.",
        ],
      },
      {
        titel: "Mitten in der Stadt, nicht am Rand",
        absaetze: [
          "Die Linzer Gasse ist die Gasse, durch die man geht, wenn man vom Bahnhof in die Altstadt will. Für ein Lokal ist das eine gute und eine schwierige Lage zugleich: viel Laufkundschaft, aber auch viel Konkurrenz auf wenigen hundert Metern.",
          "Genau deshalb zeigen wir solche Betriebe. Wer dort hineingeht, hat sich meistens vorher entschieden — und diese Entscheidung fällt heute auf dem Telefon.",
        ],
      },
      {
        titel: "Gesucht: Service und Küche",
        absaetze: [
          "Aktuell sucht Fifty 4 Burgers Verstärkung, in Voll- oder Teilzeit. Es geht um Service und Küche: Gäste an der Theke und im Lokal betreuen, Bestellungen aufnehmen und ausgeben, in der Zubereitung mitarbeiten.",
          "Gastronomieerfahrung ist willkommen, aber keine Bedingung — eingeschult wird im Betrieb. Gefragt sind Verlässlichkeit, Freude am Umgang mit Gästen und die Bereitschaft zu Abend- und Wochenenddiensten.",
          "Das vollständige Inserat steht in unserem Job-Bereich. Bewerbungen laufen über uns und gehen von dort an den Betrieb weiter; ein Konto oder ein Bewerbungsportal braucht niemand.",
        ],
      },
      {
        titel: "Was hier nicht steht",
        absaetze: [
          "Was auf der Karte steht und was das Beste davon ist — dazu sagen wir nichts, weil wir es euch nicht abnehmen wollen. Geht hin und findet es heraus. Wir schreiben hier nur, was wir wissen.",
        ],
      },
    ],
  },
  {
    slug: "gewinnspiele-mit-lokalen-betrieben",
    titel: "Gewinnspiele mit lokalen Betrieben: wie das in Salzburg abläuft",
    beschreibung:
      "Ein Gewinnspiel bringt Kommentare, Reichweite und neue Follower — wenn der Preis stimmt. Wie wir solche Aktionen mit Salzburger Betrieben machen.",
    kategorie: "Für Unternehmen",
    publishedAt: "2026-10-02",
    auszug:
      "Zehn Tickets, ein Betrieb, eine Community: Warum Gewinnspiele für lokale Unternehmen so gut funktionieren — und woran sie scheitern.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Von allen Formaten, die wir anbieten, bewegt eines die Community am verlässlichsten: das Gewinnspiel. Nicht weil Menschen gierig wären, sondern weil es das einzige Format ist, bei dem Mitmachen einen Unterschied macht.",
        ],
      },
      {
        titel: "Ein Beispiel",
        absaetze: [
          "Mit JumpDome in Wals-Siezenheim haben wir zehn Tickets verlost. Die Aufgabe war denkbar einfach: den Sprungbuddy in den Kommentaren markieren. Mehr Mechanik braucht es nicht — und mehr sollte es auch nicht sein.",
          "Dieser Beitrag steht bei uns auf der Startseite als Beispiel für das Format, bei „Gewinnspiele\u201c in der Leistungsübersicht.",
        ],
      },
      {
        titel: "Warum Markieren mehr bringt als Liken",
        absaetze: [
          "Ein Like kostet nichts und sagt nichts. Ein Kommentar, in dem jemand eine andere Person markiert, bringt den Beitrag in deren Benachrichtigungen — und holt damit genau die Leute, die sonst nie von euch gehört hätten.",
          "Deshalb ist der Preis entscheidend: Er muss etwas sein, das man zu zweit einlöst. Zwei Tickets, zwei Essen, ein Erlebnis für zwei. Ein Gutschein über 20 €, den man allein verbraucht, erzeugt die Hälfte der Bewegung.",
        ],
      },
      {
        titel: "Woran Gewinnspiele scheitern",
        absaetze: [
          "An zu vielen Bedingungen. Wer folgen, liken, teilen, zwei Leute markieren und die Story reposten soll, wird nichts davon tun.",
          "Und an Preisen, die nichts mit dem Betrieb zu tun haben. Ein verlostes iPhone bringt tausend Teilnehmer, von denen keiner jemals euer Lokal betritt — ihr kauft Reichweite, die sich am nächsten Tag wieder abmeldet. Der eigene Preis filtert von allein auf die, die in Frage kommen.",
        ],
      },
      {
        titel: "Was wir dafür brauchen",
        absaetze: [
          "Den Preis, einen Zeitraum und die Teilnahmebedingungen. Das Grafische, die Ankündigung und die Abwicklung auf unseren Kanälen übernehmen wir. Was wir nicht zusagen, ist eine Teilnehmerzahl — die hängt vom Preis ab, und den bestimmt ihr.",
        ],
      },
    ],
  },
  {
    slug: "werbung-in-salzburg-lokale-reichweite",
    titel: "Werbung in Salzburg: was über 20.000 lokale Follower bedeuten",
    beschreibung:
      "Warum Reichweite aus der Region mehr wert ist als große Zahlen von überallher — und was Betriebe aus Stadt und Land Salzburg davon haben.",
    kategorie: "Für Unternehmen",
    publishedAt: "2026-10-01",
    auszug:
      "Eine Zahl allein sagt wenig. Entscheidend ist, wo die Leute wohnen, die sie ausmachen.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Salzburgsucht hat auf Instagram inzwischen über 20.000 Follower. Für einen Betrieb in Salzburg ist an dieser Zahl aber nicht die Zahl das Interessante, sondern die Herkunft der Leute dahinter.",
        ],
      },
      {
        titel: "Reichweite ist nicht gleich Reichweite",
        absaetze: [
          "Ein Kanal mit hunderttausend Followern in ganz Europa bringt einem Lokal in der Linzer Gasse wenig: Die meisten davon werden nie in Salzburg stehen. Unsere Community ist in Stadt und Land Salzburg zu Hause — sie fragt sich, wo sie heute Abend isst und was am Wochenende los ist. Das ist kein Vorteil in der Statistik, sondern im Radius.",
          "Deshalb verteilen sich auch unsere Aktionen über die ganze Region: Die Karte auf der Startseite zeigt 37 Orte, an denen wir schon etwas versteckt haben, von der Altstadt bis nach Hallein.",
        ],
      },
      {
        titel: "Was Betriebe bei uns buchen",
        absaetze: [
          "Drei Dinge laufen dauerhaft: Social-Media-Promotion mit Posts und Story-Kampagnen auf unseren Kanälen, Reels und Videos, die wir selbst drehen und schneiden, und individuelle Kampagnen, wenn nichts davon passt.",
          "Dazu kommen vier Anlassfälle: Events ankündigen und am Tag selbst begleiten, Gastronomie und Locations zeigen, Recruiting für offene Stellen — bei Menschen, die schon hier leben — und Gewinnspiele. Wie das aussieht, steht auf der Startseite: Bei jeder Leistung läuft ein echter Beitrag als Beispiel.",
        ],
      },
      {
        titel: "Was wir nicht versprechen",
        absaetze: [
          "Zahlen für einen einzelnen Beitrag. Wir sagen, was wir produzieren und wie groß unsere Community ist — was ein bestimmtes Reel erreicht, hängt an zu vielem, worauf niemand Einfluss hat.",
          "Preise stehen aus demselben Grund nicht auf der Seite: Sie hängen an Umfang, Format und Zeitraum. Nach dem ersten Gespräch bekommt ihr eine konkrete Zahl statt einer geratenen.",
        ],
      },
      {
        titel: "39 Betriebe sind schon dabei",
        absaetze: [
          "Von der Bäckerei über den Barbershop bis zum Messezentrum — wer im Partnernetz steht, findet sich auf unserer Kundenseite. Wenn ihr wissen wollt, ob euer Betrieb dazupasst: eine Nachricht über das Kooperationsformular genügt, und ihr bekommt eine ehrliche Einschätzung statt eines Angebots für alles.",
        ],
      },
    ],
  },
  {
    slug: "stellenanzeige-salzburg-schalten",
    titel: "Offene Stelle in Salzburg besetzen — mit einer Anzeige, die Einheimische sehen",
    beschreibung:
      "Wie Betriebe ihre offene Stelle über Salzburgsucht ausschreiben: kuratierter Eintrag, Verbreitung über unsere Kanäle, Bewerbungen direkt ins Postfach.",
    kategorie: "Jobs",
    publishedAt: "2026-10-07",
    auszug:
      "Wer in Salzburg jemanden sucht, braucht keine hundert Klicks aus ganz Österreich, sondern zehn aus dem Umkreis.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Personal zu finden ist in der Gastronomie und im Handwerk gerade das größte Thema. Das Problem ist selten die Zahl der Bewerbungen, sondern woher sie kommen: Eine Anzeige auf einem großen Portal erreicht ganz Österreich, aber nicht die Leute, die zwei Straßen weiter wohnen.",
        ],
      },
      {
        titel: "Was gerade bei uns steht",
        absaetze: [
          "Drei Stellen, alle aus der Region: Foto- und Videograf bei icmedia, Barista in Teilzeit bei Naya, Mitarbeiter:in für Service und Küche bei Fifty 4 Burgers in der Linzer Gasse — dort in Voll- oder Teilzeit.",
          "Mehr sind es bewusst nicht. Eine Jobliste, die alles aufnimmt, ist schnell voll und damit nutzlos; wir zeigen Stellen von Betrieben, mit denen wir tatsächlich zu tun haben.",
        ],
      },
      {
        titel: "Wie eine Anzeige zustande kommt",
        absaetze: [
          "Ihr schreibt uns, was ihr sucht. Wir machen daraus einen Eintrag im Job-Bereich mit Aufgaben, Anforderungen und dem, was ihr bietet — und begleiten ihn auf unseren Kanälen, dort, wo unsere Community ohnehin täglich hinschaut.",
          "Bewerbungen laufen über eine E-Mail-Adresse, die ihr bestimmt. Kein Konto, kein Bewerbungsportal, kein Formular mit vierzehn Pflichtfeldern — das kostet erfahrungsgemäß mehr Bewerbungen, als es sortiert.",
        ],
      },
      {
        titel: "Was wir dafür brauchen",
        absaetze: [
          "Aufgaben, Anstellungsart, Arbeitsort und eine Kontaktadresse. Alles, was ihr nicht sicher sagen könnt, lassen wir weg, statt es zu schreiben: Eine Anzeige, die Dinge verspricht, die im Vorstellungsgespräch anders klingen, kostet euch den Bewerber genau dort.",
        ],
      },
    ],
  },
  {
    slug: "mr-wen-salzburg",
    titel: "Mr. Wen Salzburg: vier Standorte — und gratis Frühlingsrollen",
    beschreibung:
      "Mr. Wen gibt es in Maxglan, Mirabell, Kaigasse und Himmelreich. Mit dem Code SALZBURG SUCHT gibt es ab 10 € Bestellwert Frühlingsrollen gratis.",
    kategorie: "Gastro",
    publishedAt: "2026-10-13",
    auszug:
      "Vier Standorte in Salzburg — und eine Aktion, für die ihr nur einen Satz an der Theke braucht.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Diese Aktion ist beendet. Der Beitrag bleibt stehen, damit niemand wegen etwas hinfährt, das es nicht mehr gibt — was mit dem Code SALZBURG SUCHT noch gilt, steht in unserer Übersicht.",
          "Mr. Wen gehört zu den Betrieben, mit denen wir zusammengearbeitet haben. Wer in Salzburg asiatisch essen will, kommt an dem Namen schwer vorbei — es gibt ihn gleich viermal in der Stadt.",
        ],
      },
      {
        titel: "Wo ihr Mr. Wen findet",
        absaetze: [
          "In Maxglan, beim Mirabellplatz, in der Kaigasse und im Himmelreich. Damit ist links und rechts der Salzach jeweils einer in der Nähe — für die Altstadt die Kaigasse, für die Neustadt Mirabell.",
        ],
      },
      {
        titel: "Die Aktion",
        absaetze: [
          "Mit dem Rabattcode SALZBURG SUCHT gibt es ab einem Bestellwert von 10 € Frühlingsrollen gratis dazu. Der Code gilt bei Abholung im Laden — ihr nennt ihn einfach beim Bestellen.",
          "Dazugekommen ist seit Oktober eine zweite Bedingung: Folgt Mr. Wen auf Social Media. Beides zusammen — folgen und den Code nennen — und die Frühlingsrollen sind eure.",
          "Eine Befristung gibt es derzeit nicht. Sollte sich das ändern, sagen wir es hier und auf unseren Kanälen.",
        ],
      },
      {
        titel: "Warum wir das zeigen",
        absaetze: [
          "Weil solche Aktionen genau das tun, was wir gut finden: Sie bringen Leute an einem bestimmten Tag an einen bestimmten Ort, statt nur Reichweite zu erzeugen. Und weil ein gratis Vorspeise-Teller der niederschwelligste Grund ist, ein Lokal zum ersten Mal auszuprobieren.",
        ],
      },
    ],
  },
  {
    slug: "salzburg-umland-flachgau-tennengau",
    titel: "Nicht nur Stadt: Salzburgsucht im Flachgau und Tennengau",
    beschreibung:
      "Hallein, Oberalm, Puch, Bergheim, Wals-Siezenheim, Elixhausen: Warum unsere Karte und unser Partnernetz über die Stadtgrenze hinausreichen.",
    kategorie: "Community",
    publishedAt: "2026-10-20",
    auszug:
      "Sieben unserer Verstecke lagen außerhalb der Stadt. Das ist kein Ausflug, sondern Absicht.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "„Salzburg\u201c heißt für viele die Altstadt und höchstens noch der Bahnhof. Für die meisten Menschen, die hier leben, heißt es etwas anderes: Sie wohnen in Hallein, arbeiten in der Stadt, kaufen in Bergheim ein und gehen in Wals-Siezenheim ins Fitnessstudio.",
        ],
      },
      {
        titel: "Sieben Verstecke außerhalb der Stadt",
        absaetze: [
          "Von unseren 37 Verstecken lagen sieben im Umland: in Hallein, Oberalm und Puch im Tennengau, in Bergheim, Viehhausen, Kleßheim und Wals-Siezenheim im Flachgau. Wer die Karte auf der Startseite durchgeht, sieht das sofort.",
          "Das ist kein Zufall und auch kein Ausflug. Ein Versteck bringt Leute dazu, an einer Ecke stehen zu bleiben, an der sie sonst vorbeifahren — und im Umland ist dieser Effekt größer als in einer Gasse, durch die ohnehin jeden Tag Tausende gehen.",
        ],
      },
      {
        titel: "Partner jenseits der Stadtgrenze",
        absaetze: [
          "Auch im Partnernetz steht nicht nur Stadt: der Elixhausner Wirt in Elixhausen, Jumpdome in Wals-Siezenheim, Chef Döner in Bergheim. Betriebe im Umland haben dasselbe Problem wie die in der Stadt, nur schärfer — sie müssen Leute zu sich bringen, die nicht zufällig vorbeikommen.",
        ],
      },
      {
        titel: "Was das für Betriebe im Umland heißt",
        absaetze: [
          "Unsere Community wohnt in Stadt und Land. Für eine Ankündigung aus Hallein oder Bergheim ist das der Unterschied zwischen „schön für euch\u201c und „da fahr ich hin\u201c.",
          "Wenn euer Betrieb außerhalb der Stadt liegt und ihr überlegt, ob das überhaupt passt: Fragt einfach. Wir sagen auch, wenn es nichts bringt.",
        ],
      },
    ],
  },
  {
    slug: "zwei-matcha-um-zwei-euro-bei-naya",
    titel: "Zwei Matcha um 2 € bei Naya — am 2. Oktober",
    beschreibung:
      "Am 2. Oktober gibt es bei Naya zwei Matcha um zwei Euro. Was zu der Aktion bekannt ist und wo du die Details erfährst.",
    kategorie: "Gastro",
    publishedAt: "2026-09-16",
    auszug:
      "Einer für dich, einer zum Mitbringen: Am 2. Oktober gibt es bei Naya zwei Matcha um zwei Euro.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Am 2. Oktober gibt es bei Naya zwei Matcha um zwei Euro. Einen für dich, einen zum Mitbringen — mehr ist die Aktion nicht, und mehr muss sie auch nicht sein.",
        ],
      },
      {
        titel: "Warum wir das zeigen",
        absaetze: [
          "Naya gehört zu den Betrieben, mit denen wir zusammenarbeiten. Matcha ist dort kein Nebenprodukt, sondern das, wofür Leute hingehen — und ein Preis, bei dem man jemanden mitnimmt, passt zu einem Getränk, das ohnehin selten allein getrunken wird.",
          "Solche Aktionen kündigen wir an, weil sie genau das tun, was wir gut finden: Sie bringen Leute an einem bestimmten Tag an einen bestimmten Ort, statt nur Reichweite zu erzeugen.",
        ],
      },
      {
        titel: "Was noch offen ist",
        absaetze: [
          "Uhrzeit und Bedingungen geben wir bekannt, sobald sie feststehen. Wir schreiben hier bewusst nichts dazu, was wir nicht sicher wissen — nichts ist ärgerlicher, als wegen einer Uhrzeit hinzufahren, die sich jemand ausgedacht hat.",
          "Den aktuellen Stand gibt es wie immer zuerst auf unserem Instagram-Kanal. Dort steht auch, falls sich am Termin noch etwas ändert.",
        ],
      },
    ],
  },
  {
    slug: "was-nicht-auf-die-seite-kommt",
    titel: "Was bei uns nicht auf die Seite kommt",
    beschreibung:
      "Keine erfundenen Zahlen, keine Reichweitenversprechen, keine Stellen, die es nicht gibt: die Regeln, nach denen diese Website gebaut ist.",
    kategorie: "Hinter den Kulissen",
    publishedAt: "2026-09-29",
    auszug:
      "Über das, was fehlt, redet selten jemand. Dabei sagt es mehr über eine Seite aus als alles, was draufsteht.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Die meisten Seiten erzählen, was sie alles können. Wir schreiben hier einmal auf, was auf salzburgsucht.at bewusst nicht steht — weil man daran besser erkennt, worauf man sich verlassen kann.",
        ],
      },
      {
        titel: "Keine Zahl, die wir nicht belegen können",
        absaetze: [
          "Auf der Seite steht genau eine Reichweitenzahl, und die ist von uns bestätigt. Alles andere — TikTok-Zahlen, Aufrufe, Interaktionsraten — fehlt, solange wir es nicht sauber belegen können. Eine erfundene Zahl auf einer Seite, die Unternehmen überzeugen soll, ist kein Marketing, sondern ein Risiko.",
          "Dasselbe gilt für Termine. Beim neuen Standort von Salz & Zucker steht bis heute kein Eröffnungstag, weil wir keinen haben. Lieber eine Lücke als ein Datum, an dem jemand vor einer verschlossenen Tür steht.",
        ],
      },
      {
        titel: "Keine Marker, die Genauigkeit vortäuschen",
        absaetze: [
          "Auf der Karte mit unseren Verstecken kennen wir bei manchen Orten nur den Stadtteil, nicht die Adresse. Man könnte alle Punkte gleich zeichnen, niemandem wäre es aufgefallen. Stattdessen steht an jedem Punkt, wie genau er ist.",
        ],
      },
      {
        titel: "Keine Stellen, die es nicht gibt",
        absaetze: [
          "Im Job-Bereich standen anfangs Beispielinserate, damit wir das Layout bauen konnten. Die sind abgeschaltet, sobald echte Stellen da waren, und sie tauchen auch in Suchmaschinen nicht auf. Niemand soll sich auf eine Stelle bewerben, die als Platzhalter entstanden ist.",
        ],
      },
      {
        titel: "Kein Versprechen, das wir nicht halten können",
        absaetze: [
          "Betrieben sagen wir nicht zu, wie viele Menschen ein Beitrag erreicht. Wir können sagen, was wir produzieren und wie groß unsere Community ist. Was ein einzelner Beitrag tut, hängt an zu vielem, worauf niemand Einfluss hat.",
          "Das klingt nach Zurückhaltung und ist in Wahrheit Eigennutz: Eine Zusage, die man nicht hält, ist der kürzeste Weg zu einer Zusammenarbeit, die nur einmal stattfindet.",
        ],
      },
    ],
  },
  {
    slug: "warum-salzburgsucht",
    titel: "Warum Salzburgsucht?",
    beschreibung:
      "Warum es Salzburgsucht gibt: weil Salzburg mehr ist als drei Gassen, weil gute Tipps im Feed verschwinden und weil kleine Betriebe gesehen werden sollen.",
    kategorie: "Community",
    publishedAt: "2026-09-11",
    auszug:
      "Nicht, weil es noch einen Kanal gebraucht hätte. Sondern weil die Fragen, die hier jeder stellt, eine Antwort verdienen, die bleibt.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Salzburgsucht gibt es schon lange, bevor es diese Website gab. Trotzdem fragen uns Leute immer wieder dasselbe: Warum macht ihr das eigentlich? Hier die ehrliche Antwort — in vier Teilen.",
        ],
      },
      {
        titel: "Weil jeder dieselben Fragen stellt",
        absaetze: [
          "Wo ist es gerade gut? Was ist am Wochenende los? Wer hat neu aufgesperrt, wer stellt gerade ein? Das sind keine besonderen Fragen. Es sind die Fragen, die in Salzburg jeden Tag in Gruppenchats, in der Mittagspause und an der Bar gestellt werden.",
          "Genau dort hat Salzburgsucht angefangen: auf Instagram und TikTok, mit Antworten auf diese Fragen. Inzwischen folgen uns über 20.000 Menschen — nicht, weil wir laut sind, sondern weil die Fragen nicht weniger werden.",
        ],
      },
      {
        titel: "Weil Salzburg mehr ist als die Postkarte",
        absaetze: [
          "Die Festung, der Dom, die Getreidegasse — das kennt jeder, auch wer noch nie hier war. Aber wer hier wohnt, lebt in Lehen, in Itzling, in Maxglan, in Gnigl, in Hallein. Dort sperren die Lokale auf, von denen niemand im Reiseführer liest, und dort passiert das meiste von dem, was eine Stadt ausmacht.",
          "Deshalb verstecken wir unser Geld auch nicht nur in der Altstadt. Die Karte auf unserer Startseite zeigt es: Die Verstecke liegen über die ganze Stadt und bis ins Umland verteilt. Wer eins sucht, steht plötzlich an einer Ecke, an der er sonst nur vorbeifährt — und das ist der eigentliche Punkt.",
        ],
      },
      {
        titel: "Weil kleine Betriebe gesehen werden sollen",
        absaetze: [
          "Eine neue Bäckerei, ein Burgerlokal, ein Barbershop: Solche Betriebe haben selten ein Werbebudget, aber oft genau das, was Leute suchen. Irgendwann haben sie von selbst angefragt, ob wir sie zeigen — und daraus ist über die Zeit ein Netz aus Partnern geworden, das von der Gastronomie bis zu Salzburger Institutionen reicht.",
          "Wir zeigen sie so, wie unser Feed aussieht, nicht wie eine Anzeige. Das ist kein Stil, sondern der Grund, warum es funktioniert: Eine Empfehlung wirkt nur, solange sie sich wie eine anfühlt.",
        ],
      },
      {
        titel: "Weil ein Feed vergisst",
        absaetze: [
          "Ein Beitrag auf Instagram ist nach zwei Tagen weg. Die gute Adresse, die Stelle, die gerade frei ist, der Ort, an dem schon einmal etwas versteckt war — all das verdient einen festen Platz. Deshalb gibt es jetzt diese Website: als Archiv und Schaufenster zu dem, was auf unseren Kanälen passiert.",
          "Am Ende ist die Antwort auf „Warum Salzburgsucht?\u201c ganz einfach: Weil wir hier leben, weil wir wissen wollen, was los ist — und weil es offensichtlich vielen anderen genauso geht.",
        ],
      },
    ],
  },
  {
    slug: "keine-messung-auf-dieser-seite",
    titel: "Diese Website misst dich nicht",
    beschreibung:
      "Kein Analysedienst, keine Werbe-Cookies, keine Datenbank. Was Salzburgsucht auf der Website über dich erfährt — und was nicht.",
    kategorie: "Hinter den Kulissen",
    publishedAt: "2026-09-11",
    auszug:
      "Kein Google Analytics, kein Pixel, keine Datenbank. Was hier tatsächlich passiert, wenn du die Seite aufmachst.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Auf den meisten Websites lädt beim Öffnen ein halbes Dutzend Dienste mit, die niemand bestellt hat. Bei uns ist das anders, und weil das inzwischen erklärungsbedürftig ist, hier einmal in Ruhe: Was passiert, wenn du salzburgsucht.at aufmachst?",
        ],
      },
      {
        titel: "Kein Analysedienst",
        absaetze: [
          "Es ist kein Google Analytics eingebunden, kein Meta-Pixel, kein TikTok-Pixel. Auch nicht abgeschaltet oder auf Zustimmung wartend — es ist schlicht keines da. In unserer Datenschutzerklärung steht deshalb der Satz, dass aktuell nichts geladen und nichts gemessen wird, und dass ein Dienst dort namentlich stünde, sobald sich das ändert.",
          "Das heißt auch: Wir wissen nicht, wie viele Leute diesen Beitrag hier lesen. Ehrlich gesagt fehlt uns das manchmal. Es ist trotzdem die richtige Reihenfolge — erst entscheiden, was man wirklich braucht, dann einbauen.",
        ],
      },
      {
        titel: "Keine Datenbank",
        absaetze: [
          "Hinter der Seite steht keine Datenbank. Die Verstecke, die Partnerbetriebe, die Stellen und diese Beiträge liegen als Dateien im Projekt. Es gibt nichts, worin Besucherdaten landen könnten, weil es gar nichts gibt, worin etwas landet.",
          "Die einzige Ausnahme ist die Kooperationsanfrage: Wenn du das Formular ausfüllst, wird daraus eine E-Mail an unser Postfach. Sie geht über den Mailserver unseres Hosters — kein Drittanbieter, kein Umweg, keine Kopie irgendwo.",
        ],
      },
      {
        titel: "Und die Karte?",
        absaetze: [
          "Die Salzburg-Karte auf der Startseite lädt ihre Kacheln von OpenFreeMap. Das ist ein fremder Server, und dabei sieht dessen Betreiber deine IP-Adresse — anders kann er die Daten nicht ausliefern. Deshalb steht die Karte in der Datenschutzerklärung mit eigenem Absatz.",
          "Damit diese Anfrage nicht bei jedem Besuch losgeht, lädt die Karte erst, wenn du weit genug nach unten gescrollt hast. Wer nie so weit kommt, löst sie auch nie aus.",
        ],
      },
      {
        titel: "Warum wir das erzählen",
        absaetze: [
          "Weil eine Datenschutzerklärung etwas ist, das man liest, wenn es schon zu spät ist. Die Entscheidungen dahinter kann man auch einfach hinschreiben.",
          "Und weil es beim nächsten Mal nachprüfbar sein soll: Wenn hier irgendwann doch gemessen wird, steht es in der Datenschutzerklärung — und dieser Beitrag wäre dann veraltet. Sag uns Bescheid, wenn er es ist.",
        ],
      },
    ],
  },
  {
    slug: "wie-die-salzburg-karte-funktioniert",
    titel: "Wie die Salzburg-Karte funktioniert — und warum sie manchmal ungenau ist",
    beschreibung:
      "37 Verstecke auf einer Karte, aber nicht alle metergenau. Warum wir die Ungenauigkeit dazuschreiben, statt sie zu verstecken.",
    kategorie: "Hinter den Kulissen",
    publishedAt: "2026-09-18",
    auszug:
      "Ein Marker sieht immer metergenau aus. Bei acht von 37 ist er es nicht — und die Karte sagt das dazu.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Auf unserer Startseite steht eine Karte mit 37 Punkten. Jeder Punkt ist ein Ort, an dem bei einer unserer Aktionen schon einmal etwas versteckt war. Was auf den ersten Blick wie eine simple Punktesammlung aussieht, hatte beim Bauen ein Problem, über das wir länger nachgedacht haben als über alles andere daran.",
        ],
      },
      {
        titel: "Ein Marker lügt von Natur aus",
        absaetze: [
          "Ein Punkt auf einer Karte behauptet immer dasselbe: genau hier. Bei siebzehn unserer Verstecke stimmt das auch — da kennen wir die Adresse. Bei sieben kennen wir nur die Straße. Bei acht nur den Stadtteil, und bei fünf nur die Gemeinde.",
          "Man könnte die Punkte trotzdem alle gleich zeichnen. Niemand würde es merken. Genau deshalb machen wir es nicht: Die Karte zeigt zu jedem Punkt die Genauigkeitsstufe, und wer auf einen Marker im Stadtteil Maxglan klickt, liest dort ausdrücklich, dass es die Mitte des Stadtteils ist und keine Adresse.",
        ],
      },
      {
        titel: "Woher die Koordinaten kommen",
        absaetze: [
          "Nicht aus dem Kopf. Jede Koordinate stammt aus OpenStreetMap und wurde einzeln nachgesehen, bevor sie in die Datei kam. Eine geratene Koordinate sieht auf einer Karte nämlich exakt so aus wie eine richtige — das ist das ganze Problem an geratenen Koordinaten.",
          "Drei Ortsnamen aus unserer ursprünglichen Liste gab es in Salzburg gar nicht. Aus der „Blindergasse\u201c wurde die Bindergasse in Maxglan, aus der „Schlossbrücke\u201c die Staatsbrücke, und die „Bergbräuhofstraße\u201c heißt in Wirklichkeit Bergerbräuhofstraße und liegt in Schallmoos, ein Stück nördlich hinter dem Porsche-Standort. Der letzte Punkt hat deshalb monatelang ganz ohne Marker in der Liste gestanden, bis der Name geklärt war.",
        ],
      },
      {
        titel: "Was die Karte bewusst nicht zeigt",
        absaetze: [
          "Ein laufendes Versteck steht dort nie. Die Karte ist ein Archiv, kein Hinweisgeber — sonst wäre das Suchen vorbei, bevor es angefangen hat.",
          "Dreißig der 37 Punkte liegen in der Stadt, sieben im Umland: Hallein, Oberalm, Puch, Bergheim, Viehhausen, Kleßheim und Wals-Siezenheim. An drei Orten war mehr als einmal etwas versteckt — Altstadt, Maxglan und Hauptbahnhof.",
        ],
      },
    ],
  },
  {
    slug: "salzburg-ist-groesser-als-die-getreidegasse",
    titel: "Salzburg ist größer als die Getreidegasse",
    beschreibung:
      "Unsere Verstecke verteilen sich über Lehen, Itzling, Gnigl, Taxham und das Umland. Ein Blick auf die Stadt jenseits der Postkartenansicht.",
    kategorie: "Community",
    publishedAt: "2026-09-25",
    auszug:
      "30 Verstecke in der Stadt, sieben im Umland — und die wenigsten davon dort, wo die Reisebusse halten.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Wenn Salzburg im Fernsehen vorkommt, sieht man drei Dinge: die Festung, den Dom und die Getreidegasse. Das ist nicht falsch, aber es ist ungefähr so vollständig wie eine Beschreibung von Wien, die beim Stephansdom aufhört.",
        ],
      },
      {
        titel: "Wo wir tatsächlich waren",
        absaetze: [
          "Unsere Verstecke sind über die ganze Stadt verteilt: Lehen, Itzling, Maxglan, Taxham, Liefering, Gnigl, Schallmoos, Nonntal, Aigen, die Elisabeth-Vorstadt, Mülln. Dazu Orte, die auf keiner Postkarte vorkommen und trotzdem jeder kennt, der hier wohnt — der Hauptbahnhof, das Europark, das LKH, der Überfuhrsteg.",
          "Sieben Verstecke lagen außerhalb der Stadt: in Hallein, Oberalm, Puch, Bergheim, Viehhausen, Kleßheim und Wals-Siezenheim. Salzburg hört an der Stadtgrenze nicht auf, und ein guter Teil unserer Community wohnt dort.",
        ],
      },
      {
        titel: "Warum das kein Zufall ist",
        absaetze: [
          "Es wäre einfacher, immer in die Altstadt zu gehen. Dort ist immer jemand, dort findet sich alles schnell, und die Bilder sehen gut aus. Nur bringt das niemanden irgendwohin, wo er nicht ohnehin schon war.",
          "Ein Versteck in Gnigl heißt, dass jemand in Gnigl aus der Tür geht und um die Ecke schaut. Manchmal steht er dabei zum ersten Mal seit Jahren bewusst an einer Straße, an der er sonst nur vorbeifährt. Das ist der eigentliche Punkt an der Sache — das Geld ist nur der Anlass.",
        ],
      },
      {
        titel: "Wo als Nächstes?",
        absaetze: [
          "Verraten wir nicht. Aber wer sich die Karte auf unserer Startseite ansieht, erkennt schnell, welche Ecken der Stadt bei uns noch fehlen. Vorschläge nehmen wir gerne — am besten als Nachricht auf Instagram.",
        ],
      },
    ],
  },
  {
    slug: "so-laeuft-eine-zusammenarbeit",
    titel: "Was passiert, wenn ihr uns schreibt",
    beschreibung:
      "Von der ersten Nachricht bis zum fertigen Beitrag: wie eine Zusammenarbeit mit Salzburgsucht abläuft und was wir dafür brauchen.",
    kategorie: "Hinter den Kulissen",
    publishedAt: "2026-10-02",
    auszug:
      "Kein Verkaufsgespräch, kein Paket mit drei Häkchen. Was nach der ersten Nachricht tatsächlich passiert.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Wir bekommen regelmäßig Nachrichten von Betrieben, die mit uns arbeiten wollen und nicht wissen, wie so etwas abläuft. Deshalb einmal der ganze Weg, von der ersten Nachricht bis zu dem Moment, in dem etwas online geht.",
        ],
      },
      {
        titel: "Erst die Frage, dann das Angebot",
        absaetze: [
          "Der erste Schritt ist eine Nachricht — über das Kooperationsformular auf der Website oder auf Instagram. Was wir darin brauchen, ist nicht der gewünschte Beitragstyp, sondern das Ziel: Neueröffnung? Eine Stelle, die seit Monaten offen ist? Ein Mittagsgeschäft, das nicht anläuft? Danach richtet sich alles Weitere.",
          "Preise stehen bewusst nicht auf der Website. Sie hängen an Umfang, Format und Zeitraum, und eine Zahl ohne diese drei Angaben wäre geraten. Nach dem ersten Gespräch bekommt ihr eine konkrete.",
        ],
      },
      {
        titel: "Was wir anbieten",
        absaetze: [
          "Drei Dinge machen wir dauerhaft: Social-Media-Promotion mit Posts und Story-Kampagnen auf unseren Kanälen, Reels und Videos, die wir selbst drehen und schneiden, und individuelle Kampagnen, wenn nichts davon passt.",
          "Dazu kommen vier Anlassfälle: Events ankündigen und am Tag selbst begleiten, Gastronomie und Locations so zeigen, dass Leute hingehen, Recruiting für offene Stellen — bei Menschen, die schon hier leben — und Gewinnspiele, die die Community tatsächlich bewegen.",
        ],
      },
      {
        titel: "Wie das Ergebnis aussieht",
        absaetze: [
          "Wie unser Feed. Das ist keine Stilfrage, sondern der Grund, warum es funktioniert: Ein Beitrag, der aussieht wie eine Anzeige, wird wie eine Anzeige weggescrollt. Deshalb drehen und schneiden wir selbst, statt fertiges Material zu übernehmen.",
          "Was wir nicht machen: Reichweitenzahlen versprechen. Wir können sagen, welche Formate wir produzieren und wie viele Menschen unseren Kanälen folgen. Was ein einzelner Beitrag erreicht, hängt an zu vielem, worauf niemand Einfluss hat — und eine Zusage, die man nicht halten kann, ist der schnellste Weg zu einer Zusammenarbeit, die nur einmal stattfindet.",
        ],
      },
    ],
  },
  {
    slug: "stellen-aus-salzburg",
    titel: "Warum bei uns nur eine Handvoll Stellen steht",
    beschreibung:
      "Salzburgsucht zeigt ausgewählte Stellen von Betrieben aus der Region statt einer endlosen Liste. Was gerade offen ist und wie die Bewerbung läuft.",
    kategorie: "Jobs",
    publishedAt: "2026-09-04",
    auszug:
      "Drei Stellen stehen gerade auf der Seite. Warum es nicht zweihundert sind — und was passiert, wenn du dich bewirbst.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Auf Salzburgsucht gibt es einen Job-Bereich, und wer ihn aufmacht, findet dort gerade drei Stellen. Das ist kein Anfangszustand, den wir möglichst schnell hinter uns bringen wollen — es ist der Plan.",
        ],
      },
      {
        titel: "Was gerade offen ist",
        absaetze: [
          "icmedia sucht einen Foto- und Videografen (m/w/d) in Vollzeit für Salzburg. Shootings bei Kunden vor Ort, Reels und TikToks drehen und schneiden, Bildbearbeitung und Farbkorrektur. Wer schon einmal versucht hat, ein Reel so zu bauen, dass es nicht nach Werbung aussieht, weiß, worum es bei der Stelle geht.",
          "Naya sucht eine:n Barista (m/w/d) in Teilzeit. Kaffee und Matcha zubereiten, Bestellungen aufnehmen, die Theke im Griff haben. Erfahrung an der Maschine ist willkommen, aber keine Bedingung — eingeschult wird vor Ort.",
          "Fifty 4 Burgers sucht Mitarbeiter:innen für Service und Küche, in Voll- oder Teilzeit, im Lokal in der Linzer Gasse. Erfahrung in der Gastronomie ist willkommen, aber keine Bedingung — eingeschult wird vor Ort.",
          "Alle drei Ausschreibungen stehen vollständig im Job-Bereich: Aufgaben, Anforderungen und das, was der Betrieb dafür bietet.",
        ],
      },
      {
        titel: "Warum es nicht mehr sind",
        absaetze: [
          "Eine Jobbörse, die alles aufnimmt, ist schnell voll und damit nutzlos. Man scrollt an hundert Inseraten vorbei, von denen die Hälfte seit Monaten unverändert dasteht, und weiß am Ende weniger als vorher.",
          "Wir zeigen Stellen von Betrieben, mit denen wir tatsächlich zu tun haben. Das begrenzt die Zahl ganz von selbst — und sorgt dafür, dass es eine Stelle auch wirklich gibt, wenn sie hier steht.",
        ],
      },
      {
        titel: "Wie die Bewerbung läuft",
        absaetze: [
          "Alle drei Stellen laufen im Moment über uns. Der Bewerbungsknopf öffnet eine E-Mail an office@salzburgsucht.at; von dort geht deine Bewerbung an den Betrieb weiter. Kein Konto, kein Formular mit vierzehn Pflichtfeldern.",
          "Wenn du eine Stelle offen hast und sie hier sehen willst, schreib uns einfach — ob sie zu dem passt, was wir zeigen, klären wir dann gemeinsam.",
        ],
      },
    ],
  },
  {
    slug: "partnernetz-salzburg",
    titel: "39 Betriebe: mit wem wir in Salzburg zusammenarbeiten",
    beschreibung:
      "Von der Bäckerei bis zum Messezentrum — ein Überblick über die Betriebe im Partnernetz von Salzburgsucht und wie so eine Zusammenarbeit aussieht.",
    kategorie: "Hinter den Kulissen",
    publishedAt: "2026-09-04",
    auszug:
      "16 davon sind Gastro, der Rest reicht von Freizeit über Mobilität bis zu Institutionen. Ein Blick auf die Liste — und darauf, was dahintersteckt.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Wer auf unserer Partnerseite nach unten scrollt, liest 39 Namen. Manche kennt in Salzburg jeder, andere sind kleine Betriebe mit ein paar hundert Followern. Beides steht bei uns nebeneinander, und das ist Absicht.",
        ],
      },
      {
        titel: "Wer dabei ist",
        absaetze: [
          "Der größte Block ist die Gastronomie: 16 Betriebe, von Fifty 4 Burgers in der Linzer Gasse über die Bäckerei Salz & Zucker bis zum Elixhausner Wirt. Dazu kommen fünf aus dem Freizeitbereich, fünf rund um Mobilität, vier Institutionen wie die AK Salzburg und das WIFI, drei Medienbetriebe, zwei aus dem Handel und je einer aus IT, Fitness, Lifestyle und Events.",
          "Zwanzig davon sind auf der Partnerkarte verortet. Bei den übrigen fehlt uns schlicht die genaue Adresse. Sie stehen trotzdem in der Liste — wer sie sucht, soll lesen, dass es sie gibt, und nicht glauben, wir hätten sie vergessen.",
        ],
      },
      {
        titel: "Was Zusammenarbeit bei uns heißt",
        absaetze: [
          "In den meisten Fällen läuft es über unsere Kanäle: ein Feed-Post, eine Story-Kampagne, ein Reel, das wir selbst drehen und schneiden. Manchmal ist es ein einzelner Beitrag zu einer Neueröffnung, manchmal eine Zusammenarbeit über mehrere Monate.",
          "Was wir nicht machen, sind Standardpakete mit drei Häkchen und einem Preis darunter. Wir fragen zuerst, was erreicht werden soll, und bauen den Weg danach — deshalb steht auf der Unternehmensseite auch keine Preisliste.",
        ],
      },
      {
        titel: "Wie man dazukommt",
        absaetze: [
          "Es gibt keine Aufnahmeprüfung und keine Warteliste. Der übliche Weg ist eine Nachricht: über das Kooperationsformular hier auf der Website oder direkt auf Instagram.",
          "Danach reden wir darüber, was für den Betrieb Sinn ergibt. Und wenn nichts davon passt, sagen wir das auch — das ist für beide Seiten billiger als eine Zusammenarbeit, die niemand gebraucht hat.",
        ],
      },
    ],
  },
  {
    slug: "geld-verstecken-in-salzburg",
    titel: "Wir verstecken Geld in Salzburg — so funktioniert das",
    beschreibung:
      "Salzburgsucht versteckt immer wieder Geld in der Stadt. Wie die Aktion abläuft, wo schon Verstecke waren und wie du beim nächsten dabei bist.",
    kategorie: "Community",
    publishedAt: "2026-08-27",
    auszug:
      "37 Verstecke stehen inzwischen auf unserer Karte — vom Kai bis nach Gnigl. Was dahintersteckt und wie du beim nächsten dabei bist.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Irgendwo in Salzburg klebt gerade vielleicht ein Kuvert unter einer Parkbank. Wir verstecken immer wieder Geld in der Stadt — und wer es findet, behält es. So einfach ist die Aktion, und genau deshalb funktioniert sie.",
        ],
      },
      {
        titel: "Wie ein Versteck abläuft",
        absaetze: [
          "Angekündigt wird jedes Versteck auf unserem Instagram-Kanal. Dort kommen auch die Hinweise — wer uns folgt, erfährt zuerst, wann und wo es wieder losgeht. Mehr braucht es nicht: kein Formular, keine Anmeldung, keine Teilnahmebedingungen mit Sternchen.",
          "Gefunden wird schneller, als man denkt. Die Community ist inzwischen groß genug, dass ein Versteck selten lange liegen bleibt — manche sind innerhalb einer Stunde weg.",
        ],
      },
      {
        titel: "37 Verstecke und eine Karte",
        absaetze: [
          "Jedes vergangene Versteck steht auf der Salzburg-Karte auf unserer Startseite — inzwischen 37 Stück, von der Altstadt über Mülln bis nach Gnigl und Aigen. Die Karte zeigt bewusst nur, was schon vorbei ist: Ein aktives Versteck wird dort nie markiert, sonst wäre es keines.",
          "Wer die Karte durchgeht, sieht auch, dass wir nicht nur die Getreidegasse kennen. Die Verstecke verteilen sich über die ganze Stadt, und genau das ist der Punkt: Salzburg ist mehr als die drei Gassen, die jeder Tourist fotografiert.",
        ],
      },
      {
        titel: "Warum wir das machen",
        absaetze: [
          "Salzburgsucht ist als Community-Kanal entstanden, und eine Community lebt davon, dass etwas passiert — nicht nur im Feed, sondern in der Stadt. Die Geldverstecke bringen Leute an Orte, an denen sie sonst nie stehen bleiben würden. Das ist der ganze Trick.",
          "Wann das nächste Versteck kommt? Das verraten wir dort, wo alles bei uns anfängt: auf Instagram.",
        ],
      },
    ],
  },
  {
    slug: "salz-und-zucker-linzergasse",
    titel: "Salz & Zucker sperrt in der Linzergasse 2 auf",
    beschreibung:
      "Die Salzburger Bäckerei Salz & Zucker eröffnet demnächst einen neuen Standort in der Linzergasse 2 — frisch und handgemacht, mitten in der Stadt.",
    kategorie: "Gastro",
    publishedAt: "2026-08-27",
    auszug:
      "Die Bäckerei, die seit einem Jahr täglich frisch backt, kommt in die Linzergasse. Was wir schon wissen — und was noch offen ist.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Die Linzergasse bekommt eine Bäckerei: Salz & Zucker eröffnet demnächst in der Linzergasse 2 einen neuen Standort — auf der rechten Altstadtseite, ein paar Schritte von der Staatsbrücke.",
        ],
      },
      {
        titel: "Wer dahintersteht",
        absaetze: [
          "Salz & Zucker backt seit über einem Jahr täglich frisch und von Hand — herzhaft und süß, wie es im Namen steckt. Im Sommer hat die Bäckerei ihr einjähriges Bestehen gefeiert, und wer den Kanal @szbaeckerei verfolgt, weiß: Die Torten dort sind der heimliche Star.",
        ],
      },
      {
        titel: "Was noch offen ist",
        absaetze: [
          "Das genaue Eröffnungsdatum steht noch nicht fest — sobald es fixiert ist, erfährst du es auf unseren Kanälen. Auch Öffnungszeiten und Sortiment des neuen Standorts geben wir weiter, sobald sie feststehen.",
          "Bis dahin gilt: Augen offen halten, wenn du über die Staatsbrücke gehst. Und wer nicht warten will, findet Salz & Zucker schon jetzt auf Instagram.",
        ],
      },
    ],
  },
  {
    slug: "was-ist-salzburgsucht",
    titel: "Was Salzburgsucht ist — und was hier gerade entsteht",
    beschreibung:
      "Aus einem Salzburger Instagram-Kanal mit über 20.000 Followern wird eine Plattform: Empfehlungen, Aktionen, Kooperationen und Jobs aus der Region.",
    kategorie: "Hinter den Kulissen",
    publishedAt: "2026-08-27",
    auszug:
      "Angefangen hat alles im Feed. Warum es jetzt eine Website gibt, was hier steht und was als Nächstes kommt.",
    abschnitte: [
      {
        titel: null,
        absaetze: [
          "Salzburgsucht ist auf Instagram und TikTok entstanden — mit dem, was Menschen hier ohnehin ständig suchen: Wo ist es gerade gut? Was ist am Wochenende los? Wer stellt gerade ein? Inzwischen folgen dem Kanal über 20.000 Menschen, und aus einzelnen Beiträgen ist eine der größten Salzburg-Communities auf Social Media geworden.",
        ],
      },
      {
        titel: "Warum eine Website?",
        absaetze: [
          "Ein Beitrag im Feed ist nach zwei Tagen weg. Vieles von dem, was wir machen, verdient aber einen festen Ort: die Karte mit allen bisherigen Geldverstecken, die Betriebe, mit denen wir arbeiten, ausgewählte Stellen aus der Region — und jetzt auch diesen Blog.",
          "Die Website ersetzt den Feed nicht. Sie ist das Archiv und das Schaufenster dazu: Was auf Instagram passiert, bleibt hier auffindbar.",
        ],
      },
      {
        titel: "Was hier steht",
        absaetze: [
          "Auf der Startseite findest du die Salzburg-Karte mit jedem vergangenen Versteck, aktuelle Ankündigungen aus Gastro und Community sowie einen kleinen Job-Bereich mit ausgewählten Stellen von Betrieben aus der Region — bewusst kuratiert statt Masse.",
          "Für Unternehmen gibt es eine eigene Seite: Wer mit uns arbeiten will — von einem einzelnen Reel bis zur laufenden Zusammenarbeit — findet dort die Formate und den direkten Draht.",
        ],
      },
      {
        titel: "Was als Nächstes kommt",
        absaetze: [
          "Wir bauen die Plattform Schritt für Schritt aus und schauen dabei genau hin, was tatsächlich genutzt wird. Im Blog erscheinen ab jetzt regelmäßig Beiträge: Neueröffnungen, Aktionen, Empfehlungen — das, was unsere Community ohnehin von uns kennt, nur mit mehr Platz als in einer Caption.",
          "Wenn du nichts verpassen willst: Auf Instagram sind wir täglich. Hier im Blog immer dann, wenn es etwas zu erzählen gibt.",
        ],
      },
    ],
  },
];

/**
 * Der heutige Tag als `JJJJ-MM-TT`, gerechnet in Salzburger Zeit.
 *
 * Nicht `new Date().toISOString()`: Das rechnet in UTC. Ein Beitrag fuer den
 * 12. September waere damit ab 12.09. 02:00 Salzburger Zeit da — und im
 * Winter ab 01:00. Der Unterschied faellt nur an einem einzigen Tag im Jahr
 * auf, naemlich dann, wenn jemand nachts darauf schaut; aber ein Datum, das
 * je nach Jahreszeit anders kippt, ist kein Datum.
 *
 * Die Sprache `sv-SE` steht hier, weil ihr Datumsformat bereits
 * `JJJJ-MM-TT` ist — das erspart das Zusammensetzen aus Einzelteilen.
 */
function heute(): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Vienna" }).format(new Date());
}

/**
 * ALLE Beitraege, auch die noch nicht erschienenen.
 *
 * Fuer Werkzeuge gedacht (scripts/pruefe-blog.mts), nicht fuer Seiten. Wer
 * das hier in einer Komponente aufruft, stellt den Vorrat ins Schaufenster.
 */
export function getAlleBlogPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Die veroeffentlichten Beitraege, neueste zuerst. */
export function getBlogPosts(): BlogPost[] {
  const stichtag = heute();
  return getAlleBlogPosts().filter((post) => post.publishedAt <= stichtag);
}

/**
 * Ein Beitrag, sofern er erschienen ist.
 *
 * Ein Beitrag aus dem Vorrat liefert `null` und damit eine 404-Seite — er
 * ist auch dann nicht erreichbar, wenn jemand die Adresse kennt oder raet.
 */
export function getBlogPost(slug: string): BlogPost | null {
  const stichtag = heute();
  return blogPosts.find((post) => post.slug === slug && post.publishedAt <= stichtag) ?? null;
}
