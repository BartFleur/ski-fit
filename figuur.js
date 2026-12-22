// Bewegende voorbeelden: <ski-figuur oef="squat"></ski-figuur>
// Een houding: h = heup, a = hoek romp (0 = rechtop), v = voeten, m = handen,
// hd = hoofd (optioneel), t = richting tenen. Voorste arm/been staat eerst.

const spiegel = (p) => ({
  h: [320 - p.h[0], p.h[1]], a: -p.a,
  v: [[320 - p.v[1][0], p.v[1][1]], [320 - p.v[0][0], p.v[0][1]]],
  m: [[320 - p.m[1][0], p.m[1][1]], [320 - p.m[0][0], p.m[0][1]]]
});
const wisselBenen = (p) => ({ ...p, v: [p.v[1], p.v[0]], m: p.m.length > 1 ? [p.m[1], p.m[0]] : p.m });

const squatA = { h: [150, 105], a: 0, v: [[150, 199], [156, 199]], m: [[172, 92]] };
const squatB = { h: [118, 152], a: 32, v: [[150, 199], [156, 199]], m: [[200, 104]] };
const heupA = { h: [146, 152], a: 0, v: [[190, 199], [80, 199]], m: [[172, 144]] };
const heupB = { h: [160, 156], a: -4, v: [[190, 199], [80, 199]], m: [[180, 148]] };
const bug = { h: [165, 196], a: -90, hd: [80, 193], v: [[212, 148], [212, 148]], m: [[107, 140], [111, 140]] };
const dog = { h: [140, 152], a: 82, v: [[94, 199], [94, 199]], m: [[198, 199], [202, 199]] };
const klim = { h: [155, 163], a: 69.8, v: [[150, 186], [66, 196]], m: [[213, 199]] };
const mars = { h: [150, 104], a: 2, v: [[168, 160], [150, 199]], m: [[134, 92], [180, 72]] };
const skate = { h: [122, 132], a: -10, v: [[120, 199], [66, 188]], m: [[72, 104], [104, 124]] };

const F = {
  squat: { p: [squatA, squatB], ms: [1500, 1200] },
  slowsquat: { p: [squatA, squatB], ms: [3000, 1000] },
  diepesquat: { p: [{ h: [112, 167], a: 25, v: [[150, 199], [156, 199]], m: [[176, 138]] }, { h: [112, 169], a: 27, v: [[150, 199], [156, 199]], m: [[177, 141]] }], ms: [2000, 2000] },
  lunge: { p: [{ h: [150, 105], a: 0, v: [[150, 199], [146, 199]], m: [[156, 100]] }, { h: [150, 148], a: 5, v: [[186, 199], [92, 197]], m: [[160, 142]] }], ms: [1500, 1300] },
  bridge: { p: [{ h: [165, 193], a: -90, hd: [80, 191], v: [[215, 199], [220, 199]], m: [[165, 199]] }, { h: [159, 166], a: -116.6, hd: [80, 191], v: [[215, 199], [220, 199]], m: [[165, 199]] }], ms: [1300, 1500] },
  wallsit: { muur: 114, p: [{ h: [128, 152], a: 0, v: [[176, 199], [180, 199]], m: [[158, 143]] }, { h: [128, 153.5], a: 0, v: [[176, 199], [180, 199]], m: [[158, 144.5]] }], ms: [1800, 1800] },
  plank: { t: [2, 4], p: [{ h: [154, 175], a: 78.5, v: [[62, 196], [58, 197]], m: [[239, 199]] }, { h: [154, 177], a: 78.5, v: [[62, 196], [58, 197]], m: [[239, 199]] }], ms: [1800, 1800] },
  sideplank: { t: [0, 5], p: [{ h: [154, 175], a: 78.5, v: [[62, 194], [62, 199]], m: [[213, 107], [239, 199]] }, { h: [154, 178], a: 79.5, v: [[62, 194], [62, 199]], m: [[214, 109], [239, 199]] }], ms: [1800, 1800] },
  deadbug: { t: [4, -11], p: [bug, { ...bug, v: [[212, 148], [257, 184]], m: [[52, 178], [111, 140]] }, bug, { ...bug, v: [[257, 184], [212, 148]], m: [[107, 140], [52, 178]] }], ms: [1200, 900, 1200, 900] },
  birddog: { t: [-10, 2], p: [dog, { ...dog, v: [[94, 199], [47, 146]], m: [[254, 134], [202, 199]] }, dog, { ...dog, v: [[47, 146], [94, 199]], m: [[198, 199], [254, 134]] }], ms: [1200, 1100, 1200, 1100] },
  heup: { p: [heupA, heupB], ms: [1800, 1800] },
  zijlunge: { voor: 1, p: [{ h: [128, 107], a: 0, v: [[114, 199], [142, 199]], m: [[123, 78], [133, 78]] }, { h: [192, 146], a: 6, v: [[114, 199], [226, 199]], m: [[193, 116], [203, 116]] }], ms: [1400, 1300] },
  deadlift: { p: [{ h: [150, 105], a: 0, v: [[150, 199], [156, 199]], m: [[158, 104]] }, { h: [124, 112], a: 75, v: [[150, 199], [156, 199]], m: [[176, 152]] }], ms: [1700, 1300] },
  kuit: { p: [{ h: [150, 105], a: 0, v: [[150, 199], [156, 199]], m: [[156, 104]], t: [14, 0] }, { h: [153, 93], a: 0, v: [[153, 185], [159, 185]], m: [[159, 92]], t: [11, 14] }], ms: [900, 1500] },
  skater: { voor: 1, p: [skate, spiegel(skate)], ms: [950, 950] },
  balans: { voor: 1, p: [{ h: [158, 106], a: -2, v: [[152, 199], [186, 152]], m: [[98, 74], [216, 70]] }, { h: [161, 106], a: 2, v: [[152, 199], [188, 152]], m: [[100, 66], [220, 78]] }], ms: [1500, 1500] },
  mars: { p: [mars, wisselBenen(mars)], ms: [480, 480] },
  climber: { t: [2, 4], p: [klim, wisselBenen(klim)], ms: [700, 700] },
  zijstap: { voor: 1, p: [[124, 88, 160], [148, 130, 166], [196, 160, 232], [172, 154, 190]].map(([h, l, r]) => ({ h: [h, 137], a: 0, v: [[l, 199], [r, 199]], m: [[h - 5, 108], [h + 5, 108]] })), ms: [700, 700, 700, 700] },
  heupcirkel: { voor: 1, p: [[174, 106, -10], [160, 111, 0], [146, 106, 10], [160, 102, 0]].map(([x, y, a]) => ({ h: [x, y], a, v: [[138, 199], [182, 199]], m: [[x - 17, y - 5], [x + 17, y - 5]] })), ms: [600, 600, 600, 600] },
  rekbeen: { p: [{ h: [150, 105], a: 0, v: [[131, 112], [150, 199]], m: [[132, 103]], t: [-9, -5] }, { h: [151, 105], a: 1, v: [[133, 110], [150, 199]], m: [[134, 102]], t: [-9, -5] }], ms: [1800, 1800], tVer: [14, 0] },
  rekkuit: { muur: 226, p: [{ h: [140, 118], a: 20, v: [[176, 199], [96, 199]], m: [[214, 74]] }, { h: [145, 119], a: 22, v: [[176, 199], [96, 199]], m: [[216, 78]] }], ms: [1800, 1800] }
};

export const FIGUREN = Object.keys(F);

const mix = (a, b, t) => Array.isArray(a) ? a.map((x, i) => mix(x, b[i], t)) : a + (b - a) * t;

function gewricht(a, b, l1, l2, kant) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.max(1, Math.hypot(dx, dy)), ux = dx / d, uy = dy / d;
  const m = Math.min(d, l1 + l2 - 0.01), p = (l1 * l1 - l2 * l2 + m * m) / (2 * m);
  const h = Math.sqrt(Math.max(0, l1 * l1 - p * p)) * kant;
  return [a[0] + ux * p + uy * h, a[1] + uy * p - ux * h];
}
const lijn = (...p) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');

function teken(naam, tijd) {
  const f = F[naam], n = f.p.length, totaal = f.ms.reduce((a, b) => a + b, 0);
  let t = tijd % totaal, i = 0;
  while (t > f.ms[i]) { t -= f.ms[i]; i++; }
  const A = f.p[i], B = f.p[(i + 1) % n], k = (1 - Math.cos(Math.PI * t / f.ms[i])) / 2;
  const h = mix(A.h, B.h, k), r = mix(A.a, B.a, k) * Math.PI / 180, s = Math.sin(r), c = Math.cos(r);
  const op = (l, b = 0) => [h[0] + l * s + b * c, h[1] - l * c + b * s];
  const v = mix(A.v, B.v, k), m = mix(A.m, B.m, k), hd = A.hd || op(82);
  const teen = A.t ? mix(A.t, B.t, k) : f.t || [14, 0];
  const been = (j) => {
    const b = f.voor ? op(0, j ? 9 : -9) : h, tn = f.voor ? [j ? 7 : -7, 0] : j && f.tVer ? f.tVer : teen;
    return lijn(b, gewricht(b, v[j], 48, 47, f.voor && !j ? -1 : 1), v[j], [v[j][0] + tn[0], v[j][1] + tn[1]]);
  };
  const arm = (j) => {
    if (!m[j]) return '';
    const b = f.voor ? op(54, j ? 14 : -14) : op(56);
    return lijn(b, gewricht(b, m[j], 30, 28, f.voor && j ? 1 : -1), m[j]);
  };
  const romp = f.voor ? lijn(op(0, -5), op(54, -10), op(54, 10), op(0, 5)) + 'Z' : lijn(h, op(58));
  return { been0: been(0), been1: been(1), arm0: arm(0), arm1: arm(1), romp, hd, voor: f.voor };
}

class SkiFiguur extends HTMLElement {
  connectedCallback() {
    const naam = F[this.getAttribute('oef')] ? this.getAttribute('oef') : 'squat', muur = F[naam].muur;
    this.innerHTML = `<svg viewBox="30 -6 260 218" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="f-vloer" d="M34 207H286${muur ? `M${muur} 24V207` : ''}" stroke-width="3"/>
      <path data-d="arm1" stroke-width="9"/><path data-d="been1" stroke-width="13"/><path data-d="been0" class="f-inkt" stroke-width="13"/>
      <path data-d="romp" class="f-inkt f-romp" stroke-width="17"/><path data-d="arm0" class="f-arm" stroke-width="9"/><circle class="f-hoofd" r="13"/></svg>`;
    const delen = [...this.querySelectorAll('[data-d]')], hoofd = this.querySelector('circle');
    const voor = F[naam].voor;
    delen.find((e) => e.dataset.d === 'arm1').setAttribute('class', voor ? 'f-arm' : 'f-ver');
    delen.find((e) => e.dataset.d === 'been1').setAttribute('class', voor ? 'f-inkt' : 'f-ver');
    // Van voren gezien horen beide armen voor de romp
    if (voor) hoofd.before(delen.find((e) => e.dataset.d === 'arm1'));
    const zet = (tijd) => {
      const s = teken(naam, tijd);
      for (const e of delen) e.setAttribute('d', s[e.dataset.d]);
      hoofd.setAttribute('cx', s.hd[0].toFixed(1)); hoofd.setAttribute('cy', s.hd[1].toFixed(1));
    };
    const rustig = matchMedia('(prefers-reduced-motion: reduce)');
    const stap = () => { zet(rustig.matches ? F[naam].ms[0] * 0.98 : performance.now()); this.raf = requestAnimationFrame(stap); };
    const vast = this.getAttribute('tijd');
    if (vast !== null) zet(Number(vast)); else stap();
  }
  disconnectedCallback() { cancelAnimationFrame(this.raf); }
}
customElements.define('ski-figuur', SkiFiguur);
