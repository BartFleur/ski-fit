import {
  PERSONEN, START, STANDAARD_VERTREK, OEFENINGEN, TRAININGEN, FASES, BELONINGEN,
  iso, datum, plus, verschil, maandag, faseVan, trainingVan, trainingsdagen
} from './data.js';
import './figuur.js';
import { Timer, geluid, maakBlokken, minuten } from './timer.js';
import * as sync from './sync.js';

const scherm = document.getElementById('app');
const vandaag = () => iso(new Date());

// ---------- opslag ----------
const lees = (k, anders) => { try { const v = localStorage.getItem('ski-' + k); return v === null ? anders : JSON.parse(v); } catch { return anders; } };
const schrijf = (k, v) => { try { localStorage.setItem('ski-' + k, JSON.stringify(v)); } catch { /* opslag vol of uit */ } };

const S = {
  dagen: lees('dagen', {}),         // { '2026-12-22': { Bart: { 0: true } } }
  gedeeld: lees('gedeeld', {}),     // { vertrek, niveau: { Bart: { squat: 2 } } }
  ik: lees('ik', null),
  modus: lees('modus', 'Samen'),
  later: lees('later', false),      // inloggen overgeslagen
  open: lees('open', { dagen: false, gedeeld: false }), // lokaal gewijzigd zonder account
  user: undefined, syncfout: '', dag: null, kijk: null, loginfout: '', bezig: false, stoppen: false
};
geluid.piep = lees('piep', true);
geluid.stem = lees('stem', true);

const vertrek = () => (/^\d{4}-\d\d-\d\d$/.test(S.gedeeld.vertrek || '') && S.gedeeld.vertrek > START ? S.gedeeld.vertrek : STANDAARD_VERTREK);
const doen = () => (S.modus === 'Samen' ? PERSONEN : [S.modus]);
const vink = (dag, p, i) => !!(S.dagen[dag] && S.dagen[dag][p] && S.dagen[dag][p][i]);
const dagKlaar = (dag, p) => { const t = TRAININGEN[trainingVan(dag, vertrek())]; return !!t && t.oef.every((_, i) => vink(dag, p, i)); };
const aantal = (p) => trainingsdagen(vertrek()).filter((d) => dagKlaar(d, p)).length;
const niveau = (p, id) => { const n = S.gedeeld.niveau && S.gedeeld.niveau[p] && S.gedeeld.niveau[p][id]; return n === 0 || n === 2 ? n : 1; };

function voegSamen(doel, bron) {
  const uit = { ...doel };
  for (const k in bron) uit[k] = bron[k] && typeof bron[k] === 'object' ? voegSamen(uit[k] && typeof uit[k] === 'object' ? uit[k] : {}, bron[k]) : bron[k];
  return uit;
}

function zetVinkjes(dag, personen, nummers, aan) {
  const voor = Object.fromEntries(personen.map((p) => [p, aantal(p)]));
  const deel = Object.fromEntries(personen.map((p) => [p, Object.fromEntries(nummers.map((i) => [i, aan]))]));
  S.dagen = voegSamen(S.dagen, { [dag]: deel });
  schrijf('dagen', S.dagen);
  if (S.user) sync.bewaarDag(dag, deel).catch(syncFout);
  else { S.open.dagen = true; schrijf('open', S.open); }
  const nieuw = [];
  for (const p of personen) for (const b of BELONINGEN) if (voor[p] < b.bij && aantal(p) >= b.bij) nieuw.push({ p, b });
  return nieuw;
}
function zetGedeeld(deel) {
  S.gedeeld = voegSamen(S.gedeeld, deel);
  schrijf('gedeeld', S.gedeeld);
  if (S.user) sync.bewaarGedeeld(deel).catch(syncFout);
  else { S.open.gedeeld = true; schrijf('open', S.open); }
}
const syncFout = (e) => { S.syncfout = e.code || 'onbekend'; teken(); };

// ---------- synchronisatie ----------
// Wat zonder account is afgevinkt, gaat bij het inloggen mee. Staat er online al iets, dan wint dat.
function uitCloud(soort, cloud, vanServer, bewaar) {
  // Lege kopie zonder internet: gegevens op deze telefoon laten staan
  if (!vanServer && !Object.keys(cloud).length) return;
  if (S.open[soort]) {
    S[soort] = voegSamen(S[soort], cloud);
    if (vanServer) { S.open[soort] = false; schrijf('open', S.open); bewaar(S[soort]); }
  } else S[soort] = cloud;
  if (vanServer) S.syncfout = '';
  schrijf(soort, S[soort]);
  teken();
}
sync.start({
  gebruiker(u) { S.user = u; S.syncfout = ''; if (route()[0] !== 'timer') teken(); },
  dagen: (d, server) => uitCloud('dagen', d, server, (alles) => { for (const dag in alles) sync.bewaarDag(dag, alles[dag]).catch(syncFout); }),
  gedeeld: (g, server) => uitCloud('gedeeld', g, server, (alles) => sync.bewaarGedeeld(alles).catch(syncFout)),
  fout(code) { S.syncfout = code; teken(); }
});

// ---------- hulpjes voor de schermen ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (d, o) => datum(d).toLocaleDateString('nl-NL', o);
const hoofdletter = (s) => s[0].toUpperCase() + s.slice(1);
const ic = (d, maat = 24, dikte = 2) => `<svg aria-hidden="true" width="${maat}" height="${maat}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${dikte}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const PIJL_L = 'M15 5l-7 7 7 7', PIJL_R = 'M9 5l7 7-7 7', KRUIS = 'M5 5l14 14 M19 5L5 19', VINK = 'M4 12.5l5.5 5.5L20 6';
const TANDWIEL = 'M4 7h9 M17 7h3 M15 5v4 M4 17h3 M11 17h9 M9 15v4';
const SPEAKER = 'M4 9h4l5-4v14l-5-4H4z M16.5 9a4 4 0 0 1 0 6 M19 6.5a8 8 0 0 1 0 11';
const STIL = 'M4 9h4l5-4v14l-5-4H4z M17 9.5l5 5 M22 9.5l-5 5';
const geluidknop = (actie, naam, aan) => `<button type="button" data-a="${actie}" aria-pressed="${aan}" style="display:flex;align-items:center;justify-content:center;gap:8px;${aan ? '' : 'text-decoration:line-through'}">${ic(aan ? SPEAKER : STIL, 22)}${naam} ${aan ? 'aan' : 'uit'}</button>`;
const knoppen = (label, lijst, gekozen, actie) => `<div class="keuze" role="group" aria-label="${label}">${lijst.map((n) => `<button type="button" data-a="${actie}" data-w="${n}" aria-pressed="${n === gekozen}">${n}</button>`).join('')}</div>`;
const nav = (hier) => `<nav aria-label="Hoofdmenu">${[['vandaag', 'Vandaag'], ['oefeningen', 'Oefeningen'], ['voortgang', 'Voortgang']].map(([r, n]) => `<a href="#${r}"${r === hier ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
const route = () => (location.hash.slice(1) || 'vandaag').split('/');

function meld(nieuw) {
  if (!nieuw.length) return;
  const m = document.getElementById('melding');
  m.innerHTML = nieuw.map(({ p, b }) => `<div>${ic(b.d, 30, 1.8)}<span>${p} heeft <strong>${b.naam}</strong> verdiend</span></div>`).join('');
  m.classList.add('zicht');
  clearTimeout(meld.t);
  meld.t = setTimeout(() => m.classList.remove('zicht'), 4000);
}

// ---------- schermen ----------
function welkom() {
  return `<main class="vol"><div class="berg">${ic(BELONINGEN[4].d, 96, 1.4)}</div>
    <h1 class="groot">Ski-fit</h1><p class="intro">Wie gebruikt deze telefoon?</p>
    <div class="stapel">${PERSONEN.map((p) => `<button type="button" class="hoofd" data-a="ik" data-w="${p}">${p}</button>`).join('')}</div></main>`;
}

function loginformulier() {
  return `<form id="login" class="stapel">
    <label>E-mailadres<input name="email" type="email" autocomplete="username" required></label>
    <label>Wachtwoord<input name="wachtwoord" type="password" autocomplete="current-password" required></label>
    <p class="fout" role="alert">${esc(S.loginfout)}</p>
    <button type="submit" class="hoofd"${S.bezig ? ' disabled' : ''}>${S.bezig ? 'Bezig met inloggen' : 'Log in'}</button></form>`;
}
function inloggen() {
  return `<main class="vol"><h1 class="groot">Hoi ${S.ik}</h1>
    <p class="intro">Log in met jullie gedeelde account. Dan zien jullie elkaars vinkjes.</p>
    ${loginformulier()}<button type="button" class="tekstknop" data-a="later">Later inloggen</button></main>`;
}

function vandaagScherm() {
  const nu = vandaag(), v = vertrek(), nog = verschil(nu, v);
  const eind = plus(v, -1);
  if (!S.dag) S.dag = nu < START ? START : nu > eind ? eind : nu;
  const dag = S.dag, soort = trainingVan(dag, v), t = TRAININGEN[soort], fase = FASES[faseVan(dag, v)], ma = maandag(dag);
  const titel = nog > 1 ? `Nog ${nog} dagen` : nog === 1 ? 'Morgen skiën' : nog === 0 ? 'Vandaag skiën' : 'Veel plezier';
  const week = Math.floor(verschil(maandag(START), dag) / 7) + 1;

  const dagen = Array.from({ length: 7 }, (_, i) => plus(ma, i)).map((d) => {
    const s = trainingVan(d, v), tr = TRAININGEN[s];
    const af = PERSONEN.filter((p) => dagKlaar(d, p));
    if (d < START) return '<span></span>';
    if (s === null) return `<span class="dag leeg"><span>${fmt(d, { weekday: 'short' })}</span><b>${d === v ? 'Ski' : ''}</b></span>`;
    return `<button type="button" class="dag${tr ? '' : ' rust'}${d === nu ? ' nu' : ''}" data-a="dag" data-w="${d}" aria-pressed="${d === dag}"
      aria-label="${fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })}, ${tr ? tr.naam : 'rust'}${af.length ? ', klaar: ' + af.join(' en ') : ''}">
      <span>${fmt(d, { weekday: 'short' })}</span><b>${tr ? tr.kort : 'Rust'}</b>
      <i>${tr ? PERSONEN.map((p) => `<u class="${dagKlaar(d, p) ? 'aan' : ''}"></u>`).join('') : ''}</i></button>`;
  }).join('');

  let kaart;
  if (t) {
    kaart = `<section class="kaart"><div class="kaartkop"><div><h2>${t.naam}</h2><p>${minuten(maakBlokken(soort, fase))} min, 2 rondes van ${fase.werk} sec</p></div>
      <div class="namen">${doen().map((p) => `<span>${p}</span>`).join('')}</div></div>
      ${t.oef.map((id, i) => `<div class="rij"><a href="#oefening/${id}/${soort}">${OEFENINGEN[id].naam}${ic(PIJL_R, 16, 2.5)}</a>
        ${doen().map((p) => { const aan = vink(dag, p, i); return `<button type="button" class="vink" data-a="vink" data-w="${p}" data-i="${i}" aria-pressed="${aan}" aria-label="${OEFENINGEN[id].naam} klaar, ${p}"><span>${aan ? ic(VINK, 20, 3.5) : ''}</span></button>`; }).join('')}</div>`).join('')}
      </section><p class="hint">${fase.tekst}</p>`;
  } else {
    kaart = `<section class="kaart rustdag">${ic(BELONINGEN[2].d, 72, 1.5)}<h2>Rustdag</h2><p>Je spieren herstellen vandaag. Een wandeling mag altijd. Training gemist? Kies hierboven een andere dag en haal hem in.</p></section>`;
  }

  const stand = doen().map((p) => ({ p, n: aantal(p), b: BELONINGEN.find((b) => b.bij > aantal(p)) }));
  const regel = stand.map(({ p, n, b }) => (b ? `${p}: nog ${b.bij - n} tot ${b.naam}` : `${p} is skiklaar`)).join('<br>');
  const min = Math.min(...stand.map((s) => s.n));
  return `<main><header><div><p>${hoofdletter(fmt(nu, { weekday: 'long', day: 'numeric', month: 'long' }))}</p><h1>${titel}</h1></div>
      <a class="icoon" href="#instellingen" aria-label="Instellingen">${ic(TANDWIEL, 26)}</a></header>
    ${knoppen('Wie traint er', ['Samen', ...PERSONEN], S.modus, 'modus')}
    <div class="weekkop"><button type="button" class="icoon" data-a="week" data-w="-7" aria-label="Vorige week"${ma <= START ? ' disabled' : ''}>${ic(PIJL_L)}</button>
      <span><i style="background:${fase.kleur}"></i>Week ${week}: ${fase.naam.toLowerCase()}</span>
      <button type="button" class="icoon" data-a="week" data-w="7" aria-label="Volgende week"${plus(ma, 7) > eind ? ' disabled' : ''}>${ic(PIJL_R)}</button></div>
    <div class="week">${dagen}</div>
    ${dag !== nu && t ? `<p class="andere">Training van ${fmt(dag, { weekday: 'long', day: 'numeric', month: 'long' })}</p>` : ''}
    ${kaart}
    <a class="kaart beloning" href="#voortgang"><span>${regel}</span><span class="iconen">${BELONINGEN.map((b) => `<em class="${min >= b.bij ? 'aan' : ''}">${ic(b.d, 32, 1.8)}</em>`).join('')}</span></a>
    ${S.user === null ? '<a class="nietin" href="#instellingen">Niet ingelogd. Vinkjes staan alleen op deze telefoon.</a>' : S.syncfout ? '<a class="nietin" href="#instellingen">Synchroniseren lukt niet. Bekijk waarom.</a>' : ''}
    ${t ? `<a class="hoofd start" href="#timer">Start ${S.modus === 'Samen' ? 'samen' : 'training'}</a>` : ''}
  </main>${nav('vandaag')}`;
}

function oefeningenScherm() {
  return `<main><header><h1>Oefeningen</h1></header>${Object.entries(TRAININGEN).map(([k, t]) => `<section class="kaart lijst"><h2>${t.naam}</h2>
    ${t.oef.map((id) => `<div class="rij"><a href="#oefening/${id}/${k}">${OEFENINGEN[id].naam}${ic(PIJL_R, 16, 2.5)}</a></div>`).join('')}</section>`).join('')}</main>${nav('oefeningen')}`;
}

function oefeningScherm(id, k) {
  const t = TRAININGEN[k] || Object.values(TRAININGEN).find((x) => x.oef.includes(id));
  if (!t || !t.oef.includes(id)) return oefeningenScherm();
  const sleutel = Object.keys(TRAININGEN).find((x) => TRAININGEN[x] === t);
  const o = OEFENINGEN[id], i = t.oef.indexOf(id), n = t.oef.length;
  return `<main class="uitleg"><div class="podium"><div class="balk"><button type="button" class="icoon" data-a="terug" aria-label="Terug">${ic(PIJL_L, 26, 2.5)}</button>
      <span>${t.naam}, ${i + 1} van ${n}</span><button type="button" class="icoon" data-a="lees" data-w="${id}" aria-label="Lees de uitleg voor">${ic(SPEAKER, 26)}</button></div>
      <ski-figuur oef="${o.figuur || id}"></ski-figuur></div>
    <div class="inhoud"><h1>${o.naam}</h1><ol>${o.stappen.map((s) => `<li>${s}</li>`).join('')}</ol>
      <p class="letop"><strong>Let op:</strong> ${o.letop}</p>
      <h2>Kies je variant</h2>
      ${PERSONEN.map((p) => `<fieldset><legend>${p}</legend>${['Lichter', 'Normaal', 'Zwaarder'].map((naam, x) => `<button type="button" data-a="niveau" data-w="${p}" data-i="${x}" data-id="${id}" aria-pressed="${niveau(p, id) === x}">${naam}</button>`).join('')}<p>${o.niveaus[niveau(p, id)]}</p></fieldset>`).join('')}
    </div></main>
    <div class="onder"><a class="stap" href="#oefening/${t.oef[(i + n - 1) % n]}/${sleutel}" data-vervang aria-label="Vorige oefening">${ic(PIJL_L, 24, 3)}</a>
      <a class="hoofd" href="#vandaag">Naar vandaag</a>
      <a class="stap" href="#oefening/${t.oef[(i + 1) % n]}/${sleutel}" data-vervang aria-label="Volgende oefening">${ic(PIJL_R, 24, 3)}</a></div>`;
}

let timer = null, verdiend = [], timerDag = null;
function maakTimer() {
  const v = vertrek(), soort = trainingVan(S.dag || '', v);
  if (!TRAININGEN[soort]) return false;
  timerDag = S.dag; verdiend = []; S.stoppen = false;
  timer = new Timer(maakBlokken(soort, FASES[faseVan(S.dag, v)]), {
    blok: teken,
    sec: () => { const e = document.getElementById('sec'); if (e) e.textContent = timer.sec; },
    gedaan: (i) => { verdiend.push(...zetVinkjes(timerDag, doen(), [i], true)); },
    einde: teken
  });
  timer.training = TRAININGEN[soort];
  return true;
}
function timerScherm() {
  if (!timer && !maakTimer()) { location.replace('#vandaag'); return ''; }
  if (timer.klaar) return klaarScherm();
  const b = timer.blok, o = OEFENINGEN[b.id];
  const kleur = b.soort === 'werk' ? 'werk' : b.soort === 'rust' ? 'rust' : 'licht';
  const boven = { klaar: 'Maak je klaar', warm: 'Warming-up', rust: 'Straks', werk: 'Werk', cool: 'Cooling-down' }[b.soort];
  const stand = b.ronde ? `Ronde ${b.ronde} van 2, oefening ${b.i + 1} van 5` : timer.training.naam;
  return `<main class="timer ${kleur}"><div class="balk"><button type="button" class="icoon" data-a="stopvraag" aria-label="Training stoppen">${ic(KRUIS, 26, 2.5)}</button><span>${stand}</span><span class="icoon"></span></div>
    <div class="tijd"><p>${boven}</p><div id="sec" role="timer">${timer.sec}</div><h1>${o.naam}</h1><p class="tip">${o.tip}</p></div>
    <ski-figuur oef="${o.figuur || b.id}"></ski-figuur>
    ${b.ronde ? `<div class="mensen" role="group" aria-label="Wie doet mee">${PERSONEN.map((p) => { const mee = doen().includes(p); return `<button type="button" data-a="mee" data-w="${p}" aria-pressed="${mee}"><strong>${p}</strong>${mee ? o.niveaus[niveau(p, b.id)] : 'Doet niet mee'}</button>`; }).join('')}</div>` : ''}
    <div class="geluid">${geluidknop('piep', 'Piepjes', geluid.piep)}${geluidknop('stem', 'Stem', geluid.stem)}</div>
    <div class="bediening"><button type="button" class="speel" data-a="speel">${timer.loopt ? 'Pauze' : timer.begonnen ? 'Ga verder' : 'Start'}</button><button type="button" class="over" data-a="over">Sla over</button></div>
    ${S.stoppen ? `<div class="vraag" role="dialog" aria-modal="true" aria-label="Training stoppen"><div><h2>Training stoppen?</h2><p>Oefeningen die al zijn afgevinkt, blijven staan.</p><button type="button" class="hoofd" data-a="doorgaan">Doorgaan</button><button type="button" class="tekstknop" data-a="stop">Stoppen</button></div></div>` : ''}</main>`;
}
function klaarScherm() {
  const open = timer.training.oef.map((_, i) => i).filter((i) => doen().some((p) => !vink(timerDag, p, i)));
  const wie = doen().join(' en ');
  const d = verdiend.length ? verdiend[verdiend.length - 1].b.d : BELONINGEN[4].d;
  return `<main class="timer rust klaar"><div class="midden">${ic(d, 140, 1.3)}<h1>Lekker gedaan!</h1>
      ${open.length ? `<p>${5 - open.length} van 5 oefeningen afgevinkt voor ${wie}.</p><button type="button" class="over" data-a="alles">Vink alles af</button>` : `<p>De training is afgevinkt voor ${wie}.</p>`}
      ${verdiend.map(({ p, b }) => `<p><strong>${p} heeft ${b.naam} verdiend</strong></p>`).join('')}</div>
    <div class="stapel"><a class="speel" href="#voortgang">Bekijk beloningen</a><a class="tekstknop" href="#vandaag">Naar vandaag</a></div></main>`;
}

function voortgangScherm() {
  const p = S.kijk || S.ik || PERSONEN[0], v = vertrek(), n = aantal(p), alle = trainingsdagen(v), tot = alle.length;
  const pt = Array.from({ length: 101 }, (_, i) => { const f = i / 100; return [10 + f * 296, 14 + f * 60 + Math.sin(f * Math.PI * 5) * 9 * (1 - f * 0.6)]; });
  const lijn = (a) => 'M' + a.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');
  const op = Math.round((n / tot) * 100), nu = vandaag();
  const groepen = [];
  for (let d = START; d < v; d = plus(d, 1)) { const f = faseVan(d, v); const l = groepen[groepen.length - 1]; if (l && l.f === f) l.tot = d; else groepen.push({ f, van: d, tot: d }); }
  const kort = (d) => fmt(d, { day: 'numeric', month: 'short' }).replace('.', '');
  return `<main><header><h1>Voortgang</h1>${knoppen('Kies persoon', PERSONEN, p, 'kijk')}</header>
    <section class="piste"><p><b>${n}</b> van ${tot} trainingen</p>
      <svg role="img" aria-label="${n} van ${tot} trainingen gedaan" viewBox="0 0 326 84" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${lijn(pt)}" stroke="#7FA3D8" stroke-width="5"/>${op ? `<path d="${lijn(pt.slice(0, op + 1))}" stroke="#fff" stroke-width="5"/>` : ''}
      <path d="M314 74V46 M314 47h-15l4 5-4 5h15" stroke="#fff" stroke-width="2.5"/><circle cx="${pt[op][0]}" cy="${pt[op][1]}" r="9" fill="#F47A2A" stroke="#fff" stroke-width="3"/></svg></section>
    <h2>Beloningen</h2><div class="prijzen">${BELONINGEN.map((b) => `<div class="${n >= b.bij ? 'aan' : ''}">${ic(b.d, 44, 1.7)}<strong>${b.naam}</strong><span>${n >= b.bij ? 'Verdiend' : `Na ${b.bij} keer`}</span></div>`).join('')}</div>
    <h2>Opbouw</h2><div class="opbouw">${groepen.map((g) => { const f = FASES[g.f]; return `<div${nu >= g.van && nu <= g.tot ? ' class="nu"' : ''}><i style="background:${f.kleur}"></i><span>${kort(g.van)} - ${kort(g.tot)}</span><span>${f.naam}</span><span>${f.werk}/${f.rust}</span></div>`; }).join('')}</div>
  </main>${nav('voortgang')}`;
}

const FOUTEN = {
  'auth/invalid-credential': 'E-mailadres of wachtwoord klopt niet.', 'auth/wrong-password': 'E-mailadres of wachtwoord klopt niet.', 'auth/user-not-found': 'E-mailadres of wachtwoord klopt niet.',
  'auth/invalid-email': 'Dit is geen geldig e-mailadres.', 'auth/too-many-requests': 'Te vaak geprobeerd. Wacht een paar minuten.',
  'auth/network-request-failed': 'Geen verbinding. Controleer je internet.', 'auth/operation-not-allowed': 'Zet in Firebase bij Authentication Email/Password aan.',
  'permission-denied': 'Geen toegang tot de database. Controleer in Firebase of de regels zijn gepubliceerd.'
};
const fouttekst = (c) => FOUTEN[c] || `Er ging iets mis (${c}).`;

function instellingenScherm() {
  return `<main><header><h1>Instellingen</h1><a class="icoon" href="#vandaag" aria-label="Sluiten">${ic(KRUIS, 26, 2.5)}</a></header>
    <section class="kaart blok"><h2>Account</h2>${S.user ? `<p>Ingelogd als ${esc(S.user.email)}. ${S.syncfout ? '' : 'Jullie vinkjes worden gedeeld.'}</p>${S.syncfout ? `<p class="fout">${esc(fouttekst(S.syncfout))}</p>` : ''}<button type="button" class="rand" data-a="loguit">Log uit</button>` : `<p>Log in om elkaars vinkjes te zien.</p>${loginformulier()}`}</section>
    <section class="kaart blok"><h2>Vertrek</h2><label>Eerste skidag<input id="vertrek" type="date" min="2027-01-08" max="2027-04-30" value="${vertrek()}"></label><p>Het schema past zich aan. De laatste dagen blijven licht.</p></section>
    <section class="kaart blok"><h2>Deze telefoon is van</h2>${knoppen('Deze telefoon is van', PERSONEN, S.ik, 'ik')}</section>
    <section class="kaart blok"><h2>Geluid</h2><p>Hoor je niets? Zet je volume hoger en de stille modus uit.</p><button type="button" class="rand" data-a="test">Test het geluid</button></section></main>${nav('')}`;
}

function teken() {
  const [r, a, b] = route();
  if (r !== 'timer' && timer) { timer.stop(); timer = null; }
  const actief = document.activeElement, sleutel = actief && scherm.contains(actief) && actief.dataset.a ? `[data-a="${actief.dataset.a}"][data-w="${actief.dataset.w || ''}"][data-i="${actief.dataset.i || ''}"]` : null;
  // Tijdens het typen niet verversen
  if (actief && actief.matches && actief.matches('input') && scherm.contains(actief) && !teken.moet) return;
  teken.moet = false;
  const html = !S.ik ? welkom()
    : r === 'timer' ? timerScherm()
    : S.user === null && !S.later ? inloggen()
    : r === 'oefeningen' ? oefeningenScherm()
    : r === 'oefening' ? oefeningScherm(a, b)
    : r === 'voortgang' ? voortgangScherm()
    : r === 'instellingen' ? instellingenScherm() : vandaagScherm();
  scherm.innerHTML = html;
  if (sleutel) {
    const terug = [...scherm.querySelectorAll(`[data-a="${actief.dataset.a}"]`)].find((e) => e.dataset.w === actief.dataset.w && e.dataset.i === actief.dataset.i);
    if (terug) terug.focus({ preventScroll: true });
  }
}
const forceer = () => { teken.moet = true; teken(); };

// ---------- bediening ----------
const acties = {
  ik(w) { S.ik = w; S.kijk = null; schrijf('ik', w); },
  later() { S.later = true; schrijf('later', true); },
  modus(w) { S.modus = w; schrijf('modus', w); },
  dag(w) { S.dag = w; },
  week(w) { const eind = plus(vertrek(), -1), d = plus(S.dag, Number(w)); S.dag = d < START ? START : d > eind ? eind : d; },
  vink(p, k) { const i = Number(k.dataset.i); meld(zetVinkjes(S.dag, [p], [i], !vink(S.dag, p, i))); },
  kijk(w) { S.kijk = w; },
  niveau(p, k) { zetGedeeld({ niveau: { [p]: { [k.dataset.id]: Number(k.dataset.i) } } }); },
  lees(id) { const o = OEFENINGEN[id]; geluid.zeg(`${o.naam}. ${o.stappen.join(' ')} Let op: ${o.letop}`, true); return false; },
  terug() { if (history.length > 1) history.back(); else location.hash = '#oefeningen'; return false; },
  speel() { if (timer.loopt) timer.pauze(); else timer.start(); return false; },
  over() { geluid.ontgrendel(); timer.volgende(); return false; },
  mee(p) {
    const nu = doen(), dan = nu.includes(p) ? nu.filter((x) => x !== p) : PERSONEN;
    if (dan.length) { S.modus = dan.length === PERSONEN.length ? 'Samen' : dan[0]; schrijf('modus', S.modus); }
  },
  piep() { geluid.piep = !geluid.piep; schrijf('piep', geluid.piep); geluid.ontgrendel(); geluid.toon(1050, 0.3); },
  stem() { geluid.stem = !geluid.stem; schrijf('stem', geluid.stem); if (geluid.stem) geluid.zeg('Stem aan'); else geluid.stil(); },
  stopvraag() { if (!timer.begonnen) { location.hash = '#vandaag'; return false; } timer.pauze(); S.stoppen = true; },
  doorgaan() { S.stoppen = false; timer.start(); return false; },
  stop() { S.stoppen = false; location.hash = '#vandaag'; return false; },
  alles() { verdiend.push(...zetVinkjes(timerDag, doen(), [0, 1, 2, 3, 4], true)); },
  loguit() { S.later = true; schrijf('later', true); sync.loguit(); return false; },
  test() { geluid.ontgrendel(); const p = geluid.piep; geluid.piep = true; geluid.toon(1050, 0.5); geluid.piep = p; geluid.zeg('Het geluid werkt. Tot zo op de piste!', true); return false; }
};
scherm.addEventListener('click', (e) => {
  const vervang = e.target.closest('[data-vervang]');
  if (vervang) { e.preventDefault(); geluid.stil(); location.replace(vervang.getAttribute('href')); return; }
  const k = e.target.closest('[data-a]');
  if (k && acties[k.dataset.a](k.dataset.w, k) !== false) forceer();
});
scherm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (S.bezig) return;
  const f = e.target, knop = f.querySelector('[type=submit]'), fout = f.querySelector('.fout');
  S.bezig = true; S.loginfout = ''; fout.textContent = ''; knop.disabled = true; knop.textContent = 'Bezig met inloggen';
  try {
    await sync.login(f.email.value.trim(), f.wachtwoord.value);
    S.bezig = false;
    forceer();
  } catch (err) {
    S.bezig = false;
    // Ingevulde gegevens laten staan, zodat je alleen de fout hoeft te verbeteren
    fout.textContent = fouttekst(err.code || 'onbekend'); knop.disabled = false; knop.textContent = 'Log in';
  }
});
scherm.addEventListener('change', (e) => {
  if (e.target.id === 'vertrek' && e.target.value && e.target.validity.valid) { S.dag = null; zetGedeeld({ vertrek: e.target.value }); }
});
addEventListener('hashchange', () => { geluid.stil(); forceer(); if (route()[0] !== 'timer') scrollTo(0, 0); });
// Volgende dag geopend? Spring naar de nieuwe datum.
let laatste = vandaag();
document.addEventListener('visibilitychange', () => { if (!document.hidden && laatste !== vandaag()) { laatste = vandaag(); if (!timer) S.dag = null; teken(); } });

teken();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
