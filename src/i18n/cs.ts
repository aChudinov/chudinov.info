// Czech. Prose is translated; code, identifiers, shell commands, commit hashes,
// note names and musical terms (forward roll, open G, da capo, Scruggs style…) stay
// as in English. The name stays Latin ("Alexey Chudinov"), as in Czech usage.
import type { TranslationKey } from './en';

export const cs = {
  // ---- document / meta ----
  'meta.title.builder': 'Alexey Chudinov — full-stack AI architekt',
  'meta.title.music': 'Alexey Chudinov — banjo, znovu se učím levou rukou',
  'meta.description':
    'Alexey Chudinov — full-stack AI architekt v Praze a hráč na pětistrunné bluegrassové banjo, který se nástroj učí znovu levou rukou.',

  // ---- topbar ----
  'topbar.soul.builder': '/ soul.01',
  'topbar.soul.music': '/ soul.02',
  'topbar.side.it': 'IT',
  'topbar.side.music': 'Hudba',
  'flip.aria.toMusic': 'Přepnout na hudební stranu',
  'flip.aria.toIt': 'Přepnout na IT stranu',
  'lang.aria': 'Jazyk',

  // ---- builder · hero ----
  'hero.h1.main': 'AI architekt.',
  'hero.h1.q': ' Celý stroj — od prohlížeče až po model.',
  'hero.lede':
    '<b>Alexey Chudinov</b>, žiju v Praze. Roky jsem vedl front-end a rostl směrem k architektuře; teď stavím systémy s AI v centru — agenti, retrieval a pipeliny a mantinely, které je drží poctivé. Zajímá mě celý systém, ne jedna vrstva.',
  'hero.cta.sayHello': 'Napsat',
  'hero.cta.linkedin': 'LinkedIn',

  // ---- builder · terminal ----
  'term.aria': 'Interaktivní terminál',
  'term.title': 'alexey@chudinov — zsh',
  'term.whoami.out': 'alexey chudinov — ai architekt',
  'term.uptime.out': 'běžím od roku 2002 — dělám web',
  'term.stack.out': 'front-end, node.js → full-stack → architekt → ai systémy',
  'term.why': 'proč jsi tady?',
  'term.menu.aria': 'Proč jsi tady? Vyber jednu možnost.',
  'term.menu.hire': 'najmout',
  'term.menu.collab': 'spolupráce',
  'term.menu.curious': 'zvědavost',
  'term.menu.banjo': 'banjo',
  'term.resp.hire': 'teď práci nehledám — ale dobré konverzaci se nebráním ↓',
  'term.resp.collab': 'mám rád dobrý problém — formulář je hned níž ↓',
  'term.resp.curious': 'udělej si pohodlí. scrolluj dál ↓',
  'term.resp.banjo': 'špatná duše — klikni na HUDBA vpravo nahoře ♪',

  // ---- builder · the arc ----
  'arc.label': 'Dráha',
  'arc.h': 'Jedna kariéra, commity od roku 2002.',
  'arc.lede':
    'Ne přímka — větví se a merguje. Web, oklika přes materiálové inženýrství a výzkum, zpátky k webu — a teď AI. Každý krok se pořád kompiluje do toho, co dělám dnes.',
  'arc.c1.msg': 'první kontakt — html a javascript',
  'arc.c1.body':
    'Web jsem se naučil sám, jaký tehdy byl — view-source, tabulky, inline skripty. Jiskra, která nikdy úplně nezhasla.',
  'arc.c2.msg': 'materiálové inženýrství na BMSTU',
  'arc.c2.body':
    'Odbočil jsem do vlastní větve — materiálové inženýrství na Baumanově moskevské státní technické univerzitě, úplná oklika od kódu.',
  'arc.c3.msg': 'seniorní výzkumný inženýr · patent',
  'arc.c3.body':
    'Pracoval jsem jako seniorní výzkumný inženýr a získal patent. Roky myšlení v systémech, důkazech a tolerancích.',
  'arc.c4.msg': 'merge: zpátky k webu',
  'arc.c4.body':
    'Zmergoval jsem tu okliku zpět a vrátil se k webovému vývoji natrvalo — roky výzkumu ze mě udělaly ostřejšího inženýra.',
  'arc.c5.msg': 'druhý titul — informatika',
  'arc.c5.body':
    'Získal jsem druhý titul z informatiky na Lomonosovově moskevské státní univerzitě — přední univerzitě země.',
  'arc.c6.msg': 'inženýrství ve velkém',
  'arc.c6.body':
    'Front-end v předních firmách, mezi nimi Yandex. Naučil jsem se, jak se rozhraní chovají při reálných uživatelích a reálném provozu.',
  'arc.c7.msg': 'nová země, vyšší sázky',
  'arc.c7.body':
    'Přestěhoval jsem se do Česka a stavěl ve fintechu — kde správnost, latence a důvěra nejsou volitelné.',
  'arc.c8.msg': 'v čele vývoje AI',
  'arc.c8.body':
    'Teď vedu vývoj AI v Zenoo — agenti, retrieval, pipeliny a mantinely kolem nich.',
  'arc.c9.msg': 'vlastní projekty',
  'arc.c9.body':
    'Větev, která se nikdy nemerguje: pár vlastních projektů, které si vedu ve volném čase — pořád se něco staví.',

  // ---- builder · the machine ----
  'machine.label': 'Stroj',
  'machine.h': 'Požadavek musí přežít celou cestu.',
  'machine.lede':
    'Produkční AI systém je pipeline, ne prompt. Navrhuji každou jeho fázi — a mantinely mezi nimi.',
  'machine.code.aria':
    'Typovaná pipeline AI požadavku: vezmi požadavek, pak načti opěrná data, uvažuj s nástroji, ohlídej validací a evaly a odpověz — podložené, dohledatelné a v rozpočtu. Komentář poznamenává: navrhuji celý stroj, ne jednu vrstvu; láme se to obvykle mezi fázemi.',
  'machine.code.c1': 'opěrná data, seřazená a ohraničená',
  'machine.code.c2': 'nástroje, plánování, orchestrace',
  'machine.code.c3': 'validace, evaly, bezpečné fallbacky',
  'machine.code.c4': 'podložené, dohledatelné, v rozpočtu',
  'machine.code.c5': 'navrhuji celý stroj, ne jednu vrstvu —',
  'machine.code.c6': 'láme se to obvykle mezi fázemi.',

  // ---- builder · contact ----
  'contact.label': 'Napiš',
  'contact.h': 'Vždy rád pokecám o systémech, AI — nebo banju.',
  'contact.lede':
    'Tohle je můj kout webu, ne prodejní stránka. Jestli tě tu něco oslovilo, napiš pár řádků — nebo otoč kartu.',
  'contact.form.head': 'napsat zprávu',
  'contact.form.headNote': 'všechna tři pole, prosím',
  'contact.form.send': 'Odeslat',
  'status.incomplete': 'Vyplň prosím pole výše.',
  'status.mailto': 'Otevírám tvůj e-mailový klient s připravenou zprávou…',
  'status.sending': 'Odesílám…',
  'status.sent': 'Díky — zpráva je na cestě.',
  'status.errGeneric': 'Něco se pokazilo. Zkus to prosím znovu, nebo mi napiš přes LinkedIn.',
  'status.errNetwork': 'Nepodařilo se spojit se serverem. Zkus to prosím za chvíli.',
  'contact.mailto.subject': 'chudinov.info — zpráva od ',

  // ---- footers ----
  'footer.site': 'chudinov.info',
  'footer.builder': 'soul.01 — IT',
  'footer.music': 'soul.02 — hudba',

  // ---- music · header / intro ----
  'music.title.main': 'Hudebník',
  'music.menuHint': '// drnkni do struny',
  'music.instr.aria':
    'Stylizovaný detail pětistrunného banja: ocelové struny vedou přes dřevěnou kobylku dolů k plochému šedému strunníku na krémové bláně. Drnkni do struny a vyvoláš fakt.',
  'music.intro':
    'Vedle kódu tu vždycky byla hudba — velká část mého života, co si pamatuju. Bluegrass a <span class="mf-hl">pětistrunné banjo</span>.',
  'music.intro.hint': 'drnkni do struny a vyvoláš fakt →',
  'music.intro.caption': 'na pódiu — pětistrunka, vepředu',
  'music.intro.artist': 'Alexey Chudinov',
  'music.intro.sub': 'pětistrunné banjo · bluegrass',
  'music.intro.cat': 'soul.02 · strana B',
  'music.intro.play': 'klikni a přehraj',
  'music.intro.playing': 'hraje…',

  // ---- music · facts ----
  'music.fact0.h': 'historie',
  'music.hist.w0': 'začátek',
  'music.hist.t0': 'Narodil jsem se do hudební rodiny — máma na houslích, táta na flamenco kytaře.',
  'music.hist.w1': 'v 6 letech',
  'music.hist.t1': 'Klasický klavír — osm let u kláves.',
  'music.hist.w2': 'pak',
  'music.hist.t2': 'Pauza od hudby přes teenagerská léta.',
  'music.hist.w3': 'v 18 letech',
  'music.hist.t3': 'Vzal jsem do ruky pětistrunné banjo — a už nepustil.',
  'music.hist.w4': '2016',
  'music.hist.t4': 'Přestěhoval jsem se do Česka kvůli bluegrassové scéně — česká kapela, opravdová komunita, pódium.',
  'music.hist.w5': '2024',
  'music.hist.t5': 'Fokální dystonie ze mě udělala leváka. Nová ruka, stejné melodie.',
  'music.hist.hint': 'drnkni do 5. struny a dozvíš se víc →',
  'music.fact1.h': 'scéna',
  'music.family.body': 'Ještě před banjem a kódem — dům plný hudby.',
  'music.family.v1': 'já · u klavíru',
  'music.family.v2': 'můj otec · flamenco kytara',
  'music.family.soon': 'video brzy',
  'music.fact2.h': 'výbava',
  'music.gear.body': 'Na co hraju a čím — moje sestava, jak teď vypadá, a pořád roste.',
  'music.gear.instruments': 'nástroje',
  'music.gear.setup': 'sestava',
  'music.gear.soon': 'foto brzy',
  'music.scene.body': 'Roky v bluegrassové komunitě — jako krabice vzpomínek: kapely, pódia, campy.',
  'music.scene.c1t': 'kapely',
  'music.scene.c1b': 'sestavy, se kterými jsem sdílel pódium',
  'music.scene.c2t': 'festivaly',
  'music.scene.c2b': 'pódia a publikum, léto za létem',
  'music.scene.c3t': 'campy',
  'music.scene.c3b': 'jam campy a workshopy',
  'music.scene.c4t': 'spolupráce',
  'music.scene.c4b': 'nahrávání, hostování a vedlejší projekty',
  'music.scene.soon': 'podrobnosti brzy',
  'music.scene.back': 'zpět na scénu',
  'music.scene.f.all': 'vše',
  'music.scene.sample': 'ukázka — skutečné záznamy teprve přijdou',
  'music.scene.visit': 'web',
  'music.lh.intro': 'Otočil jsem banjo a začal znovu — brnkám levou, hmatám pravou. Pomaleji, opravdověji, a pořád je to hudba.',
  'music.lh.chord': 'F dur',
  'music.lh.text2': 'Od prvního dne, kdy jsem vzal banjo obráceně, jsem svůj pokrok natáčel. Tohle je první rok — na začátku neohrabaný a pomalu se zase měnící v hudbu.',
  'music.lh.video.cap': 'první rok — od úplně prvního dne levou rukou',
  'music.lh.video.play': 'Přehrát: můj první rok pokroku, od prvního dne hraní levou rukou (otevře přehrávač YouTube)',
  'music.fact2.fb.label': 'hmatník',
  'music.fact2.fb.hand.aria': 'Hrající ruka',
  'music.fact2.fb.right': 'Pravá',
  'music.fact2.fb.left': 'Levá',
  'music.fact2.fb.aria':
    'Schéma krku pětistrunného banja s akordem F dur: první struna třetí pražec, druhá první, třetí druhý, čtvrtá třetí; krátká pátá struna začíná na pátém pražci a zní naprázdno. Schéma se zrcadlí mezi pravou a levou rukou.',
  'music.fact2.caption.left':
    '<b>Levou rukou</b> — jak hraju teď. Přepni a uvidíš, kde jsem začínal.',
  'music.fact2.caption.right':
    '<b>Pravou rukou</b> — kde jsem začínal, před fokální dystonií. Přepni zpátky do teď.',
  'music.fact3.h': 'dystonie',
  'music.dystonia.body': 'V roce 2024 se fokální dystonie dostala do mé hrající ruky — prostředníček se mi při hře začal stáčet do dlaně, a žádné množství cvičení to nespraví.',
  'music.dystonia.fact': 'Není to sval, je to „mapa“: mozková motorická předloha ruky se rozostří — a jen pro tenhle jeden úkol. Ruka všechno ostatní zvládá, ale jakmile začnu brnkat, prst se složí. Potká to zhruba 1 ze 100 profesionálních hudebníků a pro mnohé to znamená konec nástroje.',
  'music.dystonia.caption': 'pravá ruka · prostředníček · mimovolní flexe',
  'music.dystonia.anno': 'mimovolně',
  'music.dystonia.art.aria': 'Schéma pravé hrající ruky nad strunami banja; prostředníček se stáčí do dlaně, čárkovaná linie ukazuje, kam má dosáhnout.',
  'music.dys.brain': 'motorická mapa',
  'music.dys.finger': 'prst',
  'music.dys.idle': '// pošli příkaz — vyber jeden',
  'music.dys.t.type': 'psát',
  'music.dys.t.nopicks': 'hrát · bez prstýnků',
  'music.dys.t.picks': 'hrát · s prstýnky',
  'music.dys.t.imagine': 'představit si hru s prstýnky',
  'music.dys.t.fret': 'zahmatat akord',
  'music.dys.m.type': 'běžné úkony? bez chyby — hardware je v pořádku',
  'music.dys.m.nopicks': 'holými prsty — signál projde, hraje to',
  'music.dys.m.picks': 's prstýnky se to zamotá — prostředníček se stočí do dlaně',
  'music.dys.m.imagine': 'ani se nemusím pohnout — stačí si představit, jak hraju s prstýnky, a prst se stočí. je to software',
  'music.dys.m.fret': 'a jako hmatající ruka? dokonalá — tak jsem banjo otočil a naučil se hrát znovu levou →',
  'music.dystonia.link': 'jak jsem hrál dál → 5. struna',
  'music.fact4.h': 'levou rukou',

  // ---- music · da capo + string menu ----
  'music.dacapo.main': 'da capo',
  'music.dacapo.sub': 'D.C. — nahoru',
  'music.dacapo.aria': 'Da capo — posunout nahoru',
  'music.string.aria': 'Drnkni do struny {n} — {title}',
} satisfies Record<TranslationKey, string>;
