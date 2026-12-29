/** The words with a picture (tools/art_import.py); the pictures lie on the books host. */
const PICTURES = new Set(
  `
abfahrt absender abstellkammer adventskalender altbau ampel ananas ankunft anzeigetafel aprikose arbeitsplatte ast
aubergine aufstrich aussicht ausweis autobahn automat backenzahn bauch baumarkt baumwolle beamer becher benzin
bildschirm birne blinker boden bordrestaurant bratkartoffeln brieftasche bruch buegeleisen buehne butterbrot
computer dach dachterrasse decke denkmal dusche ehepaar ei eichhoernchen eimer einbahnstrasse einkaufsliste
einschreiben einschulung eiswuerfel eiszapfen erde etikett fahrplan farbe feder feld fernglas fernseher festplatte
fieber finger foto frischkaese futter gangschaltung garderobe gardine gartenmoebel gebirge geburtstagskarte
gefrierfach gegensprechanlage geldautomat gemaelde gepaeck gepaeckablage gepaecktraeger geruest geschirr gesicht
getraenk giesskanne guertel haar haarschnitt haarspange hafermilch hals halsband halsschmerzen handschuhfach harke
hauptbahnhof hauseingang heizkoerper hemd herbst himbeere himmel hochbeet hochhaus holz honig hosentasche
hubschrauber hundeleine husten innenhof innenstadt kamm kaninchen karteikarte kassenbon kehrblech keller kinderwagen
kiosk klappfahrrad kleber kleid kleidung kleingeld knospe kochloeffel koerper kofferraum konferenzraum konzert
kopfschmerzen kraehe krankenhaus krawatte kreuzung kuechenuhr kugelschreiber kunde kuscheltier kuvert ladegeraet
laden lappen lastenrad laub lautsprecher leinwand leiter lenkrad lieferbote lippe loch loewe magen mahlzeit markt
mehrkornbroetchen mensa messer mietvertrag mikrowelle milchkaffee moebel moewe mohnschnecke motorhaube muecke
muelltrennung nachmittag nachttisch nagel nase notruf oeffnungszeiten ohr orange orangensaft paeckchen papier
parkluecke pfandflasche pfanne pfeil pfirsich pflaster pfote pollenflug preis rasen rasierer rechnung
rechtsanwaeltin regenjacke regionalzug reifen reisepass rock roentgenbild rosenkohl rosine ruecken sattel schatten
schatz schaufel scheibe scheibenwischer scheinwerfer schlagzeug schlauch schliessfach schluesselbund schmetterling
schneeballschlacht schneeflocke schneekugel schneidebrett schreibwaren schrippe schueler schuerze schuessel
schwester seife serviette skulptur sofa sonnenaufgang sonnenbrand sonnenbrille sonnenhut spachtel spaeti sperrmuell
spielfigur spielzeug sporthalle spuele spuelmittel stadt steckdose stift stirn stoff stromausfall tacker tal
taschentuch tastatur telefonzelle ticket tier tisch tomate traene tresen trichter tuerknauf turm ufer verband
vitrine vorspeise waage walnuss waschbecken waschmittel wasserkocher weg weihnachten werbeplakat weste
windschutzscheibe wohnmobil wohnzimmer wolke wuerfel zahnreinigung zange zeigefinger zeugnis ziege zimmerschluessel
zugbegleiter zutat
`
    .trim()
    .split(/\s+/),
);

/** A word with several meanings has the picture of one of them. */
const MEANINGS: Record<string, RegExp> = {
  decke: /^(?!.*ceiling).*blanket/i,
  abfahrt: /^(?!.*exit)/i,
  geschirr: /^(?!.*harness)/i,
  schatz: /^(?!darling)/i,
  leiter: /ladder/i,
  verband: /bandag|dressing/i,
  preis: /price|cost/i,
  scheibe: /slice/i,
  bruch: /fractur|break|broken/i,
  erde: /earth/i,
  weg: /way|path/i,
  feder: /feather/i,
  boden: /floor/i,
  becher: /cup|tub|pot/i,
  stoff: /fabric|cloth/i,
  turm: /tower/i,
  ticket: /ticket/i,
};

const plain = (word: string) =>
  word.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");

/** The picture of a German noun, with or without its article. */
export function wordPicture(german: string, english = ""): string | undefined {
  const noun = /^(?:(?:der|die|das) )?([A-ZÄÖÜ][a-zäöüß]+)(?=$|[,/(]| [/(])/.exec(german)?.[1];
  const name = noun && plain(noun);
  if (!name || !PICTURES.has(name) || MEANINGS[name]?.test(english) === false) return undefined;
  return `https://books.dabeideutsch.com/_dabei/words/${name}.webp`;
}
