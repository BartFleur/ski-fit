// Alle oefeningen, trainingen en het schema. Teksten aanpassen kan hier.

export const PERSONEN = ['Bart', 'Fleur'];
export const START = '2026-12-22';
export const STANDAARD_VERTREK = '2027-01-22';

// niveaus: [lichter, normaal, zwaarder]
export const OEFENINGEN = {
  squat: {
    naam: 'Squat', tip: 'Zak alsof je op een stoel gaat zitten.',
    stappen: ['Voeten op schouderbreedte.', 'Zak alsof je op een stoel gaat zitten.', 'Duw via je hele voet weer omhoog.'],
    letop: 'Je knieën wijzen dezelfde kant op als je tenen.',
    niveaus: ['Tot een stoel', 'Zonder gewicht', 'Gewichtjes, vanaf 4 januari']
  },
  lunge: {
    naam: 'Reverse lunge', tip: 'Stap naar achteren en zak recht omlaag.', wissel: 'Wissel van been',
    stappen: ['Sta rechtop, voeten op heupbreedte.', 'Stap naar achteren en zak recht omlaag.', 'Duw via je voorste voet terug.'],
    letop: 'Halverwege hoor je een piep: wissel dan van been.',
    niveaus: ['Hand aan de muur', 'Zonder gewicht', 'Gewichtjes of Bulgarian squat, vanaf 4 januari']
  },
  bridge: {
    naam: 'Glute bridge', tip: 'Heupen omhoog, billen aanspannen.',
    stappen: ['Lig op je rug met gebogen knieën.', 'Duw je heupen omhoog en span je billen aan.', 'Houd even vast en zak rustig.'],
    letop: 'Maak je onderrug niet hol.',
    niveaus: ['Minder hoog', 'Twee benen', 'Op één been']
  },
  wallsit: {
    naam: 'Wall sit', tip: 'Rug tegen de muur en blijven ademen.',
    stappen: ['Zet je rug tegen de muur.', 'Zak tot je knieën ongeveer 90 graden zijn.', 'Houd vast en blijf ademen.'],
    letop: 'Pijn in je knie? Ga hoger zitten of stop.',
    niveaus: ['Hoger zitten', '90 graden', 'Gewicht op schoot, vanaf 4 januari']
  },
  plank: {
    naam: 'Plank', tip: 'Eén rechte lijn van hoofd tot hiel.',
    stappen: ['Steun op je onderarmen en tenen.', 'Maak één rechte lijn van hoofd tot hiel.', 'Span je buik aan en blijf ademen.'],
    letop: 'Zakt je onderrug door? Neem dan pauze.',
    niveaus: ['Op je knieën', 'Op je tenen', 'Om en om een been optillen']
  },
  deadbug: {
    naam: 'Dead bug', tip: 'Strek je arm en het andere been.',
    stappen: ['Lig op je rug, armen omhoog en knieën boven je heupen.', 'Strek één arm en het andere been.', 'Kom terug en wissel van kant.'],
    letop: 'Houd je onderrug tegen de grond.',
    niveaus: ['Alleen je benen', 'Arm en been', 'Extra langzaam']
  },
  birddog: {
    naam: 'Bird dog', tip: 'Strek je arm en het andere been.',
    stappen: ['Steun op je handen en knieën.', 'Strek één arm naar voren en het andere been naar achteren.', 'Houd even vast en wissel.'],
    letop: 'Houd je heupen recht en je rug stil.',
    niveaus: ['Alleen je been', 'Arm en been', 'Drie tellen vasthouden']
  },
  sideplank: {
    naam: 'Side plank', tip: 'Heupen hoog, lichaam recht.', wissel: 'Wissel van kant',
    stappen: ['Steun op één onderarm, elleboog onder je schouder.', 'Til je heupen op tot je lichaam recht is.', 'Wissel halverwege van kant.'],
    letop: 'Pijn in je schouder? Doe hem dan op je knieën of stop.',
    niveaus: ['Op je knieën', 'Op je voeten', 'Bovenste been optillen']
  },
  diepesquat: {
    naam: 'Diepe squat vasthouden', tip: 'Zak rustig zo diep als prettig is.',
    stappen: ['Zet je voeten iets breder dan je schouders.', 'Zak rustig zo diep als prettig is.', 'Blijf zitten en adem rustig door.'],
    letop: 'Laat je hielen op de grond.',
    niveaus: ['Houd een deurpost vast', 'Los', 'Duw je knieën zacht naar buiten']
  },
  heup: {
    naam: 'Heupmobiliteit', tip: 'Beweeg je heup rustig naar voren.', wissel: 'Wissel van been',
    stappen: ['Kniel met één voet voor je.', 'Beweeg je heup rustig naar voren en terug.', 'Wissel halverwege van been.'],
    letop: 'Je voelt rek voor in je heup, geen pijn.',
    niveaus: ['Kussen onder je knie', 'Rustig bewegen', 'Arm omhoog strekken']
  },
  zijlunge: {
    naam: 'Zijwaartse lunge', tip: 'Stap opzij en zak op dat been.', wissel: 'Wissel van been',
    stappen: ['Sta rechtop met je voeten bij elkaar.', 'Stap opzij en zak op dat been.', 'Duw jezelf terug naar het midden.'],
    letop: 'Je andere been blijft gestrekt.',
    niveaus: ['Minder diep', 'Zonder gewicht', 'Gewichtje voor je borst, vanaf 4 januari']
  },
  deadlift: {
    naam: 'Romanian deadlift', tip: 'Heupen naar achteren, rug recht.',
    stappen: ['Sta rechtop met je knieën licht gebogen.', 'Duw je heupen naar achteren en buig voorover.', 'Kom omhoog door je billen aan te spannen.'],
    letop: 'Houd je rug recht en je armen dicht bij je benen.',
    niveaus: ['Kleine beweging', 'Zonder gewicht', 'Gewichtjes, vanaf 4 januari']
  },
  slowsquat: {
    naam: 'Langzame squat', tip: 'Zak in drie tellen en kom rustig omhoog.',
    stappen: ['Voeten op schouderbreedte.', 'Zak in drie rustige tellen.', 'Kom in één tel omhoog.'],
    letop: 'Dit lijkt op remmen op de piste. Diepte is minder belangrijk dan controle.',
    niveaus: ['Tot een stoel', 'Zonder gewicht', 'Gewichtjes, vanaf 4 januari']
  },
  kuit: {
    naam: 'Kuitheffen', tip: 'Kom hoog op je tenen en zak rustig.',
    stappen: ['Sta rechtop, eventueel met een hand aan de muur.', 'Kom hoog op je tenen.', 'Zak langzaam terug.'],
    letop: 'Beweeg recht omhoog, niet naar voren.',
    niveaus: ['Hand aan de muur', 'Los', 'Op één been']
  },
  skater: {
    naam: 'Skater steps', tip: 'Stap van links naar rechts en zak licht.',
    stappen: ['Stap ver opzij en zak licht door je been.', 'Zet je andere voet schuin achter je.', 'Stap terug naar de andere kant.'],
    letop: 'Land zacht, met je knie boven je voet.',
    niveaus: ['Kleine stappen', 'Grote stappen', 'Klein sprongetje, vanaf 4 januari']
  },
  balans: {
    naam: 'Op één been staan', tip: 'Sta stil met je knie licht gebogen.', wissel: 'Wissel van been',
    stappen: ['Sta op één been met je knie licht gebogen.', 'Til je andere voet op.', 'Wissel halverwege van been.'],
    letop: 'Kijk naar een vast punt voor je.',
    niveaus: ['Vinger aan de muur', 'Los', 'Ogen dicht, naast een muur']
  },
  mars: {
    naam: 'Snel marcheren', tip: 'Knieën hoog en armen mee.',
    stappen: ['Sta rechtop.', 'Marcheer snel op de plek, knieën hoog.', 'Beweeg je armen mee.'],
    letop: 'Je moet nog korte zinnen kunnen praten.',
    niveaus: ['Rustig tempo', 'Stevig tempo', 'Zo snel als het netjes gaat']
  },
  climber: {
    naam: 'Mountain climbers', tip: 'Breng om en om je knie naar voren.',
    stappen: ['Steun op je handen met gestrekte armen.', 'Breng één knie naar je borst.', 'Wissel in een vast ritme van been.'],
    letop: 'Houd je heupen laag en je handen onder je schouders.',
    niveaus: ['Handen op de bank', 'Rustig wisselen', 'Sneller wisselen']
  },
  zijstap: {
    naam: 'Laag zijwaarts stappen', tip: 'Blijf laag en stap opzij.',
    stappen: ['Zak in een halve squat.', 'Stap twee keer opzij.', 'Stap twee keer terug en blijf laag.'],
    letop: 'Laat je knieën niet naar binnen vallen.',
    niveaus: ['Iets hoger', 'Halve squat', 'Zo laag als het netjes gaat']
  },
  // Warming-up en cooling-down
  w_mars: { naam: 'Rustig marcheren', tip: 'Marcheer op de plek en laat je armen meebewegen.', figuur: 'mars' },
  w_heup: { naam: 'Heupcirkels', tip: 'Maak rustige cirkels, halverwege de andere kant op.', wissel: 'Andere kant op', figuur: 'heupcirkel' },
  w_squat: { naam: 'Rustige squats', tip: 'Zak half en kom rustig omhoog.', figuur: 'squat' },
  c_been: { naam: 'Bovenbeen rekken', tip: 'Pak je voet vast. Een hand aan de muur mag.', wissel: 'Wissel van been', figuur: 'rekbeen' },
  c_kuit: { naam: 'Kuit rekken', tip: 'Duw tegen de muur, achterste hiel op de grond.', wissel: 'Wissel van been', figuur: 'rekkuit' },
  c_heup: { naam: 'Heup rekken', tip: 'Kniel en duw je heup rustig naar voren.', wissel: 'Wissel van been', figuur: 'heup' }
};

export const WARM = [['w_mars', 40], ['w_heup', 40], ['w_squat', 40]];
export const COOL = [['c_been', 20], ['c_kuit', 20], ['c_heup', 20]];

export const TRAININGEN = {
  A: { naam: 'Kracht A', kort: 'A', oef: ['squat', 'lunge', 'bridge', 'wallsit', 'plank'] },
  Core: { naam: 'Core en mobiliteit', kort: 'Core', oef: ['deadbug', 'birddog', 'sideplank', 'diepesquat', 'heup'] },
  B: { naam: 'Kracht B', kort: 'B', oef: ['zijlunge', 'deadlift', 'slowsquat', 'kuit', 'sideplank'] },
  Cond: { naam: 'Conditie en balans', kort: 'Cond', oef: ['skater', 'balans', 'mars', 'climber', 'zijstap'] }
};

// zondag = 0
const WEEK = ['Rust', 'A', 'Core', 'B', 'Rust', 'A', 'Cond'];

export const FASES = [
  { naam: 'Starten', werk: 30, rust: 30, kleur: '#2E7D4F', tekst: 'Rustig beginnen, zonder gewicht en zonder sprongen.' },
  { naam: 'Langer', werk: 40, rust: 20, kleur: '#1B4F9C', tekst: 'Zelfde oefeningen, iets langer.' },
  { naam: 'Gewichtjes', werk: 40, rust: 20, kleur: '#C62828', tekst: 'Vanaf nu mogen de gewichtjes erbij.' },
  { naam: 'Zwaarste week', werk: 45, rust: 15, kleur: '#13212E', tekst: 'De pittigste periode. Houd steeds 2 herhalingen over.' },
  { naam: 'Licht houden', werk: 30, rust: 30, kleur: '#2E7D4F', tekst: 'Fris aan de start staan is nu belangrijker dan trainen.' }
];

export const BELONINGEN = [
  { naam: 'Muts', bij: 1, d: 'M6 15v-2a6 6 0 0 1 12 0v2 M4 15h16v6H4z M8 15v6 M12 15v6 M16 15v6 M12 7a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400z' },
  { naam: 'Skibril', bij: 3, d: 'M3 8h18v7a2 2 0 0 1-2 2h-3.5l-2-2.5h-3L8.5 17H5a2 2 0 0 1-2-2z M1 10v4 M23 10v4' },
  { naam: 'Chocomel', bij: 5, d: 'M5 8h11v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z M16 10h2a2.5 2.5 0 0 1 0 5h-2 M8 2v3 M12 2v3' },
  { naam: 'Stoeltjeslift', bij: 10, d: 'M2 6L22 2 M12 4v8 M5 12h14v6H5z M8 18v3 M16 18v3' },
  { naam: 'Bergtop', bij: 15, d: 'M2 20L9 6l4 7 2-3 7 10z M6.5 11l2.5 2 2.2-2' },
  { naam: 'Skiklaar', bij: 20, d: 'M5 21L17 3 M19 21L7 3 M3 19l4 3 M21 19l-4 3' }
];

// ---- datums (altijd lokale datum als JJJJ-MM-DD) ----
export const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
export const datum = (s) => { const [j, m, d] = s.split('-').map(Number); return new Date(j, m - 1, d, 12); };
export const plus = (s, n) => { const d = datum(s); d.setDate(d.getDate() + n); return iso(d); };
export const verschil = (a, b) => Math.round((datum(b) - datum(a)) / 864e5);
export const maandag = (s) => plus(s, -((datum(s).getDay() + 6) % 7));

export function faseVan(dag, vertrek) {
  if (verschil(dag, vertrek) <= 4) return 4;
  return Math.max(0, Math.min(3, Math.floor(verschil(maandag(START), dag) / 7)));
}

// Welke training hoort bij een dag? null = buiten het schema
export function trainingVan(dag, vertrek) {
  if (dag < START || dag >= vertrek) return null;
  const soort = WEEK[datum(dag).getDay()];
  // De laatste 2 dagen voor vertrek alleen nog mobiliteit of rust
  return soort !== 'Rust' && verschil(dag, vertrek) <= 2 ? 'Core' : soort;
}

export function trainingsdagen(vertrek) {
  const uit = [];
  for (let d = START; d < vertrek; d = plus(d, 1)) if (trainingVan(d, vertrek) !== 'Rust') uit.push(d);
  return uit;
}
