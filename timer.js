// Timer met piepjes en stem. Rekent met de klok, zodat hij niet achterloopt.
import { OEFENINGEN, TRAININGEN, WARM, COOL } from './data.js';

let audio = null;
export const geluid = {
  piep: true, stem: true,
  ontgrendel() {
    // iPhone: speel ook af als de stille modus aan staat (nieuwere iOS-versies)
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* niet ondersteund */ }
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch { /* geen geluid */ }
  },
  toon(hz, duur) {
    if (!this.piep || !audio) return;
    // Sommige telefoons zetten het geluid stil nadat de stem heeft gesproken: eerst weer aanzetten
    if (audio.state !== 'running') { audio.resume().then(() => this.speel(hz, duur)).catch(() => {}); return; }
    this.speel(hz, duur);
  },
  speel(hz, duur) {
    try {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.frequency.value = hz;
      g.gain.setValueAtTime(0.35, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + duur);
      o.connect(g); g.connect(audio.destination);
      o.start(t); o.stop(t + duur);
    } catch { /* geen geluid */ }
  },
  zeg(tekst, altijd) {
    if (!this.stem && !altijd) return;
    try {
      const u = new SpeechSynthesisUtterance(tekst);
      u.lang = 'nl-NL';
      const v = speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith('nl'));
      if (v) u.voice = v;
      this.zin = u; // vasthouden, anders breken sommige browsers de zin af
      clearTimeout(this.wacht);
      if (speechSynthesis.speaking || speechSynthesis.pending) {
        // Direct na afbreken slikken sommige browsers de nieuwe zin in
        speechSynthesis.cancel();
        this.wacht = setTimeout(() => speechSynthesis.speak(u), 80);
      } else speechSynthesis.speak(u);
    } catch { /* geen stem */ }
  },
  stil() { clearTimeout(this.wacht); try { speechSynthesis.cancel(); } catch { /* geen stem */ } }
};

export function maakBlokken(training, fase) {
  const oef = TRAININGEN[training].oef, uit = [{ soort: 'klaar', id: WARM[0][0], sec: 10 }];
  WARM.forEach(([id, sec]) => uit.push({ soort: 'warm', id, sec }));
  for (let ronde = 1; ronde <= 2; ronde++) {
    oef.forEach((id, i) => {
      uit.push({ soort: 'rust', id, i, ronde, sec: ronde === 1 && i === 0 ? 10 : fase.rust });
      uit.push({ soort: 'werk', id, i, ronde, sec: fase.werk });
    });
  }
  COOL.forEach(([id, sec]) => uit.push({ soort: 'cool', id, sec }));
  return uit;
}
export const minuten = (blokken) => Math.round(blokken.reduce((a, b) => a + b.sec, 0) / 60);

export class Timer {
  // bij: { blok(), sec(), gedaan(i), einde() }
  constructor(blokken, bij) {
    this.blokken = blokken; this.bij = bij; this.nr = 0; this.rest = blokken[0].sec * 1000;
    this.loopt = false; this.begonnen = false; this.klaar = false;
    this.zichtbaar = () => { if (!document.hidden && this.loopt) this.houWakker(); };
    document.addEventListener('visibilitychange', this.zichtbaar);
  }
  get blok() { return this.blokken[this.nr]; }
  get sec() { return Math.max(0, Math.ceil(this.rest / 1000)); }
  async houWakker() { try { this.slot = await navigator.wakeLock.request('screen'); } catch { /* niet ondersteund */ } }
  laatLos() { try { this.slot && this.slot.release(); } catch { /* al los */ } this.slot = null; }

  start() {
    if (this.klaar || this.loopt) return;
    geluid.ontgrendel();
    this.loopt = true;
    this.einde = Date.now() + this.rest;
    this.houWakker();
    if (!this.begonnen) { this.begonnen = true; this.kondigAan(); }
    this.klok = setInterval(() => this.tik(), 100);
    this.bij.blok();
  }
  pauze() {
    if (!this.loopt) return;
    this.loopt = false;
    clearInterval(this.klok);
    this.rest = Math.max(1, this.einde - Date.now());
    geluid.stil(); this.laatLos();
    this.bij.blok();
  }
  stop() {
    clearInterval(this.klok);
    this.loopt = false;
    geluid.stil(); this.laatLos();
    document.removeEventListener('visibilitychange', this.zichtbaar);
  }
  kondigAan() {
    const b = this.blok, o = OEFENINGEN[b.id];
    if (b.soort === 'klaar') { geluid.toon(1050, 0.3); geluid.zeg('Maak je klaar voor de warming-up.'); }
    else if (b.soort === 'werk') { geluid.toon(1050, 0.6); geluid.zeg('Start. ' + o.naam); }
    else if (b.soort === 'rust') { geluid.toon(520, 0.6); geluid.zeg('Straks: ' + o.naam + '. ' + o.tip); }
    else { geluid.toon(700, 0.4); geluid.zeg(o.naam + '. ' + o.tip); }
  }
  tik() {
    const eerst = this.sec;
    this.rest = this.einde - Date.now();
    if (this.rest <= 0) {
      if (this.blok.soort === 'werk' && this.blok.ronde === 2) this.bij.gedaan(this.blok.i);
      return this.volgende();
    }
    const nu = this.sec;
    if (nu === eerst) return;
    // Aftellen: seintje bij 10 seconden, daarna elke seconde vanaf 5
    if (nu === 10 && (this.blok.soort === 'werk' || this.blok.soort === 'warm')) {
      geluid.toon(620, 0.12); setTimeout(() => geluid.toon(620, 0.12), 180);
      geluid.zeg('Nog 10 seconden');
    }
    if (nu <= 5) {
      geluid.toon(nu <= 3 ? 880 : 760, 0.18);
      if (!geluid.piep) geluid.zeg(String(nu)); // piepjes uit: dan telt de stem af
    }
    const helft = Math.round(this.blok.sec / 2), o = OEFENINGEN[this.blok.id];
    if (eerst > helft && nu <= helft && nu > 10 - (this.blok.soort === 'cool') && this.blok.soort !== 'rust' && this.blok.soort !== 'klaar') {
      if (o.wissel) { geluid.toon(900, 0.35); geluid.zeg(o.wissel); }
      else if (this.blok.soort === 'werk') geluid.zeg('Halverwege');
    }
    this.bij.sec();
  }
  volgende() {
    if (this.nr >= this.blokken.length - 1) {
      this.klaar = true;
      this.stop();
      geluid.toon(1300, 0.9);
      geluid.zeg('Klaar. Lekker gedaan!');
      return this.bij.einde();
    }
    this.nr++;
    this.rest = this.blok.sec * 1000;
    this.einde = Date.now() + this.rest;
    if (this.loopt) this.kondigAan();
    this.bij.blok();
  }
}
