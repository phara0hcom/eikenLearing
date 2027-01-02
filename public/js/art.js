// Pictures. dino(name) draws an original dinosaur in a 200x200 box, feet on y=188, facing right.
// scene(name) draws an 800x450 background with dinosaurs and props on it.
const EYE = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + r * .25}" cy="${y + r * .1}" r="${r * .62}" fill="#1d2b3a"/><circle cx="${x + r * .45}" cy="${y - r * .2}" r="${r * .22}" fill="#fff"/>`;
const SMILE = (x, y, w = 16) => `<path d="M${x} ${y}q${w * .5} ${w * .6} ${w} ${-w * .15}" fill="none" stroke="#1d2b3a" stroke-width="3.5" stroke-linecap="round"/>`;
const CHEEK = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#ff7d6b" opacity=".55"/>`;
const LEG = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h - 10}q8 0 8 10h${-w - 8}z" fill="${c}"/>`;

const DINOS = {
  kip: { c: '#4fb84a', d: '#2f8f3f', l: '#d9f2a5', a: '#ff8a3d', draw: t => `
    <g fill="${t.a}"><path d="M112 40l-20 2 12 18zM98 66l-22 4 15 16zM84 96l-22 6 17 13zM62 124l-18 10 18 8z"/></g>
    ${LEG(74, 140, 22, 48, t.d)}
    <path d="M6 128c10 14 28 18 46 6 14-10 24-28 34-44 10-15 12-26 14-38 4-28 34-38 58-28 26 10 32 34 24 50-8 14-24 16-42 16 10 34 2 72-32 80-26 6-44-4-58-16-20 2-40-6-44-26z" fill="${t.c}"/>
    <path d="M136 96c10 30 2 60-22 70-10-14-8-52 6-72z" fill="${t.l}"/>
    ${LEG(104, 146, 24, 42, t.c)}<path d="M100 150q14-14 28 0v10h-28z" fill="${t.c}"/>
    <path d="M118 108q18 4 26 16" fill="none" stroke="${t.d}" stroke-width="11" stroke-linecap="round"/>
    ${EYE(144, 46, 12)}${SMILE(156, 70, 20)}${CHEEK(148, 70)}<circle cx="178" cy="50" r="2.6" fill="${t.d}"/>` },
  luna: { c: '#9a6be0', d: '#7448bd', l: '#e3d2ff', a: '#ffd23f', draw: t => `
    ${LEG(58, 138, 20, 50, t.d)}${LEG(118, 138, 20, 50, t.d)}
    <path d="M4 150c18 2 28-10 40-24 16-20 40-26 62-24 16 0 22-12 22-32V40c0-20 14-32 32-32 20 0 34 10 34 24 0 12-12 18-28 18-8 0-10 6-10 14v50c0 30-14 48-44 48H70c-20 0-30-6-36-14-10 8-24 10-30 2z" fill="${t.c}"/>
    <path d="M60 158q34 12 74-2-6 8-22 8H74q-10 0-14-6z" fill="${t.l}"/>
    ${LEG(74, 146, 20, 42, t.c)}${LEG(102, 146, 20, 42, t.c)}
    <g fill="${t.a}"><circle cx="66" cy="124" r="6"/><circle cx="88" cy="116" r="7"/><circle cx="110" cy="122" r="5.5"/><circle cx="138" cy="92" r="5"/><circle cx="139" cy="70" r="4"/></g>
    ${EYE(158, 26, 10)}${SMILE(172, 37, 15)}${CHEEK(164, 41)}<circle cx="186" cy="24" r="2.4" fill="${t.d}"/>` },
  toby: { c: '#ff8f3a', d: '#dc6a1c', l: '#ffd9a8', a: '#3c7fd6', draw: t => `
    ${LEG(46, 142, 22, 46, t.d)}${LEG(104, 142, 22, 46, t.d)}
    <path d="M4 132c12 6 18 2 26-10 14-22 42-30 72-28 34 2 44 24 40 46-4 20-16 28-34 28H60c-18 0-28-8-32-22-10 4-22-2-24-14z" fill="${t.c}"/>
    <path d="M108 128c-22-26-14-72 18-82 22-6 40 10 44 30z" fill="${t.a}"/>
    <g fill="#bfe0ff"><circle cx="112" cy="88" r="6"/><circle cx="118" cy="66" r="6"/><circle cx="136" cy="54" r="6"/><circle cx="117" cy="110" r="5"/></g>
    <g fill="#fff6df"><path d="M140 78l12-40 10 36zM156 76l24-32-4 40zM184 98l14-14-4 26z"/></g>
    <path d="M124 104c0-22 16-34 36-32 22 2 36 20 36 38 0 14-10 20-24 20h-22c-16 0-26-10-26-26z" fill="${t.c}"/>
    ${LEG(62, 150, 22, 38, t.c)}${LEG(114, 150, 22, 38, t.c)}
    ${EYE(156, 94, 10)}${SMILE(168, 114, 18)}${CHEEK(154, 114)}` },
  bo: { c: '#2f9fd0', d: '#1f7aa8', l: '#c4ecff', a: '#ff5a5f', draw: t => `
    <g fill="${t.a}"><path d="M28 124l-6-26 24 12zM44 106l-2-36 28 20zM68 88l6-42 28 34zM98 82l18-36 18 40z"/></g>
    ${LEG(48, 142, 20, 46, t.d)}${LEG(108, 142, 20, 46, t.d)}
    <path d="M2 142c12 4 20-2 28-16 14-24 40-46 70-44 22 2 34 14 44 22 16-6 40-4 48 12 6 14-4 26-20 28-12 2-18 4-24 10-8 10-18 14-32 14H62c-16 0-26-6-32-14-10 4-24 0-28-12z" fill="${t.c}"/>
    <path d="M56 160q36 12 78-4-8 12-22 12H66q-6-2-10-8z" fill="${t.l}"/>
    ${LEG(66, 150, 20, 38, t.c)}${LEG(116, 150, 20, 38, t.c)}
    <g fill="#fff6df"><path d="M8 140l-6-16 14 10zM20 136l-2-18 12 14z"/></g>
    ${EYE(164, 114, 9)}${SMILE(172, 128, 15)}${CHEEK(162, 131)}` },
  dot: { c: '#ff86b0', d: '#e45c8d', l: '#ffe0ea', a: '#fff8ec', draw: t => `
    <path d="M58 150c0-20 8-28 16-34-22-8-28-28-26-44 4-28 28-42 56-40 32 2 50 22 48 46-2 18-14 30-28 36 12 8 20 20 20 38z" fill="${t.c}"/>
    <path d="M92 22l6 16h-14zM112 20l2 18h-14z" fill="${t.d}"/>
    <path d="M44 136l14 12 14-14 16 14 14-14 16 14 14-12 14 12 10-10c4 32-18 60-56 60s-60-28-56-62z" fill="${t.a}"/>
    <g fill="#ffcf4a"><circle cx="70" cy="166" r="7"/><circle cx="102" cy="176" r="8"/><circle cx="134" cy="164" r="6"/></g>
    ${EYE(94, 74, 13)}${EYE(130, 74, 13)}${SMILE(106, 92, 18)}${CHEEK(80, 94)}${CHEEK(144, 94)}
    <path d="M62 124q-14-2-18-12M142 124q14-2 18-12" stroke="${t.c}" stroke-width="10" stroke-linecap="round" fill="none"/>` },
  zuzu: { c: '#17a79a', d: '#0c7d76', l: '#ffcf4a', a: '#f0503c', draw: t => `
    <path d="M96 116C70 66 30 52 2 62c14 8 16 18 18 28 12-2 20 4 24 14 12-4 22 2 28 14z" fill="${t.d}"/>
    <path d="M104 116c10-50 44-80 80-84-6 12-4 22-2 32-12 2-18 10-18 20-12 0-20 8-24 22z" fill="${t.d}"/>
    <path d="M88 188v-22M112 188v-22" stroke="${t.l}" stroke-width="7" stroke-linecap="round"/>
    <path d="M70 128c0-24 14-34 32-34s34 12 34 36-14 42-34 42-32-18-32-44z" fill="${t.c}"/>
    <path d="M88 134c0-14 6-20 16-20s18 8 18 22-8 28-18 28-16-14-16-30z" fill="#c9f3ec"/>
    <path d="M96 62L58 40l44 4z" fill="${t.a}"/>
    <path d="M82 74c0-20 14-30 30-30 14 0 24 8 26 20l46 14-46 14c-4 10-14 14-26 14-18 0-30-12-30-32z" fill="${t.c}"/>
    <path d="M136 64l48 14-48 14q6-14 0-28z" fill="${t.l}"/>
    ${EYE(116, 68, 11)}${CHEEK(110, 88)}` },
  finn: { c: '#3f74d8', d: '#2a55ab', l: '#cfe2ff', a: '#ff5a4e', draw: t => `
    <path d="M34 128C26 78 48 30 88 18c14 20 22 50 20 92z" fill="${t.a}"/><path d="M44 112C42 78 56 48 82 34M62 110c0-28 8-50 24-66M82 108c2-20 6-36 10-48" stroke="#c93a30" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${LEG(74, 142, 22, 46, t.d)}
    <path d="M4 150c12 12 28 12 44 0 8-20 26-36 48-46 10-12 12-24 14-36 4-26 26-38 46-32 10 4 16 10 20 18 12 0 20 4 20 12s-10 14-26 16c-14 4-24 6-32 6 8 32 2 70-30 80-24 6-44-2-58-12-20 6-42 6-46-6z" fill="${t.c}"/>
    <path d="M134 94c8 28 0 56-20 64-10-14-6-48 8-64z" fill="${t.l}"/>
    ${LEG(102, 148, 24, 40, t.c)}<path d="M98 152q14-14 28 0v10H98z" fill="${t.c}"/>
    <path d="M118 108q18 2 26 14" fill="none" stroke="${t.d}" stroke-width="11" stroke-linecap="round"/>
    ${EYE(146, 50, 11)}<path d="M152 78q20 2 38-6" fill="none" stroke="#1d2b3a" stroke-width="3.5" stroke-linecap="round"/>${CHEEK(144, 72)}<circle cx="188" cy="60" r="2.4" fill="${t.d}"/>` },
  pip: { c: '#f2557f', d: '#c93660', l: '#ffd9e3', a: '#7a4fd0', draw: t => `
    <path d="M142 36C122 10 92 4 66 16c20 2 36 14 46 40z" fill="${t.a}"/><path d="M130 34C114 20 98 14 82 16" stroke="#b79cf0" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${LEG(70, 142, 22, 46, t.d)}
    <path d="M6 132c14 12 28 12 42 2 14-20 34-34 52-42 12-8 12-20 10-32 0-24 22-38 44-32 20 6 32 22 32 36 0 14-10 20-26 20-8 0-14 0-18 2 12 32 2 66-30 76-26 8-46-2-60-14-20 4-42 2-46-16z" fill="${t.c}"/>
    <path d="M134 96c10 28 0 54-20 62-10-14-6-46 6-62z" fill="${t.l}"/>
    ${LEG(100, 148, 24, 40, t.c)}<path d="M96 152q14-14 28 0v10H96z" fill="${t.c}"/>
    <path d="M118 108q16 4 24 18" fill="none" stroke="${t.d}" stroke-width="11" stroke-linecap="round"/>
    ${EYE(146, 50, 12)}${SMILE(160, 70, 18)}${CHEEK(150, 72)}<circle cx="178" cy="54" r="2.4" fill="${t.d}"/><g fill="#fff" opacity=".7"><circle cx="70" cy="128" r="4"/><circle cx="86" cy="118" r="5"/><circle cx="58" cy="142" r="3.5"/></g>` },
  sunny: { c: '#f5b81f', d: '#cf8f0a', l: '#fff0bd', a: '#8a5a2b', draw: t => `
    ${LEG(54, 148, 20, 40, t.d)}${LEG(112, 148, 20, 40, t.d)}
    <circle cx="20" cy="112" r="18" fill="${t.a}"/><path d="M28 118c10 14 20 18 36 20" stroke="${t.c}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M44 148c0-36 26-58 60-58 32 0 52 18 54 44 2 18-10 28-30 28H66c-14 0-22-4-22-14z" fill="${t.c}"/>
    <path d="M46 138c4-32 28-48 58-48 24 0 42 12 50 30-30 14-78 22-108 18z" fill="${t.a}"/>
    <g fill="#c98a4b"><circle cx="72" cy="122" r="8"/><circle cx="92" cy="106" r="8"/><circle cx="100" cy="126" r="7"/><circle cx="118" cy="104" r="7"/><circle cx="128" cy="120" r="7"/></g>
    <path d="M134 128c0-20 14-30 32-28 20 2 30 16 30 30s-12 24-30 24c-20 0-32-10-32-26z" fill="${t.c}"/><path d="M140 106l-4-16 16 8zM166 98l6-14 8 16z" fill="${t.a}"/>
    ${LEG(70, 154, 20, 34, t.c)}${LEG(122, 154, 20, 34, t.c)}
    ${EYE(162, 120, 10)}${SMILE(170, 138, 16)}${CHEEK(158, 140)}` },
  gus: { c: '#8b9bb0', d: '#66768c', l: '#e7edf5', a: '#3fb7a8', draw: t => `
    ${LEG(72, 144, 26, 44, t.d)}
    <path d="M6 128c12 14 28 16 44 4 12-22 28-36 46-46 12-10 14-22 16-30 4-22 24-32 46-28 24 4 34 22 32 40-2 16-16 20-32 22h-12c12 34 4 68-28 78-26 6-46-4-60-16-22 2-48-4-52-24z" fill="${t.c}"/>
    <path d="M108 42c6-26 30-36 52-28 18 6 26 22 26 34-22-14-54-14-78-6z" fill="${t.a}"/><g fill="#2c8f83"><circle cx="112" cy="46" r="5"/><circle cx="128" cy="42" r="4"/><circle cx="180" cy="48" r="4"/></g>
    <path d="M136 94c10 30 0 58-22 66-10-14-8-50 6-68z" fill="${t.l}"/>
    <path d="M102 150h28v28q16 0 18 10h-48z" fill="${t.c}"/><path d="M98 156q16-16 32 0v8H98z" fill="${t.c}"/>
    <path d="M118 108q18 4 26 16" fill="none" stroke="${t.d}" stroke-width="12" stroke-linecap="round"/>
    ${EYE(148, 56, 11)}${SMILE(160, 74, 18)}${CHEEK(150, 76)}<circle cx="182" cy="58" r="2.4" fill="${t.d}"/>` },
  nova: { c: '#3b3f9e', d: '#2b2d78', l: '#a9b4ff', a: '#7dffb2', draw: t => `
    <path d="M60 150c-10 24-30 34-46 34 2-18 14-36 34-46zM122 152c2 22-6 34-18 36-10-12-12-26-4-40z" fill="${t.d}"/>
    <path d="M10 92c6 24 20 34 40 32 18-22 46-30 70-26 14 0 18-14 16-30-2-28 16-46 38-42 16 4 24 16 22 28-2 10-12 14-22 14-6 0-8 6-8 16 4 44-16 76-62 78-40 2-66-14-74-32-18-2-28-18-20-38z" fill="${t.c}"/>
    <path d="M62 148c28 8 66 2 88-28 0 26-20 40-46 42-18 0-34-6-42-14z" fill="${t.l}"/>
    <path d="M112 142c18 6 30 22 30 44-20-2-36-16-40-36z" fill="${t.d}"/>
    <circle cx="12" cy="88" r="17" fill="${t.a}" opacity=".3"/><circle cx="12" cy="88" r="10" fill="${t.a}"/>
    <g fill="#ffe9a8"><path d="M72 112l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1zM104 108l2 5 5 1-4 3 1 5-4-2-5 2 1-5-4-3 6-1z"/><circle cx="90" cy="130" r="3"/><circle cx="130" cy="116" r="3"/></g>
    ${EYE(166, 44, 10)}${SMILE(176, 56, 13)}${CHEEK(166, 60)}` },
};
const dino = (n, attr = '') => `<svg viewBox="0 0 200 200" ${attr}>${DINOS[n].draw(DINOS[n])}</svg>`;
const EGGC = { luna: '#c9a8ff', toby: '#ffb877', bo: '#8fd6f5', dot: '#ffb3cd', zuzu: '#ffcf4a', finn: '#7fa8f5', pip: '#ff8fab', sunny: '#ffe07a', gus: '#b9c6d6', nova: '#7a7fe0' };
const eggArt = n => `<ellipse cx="100" cy="190" rx="52" ry="8" fill="#0003"/><path d="M100 50c34 0 58 50 58 84 0 34-26 56-58 56s-58-22-58-56c0-34 24-84 58-84z" fill="${EGGC[n]}"/><path d="M100 190c-32 0-58-22-58-56 0-6 1-13 2-20 8 40 50 62 108 46-10 20-30 30-52 30z" fill="#0001"/><g fill="#fff9"><circle cx="80" cy="96" r="10"/><circle cx="122" cy="120" r="13"/><circle cx="76" cy="146" r="8"/><circle cx="108" cy="72" r="6"/></g>`;
const egg = (n, attr = '') => `<svg viewBox="0 0 200 200" ${attr}>${eggArt(n)}</svg>`;

// A little person-shaped dinosaur teacher for Mr. Green
const teacher = `<g>${DINOS.kip.draw({ c: '#6a9a5b', d: '#4b7a42', l: '#e9efc8', a: '#7b5b3a' })}<g fill="none" stroke="#1d2b3a" stroke-width="4"><circle cx="144" cy="46" r="16"/><path d="M160 46h22"/></g><path d="M118 98l22-4-6 14 10 34-12 8-10-10 4-28z" fill="#f0503c"/></g>`;
const icon = n => ICONS[n] || '';
const at = (inner, x, y, s, box, flip) => `<g transform="translate(${flip ? x + s : x} ${y}) scale(${(flip ? -1 : 1) * s / box} ${s / box})">${inner}</g>`;
const I = (n, x, y, s, flip) => at(icon(n), x, y, s, 32, flip);
const D = (n, x, y, s, flip) => at(n === 'green' ? teacher : DINOS[n].draw(DINOS[n]), x, y, s, 200, flip);
const E = (n, x, y, s) => at(eggArt(n), x, y, s, 200);
const box = (x, y, s, front) => front
  ? `<path d="M${x} ${y}h${s}l-${s * .08} ${s * .62}h-${s * .84}z" fill="#c98645"/><path d="M${x} ${y}h${s}l-${s * .02} ${s * .14}h-${s * .96}z" fill="#e0a663"/>`
  : `<path d="M${x} ${y}l${s * .1}-${s * .18}h${s * .8}l${s * .1} ${s * .18}z" fill="#8d5524"/>`;

const cloud = (x, y, s, c = '#fff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M10 40c-14 0-14-20 2-20C14 4 36 0 44 12c10-8 28-2 26 12 14 0 14 16 2 16z" fill="${c}"/>`;
const hills = (a, b, g) => `<path d="M0 300C120 210 220 230 330 285 450 200 600 190 800 290v160H0z" fill="${a}"/><path d="M0 340c160-60 280-20 400-10s260-60 400-10v130H0z" fill="${b}"/><path d="M0 375c200-24 560-24 800 0v75H0z" fill="${g}"/>`;
const ferns = (c) => [[20, 440], [760, 445], [700, 440]].map(([x, y]) => `<g fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"><path d="M${x} ${y}q-6-40-34-50M${x} ${y}q0-46 6-66M${x} ${y}q8-36 36-44"/></g>`).join('');
const BG = {
  park: () => `<rect width="800" height="450" fill="#8fdcf0"/><circle cx="690" cy="80" r="44" fill="#ffd23f"/>${cloud(90, 50, 1.6)}${cloud(420, 30, 1.2)}${hills('#7fcf9a', '#4fb56b', '#2f9a55')}${ferns('#1f7a45')}`,
  dusk: () => `<rect width="800" height="450" fill="#ffd06b"/><circle cx="440" cy="205" r="44" fill="#fff3c4"/><g transform="translate(236 62) scale(.8)"><path d="M230 300l110-190q20-14 44 0l120 190z" fill="#c65a4a"/><path d="M340 110q20-14 44 0l16 26-22 18-18-14-20 18-16-20z" fill="#ffe7b0"/></g>${hills('#2fa392', '#17857a', '#0f6b66')}${ferns('#0a504f')}`,
  river: () => `<rect width="800" height="450" fill="#a7e6f4"/><circle cx="110" cy="80" r="42" fill="#ffd23f"/>${cloud(500, 40, 1.5)}${hills('#8bd4a0', '#58bb72', '#3aa35d')}<path d="M0 318c160 22 420-22 800 6v40c-300-26-560 24-800-4z" fill="#3aa7dd"/><path d="M80 340q30-8 60 0M330 338q30-8 60 0M600 340q30-8 60 0" stroke="#bfeaff" stroke-width="5" fill="none" stroke-linecap="round"/>${ferns('#22784a')}`,
  room: () => `<rect width="800" height="450" fill="#ffe0a6"/><path d="M0 0h800v330H0z" fill="#ffcf7d"/><g fill="#ffe3ad"><path d="M80 0h40v330H80zM240 0h40v330h-40zM400 0h40v330h-40zM560 0h40v330h-40zM720 0h40v330h-40z"/></g><path d="M0 330h800v120H0z" fill="#b8743c"/><path d="M0 330h800v12H0z" fill="#8f5527"/><rect x="560" y="60" width="150" height="130" rx="10" fill="#fff"/><path d="M572 72h57v106h-57zM641 72h57v106h-57z" fill="#8fdcf0"/><ellipse cx="400" cy="410" rx="280" ry="26" fill="#e9604c"/>`,
  night: () => `<rect width="800" height="450" fill="#3d3b7c"/><path d="M0 330h800v120H0z" fill="#6b4a63"/><path d="M0 330h800v12H0z" fill="#4c3350"/><rect x="560" y="50" width="160" height="140" rx="10" fill="#fff"/><path d="M572 62h136v116H572z" fill="#151a4a"/><circle cx="672" cy="100" r="22" fill="#ffe9a8"/><g fill="#fff"><circle cx="600" cy="90" r="3"/><circle cx="624" cy="140" r="3"/><circle cx="690" cy="158" r="3"/></g><ellipse cx="400" cy="410" rx="280" ry="26" fill="#8f7bd8"/>`,
  school: () => `<rect width="800" height="450" fill="#8fdcf0"/>${cloud(40, 40, 1.4)}${hills('#7fcf9a', '#4fb56b', '#e7c98a')}<rect x="330" y="130" width="420" height="230" fill="#fff1d6"/><path d="M310 136l230-96 230 96z" fill="#e9604c"/><rect x="500" y="240" width="80" height="120" rx="6" fill="#2f7fb8"/><g fill="#8fdcf0" stroke="#d9b98a" stroke-width="6"><path d="M370 180h80v60h-80zM630 180h80v60h-80zM370 276h80v50h-80zM630 276h80v50h-80z"/></g><circle cx="540" cy="104" r="22" fill="#fff"/><path d="M540 104V90M540 104h10" stroke="#1d2b3a" stroke-width="4"/>`,
  classroom: () => `<rect width="800" height="450" fill="#fff1d6"/><rect x="180" y="50" width="440" height="200" rx="8" fill="#b8743c"/><rect x="194" y="64" width="412" height="172" fill="#1f7a5c"/><path d="M0 330h800v120H0z" fill="#d9a066"/><path d="M0 330h800v10H0z" fill="#b8743c"/><path d="M230 110h120M230 140h180M230 170h80" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`,
  rain: () => `<rect width="800" height="450" fill="#7da7bd"/>${cloud(60, 30, 2.4, '#dfe9ef')}${cloud(420, 20, 2.8, '#cddbe3')}${hills('#5a9c84', '#3f866b', '#2f7259')}<g stroke="#e4f4fb" stroke-width="4" stroke-linecap="round">${[...Array(34)].map((_, i) => { const x = (i * 97) % 800, y = 120 + (i * 61) % 300; return `<path d="M${x} ${y}l-6 20"/>` }).join('')}</g>`,
  cave: () => `<rect width="800" height="450" fill="#5b4a6b"/><path d="M0 0h800v60l-50 60-40-50-70 70-60-80-90 40-60-50-80 60-70-60-90 70-60-60-70 50L0 70z" fill="#3e3150"/><path d="M0 350c200-30 600-30 800 0v100H0z" fill="#3e3150"/><path d="M230 360q20-60 170-60t170 60z" fill="#8a7a97"/>`,
  dark: () => `<rect width="800" height="450" fill="#251d33"/><path d="M0 0h800v60l-50 60-40-50-70 70-60-80-90 40-60-50-80 60-70-60-90 70-60-60-70 50L0 70z" fill="#15101f"/><path d="M0 350c200-30 600-30 800 0v100H0z" fill="#15101f"/><path d="M230 360q20-60 170-60t170 60z" fill="#4a3f57"/><path d="M500 250L800 90v300z" fill="#ffe9a8" opacity=".22"/>`,
  party: () => `<rect width="800" height="450" fill="#ffd06b"/>${hills('#2fa392', '#17857a', '#0f6b66')}<path d="M0 30q200 90 400 20t400-10" fill="none" stroke="#1d2b3a" stroke-width="4"/>${[60, 150, 240, 330, 420, 510, 600, 690].map((x, i) => `<path d="M${x} ${[52, 70, 76, 66, 48, 34, 30, 36][i]}h44l-22 42z" fill="${['#f0503c', '#fff', '#3aa7dd', '#9a6be0'][i % 4]}"/>`).join('')}`,
  town: () => `<rect width="800" height="450" fill="#a7e6f4"/>${cloud(80, 30, 1.5)}${cloud(560, 20, 1.3)}${[[0, 150, 120, '#f2b84b'], [110, 90, 110, '#e9604c'], [212, 170, 120, '#6aa6d8'], [324, 120, 116, '#f7e3b5'], [434, 180, 120, '#8f7bd8'], [548, 100, 116, '#5bb89a'], [658, 150, 150, '#f2b84b']].map(([x, y, w, c]) => `<path d="M${x} ${y}h${w}v210H${x}z" fill="${c}"/>${[0, 1].map(r => [0, 1].map(k => `<rect x="${x + 18 + k * (w / 2 - 6)}" y="${y + 24 + r * 54}" width="26" height="32" rx="4" fill="#fff" opacity=".75"/>`).join('')).join('')}`).join('')}<path d="M0 340h800v110H0z" fill="#9aa4ad"/><path d="M0 332h800v16H0z" fill="#d9dfe3"/><path d="M20 400h760" stroke="#fff" stroke-width="7" stroke-dasharray="50 36"/>`,
  station: () => `<rect width="800" height="450" fill="#a7e6f4"/>${cloud(60, 24, 1.3)}<path d="M0 60h800v34H0z" fill="#e9604c"/><path d="M60 94h18v250H60zM390 94h18v250h-18zM720 94h18v250h-18z" fill="#8a5a3a"/><rect x="250" y="112" width="120" height="40" rx="8" fill="#2f7fb8"/><path d="M268 132h84" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M0 340h800v110H0z" fill="#d8c9ae"/><path d="M0 340h800v12H0z" fill="#ffcf4a"/>`,
  store: () => `<rect width="800" height="450" fill="#fff1d6"/>${[90, 190, 290].map((y, r) => `<path d="M60 ${y}h680v12H60z" fill="#b8743c"/>${[...Array(11)].map((_, i) => `<rect x="${76 + i * 60}" y="${y - 46 + (i + r) % 3 * 6}" width="38" height="${46 - (i + r) % 3 * 6}" rx="6" fill="${['#e9604c', '#5bb89a', '#f2b84b', '#6aa6d8', '#8f7bd8'][(i + r * 2) % 5]}"/>`).join('')}`).join('')}<path d="M0 340h800v110H0z" fill="#d9a066"/>`,
  snow: () => `<rect width="800" height="450" fill="#b9d8ee"/><path d="M0 300C140 220 260 240 360 290 480 210 640 200 800 290v160H0z" fill="#dcecf7"/><path d="M0 345c200-40 560-40 800 0v105H0z" fill="#fff"/><g>${[[70, 190], [690, 180]].map(([x, y]) => `<path d="M${x} ${y}l50 90h-24l34 66H${x - 60}l34-66h-24z" fill="#2f8a63"/><path d="M${x} ${y}l24 43q-24 12-48 0z" fill="#fff"/>`).join('')}</g><g fill="#fff">${[...Array(30)].map((_, i) => `<circle cx="${(i * 131) % 800}" cy="${(i * 67) % 330}" r="${3 + i % 3}"/>`).join('')}</g>`,
  kitchen: () => `<rect width="800" height="450" fill="#d6efe6"/><path d="M0 40h800v90H0z" fill="#5bb89a"/><path d="M130 40v90M270 40v90M410 40v90M550 40v90M690 40v90" stroke="#3f9679" stroke-width="5"/><path d="M0 130h800v10H0z" fill="#3f9679"/><rect x="570" y="180" width="150" height="160" rx="10" fill="#f4f7f8"/><rect x="590" y="226" width="110" height="80" rx="8" fill="#39424e"/><g fill="#39424e"><circle cx="604" cy="204" r="8"/><circle cx="634" cy="204" r="8"/><circle cx="664" cy="204" r="8"/></g><path d="M0 340h800v110H0z" fill="#e7c98a"/><path d="M0 340h800v10H0z" fill="#c9a35c"/>`,
  beach: () => `<rect width="800" height="450" fill="#8fdcf0"/><circle cx="120" cy="80" r="44" fill="#ffd23f"/>${cloud(420, 34, 1.5)}<path d="M0 210h800v140H0z" fill="#2f9fd0"/><path d="M0 250q40-14 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0" stroke="#8fdcf5" stroke-width="6" fill="none"/><path d="M0 330q200-34 400-8t400-12v140H0z" fill="#ffe2a0"/><path d="M0 330q200-34 400-8t400-12" stroke="#fff" stroke-width="9" fill="none"/>`,
  beachnight: () => `<rect width="800" height="450" fill="#1a2350"/><circle cx="670" cy="80" r="36" fill="#ffe9a8"/><g fill="#fff">${[...Array(26)].map((_, i) => `<circle cx="${(i * 173 + 30) % 800}" cy="${(i * 53 + 14) % 190}" r="${2 + i % 3}"/>`).join('')}</g><path d="M0 210h800v140H0z" fill="#16356e"/><path d="M600 220h140M620 244h100M640 268h60" stroke="#ffe9a8" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M0 330q200-34 400-8t400-12v140H0z" fill="#9c8a86"/><path d="M0 330q200-34 400-8t400-12" stroke="#6f8ac0" stroke-width="8" fill="none"/>`,
  farm: () => `<rect width="800" height="450" fill="#a7e6f4"/><circle cx="690" cy="70" r="40" fill="#ffd23f"/>${cloud(260, 30, 1.4)}${hills('#a8d98a', '#86c764', '#63ad47')}<path d="M60 170l90-60 90 60v130H60z" fill="#d6453a"/><path d="M46 176l104-72 104 72" fill="none" stroke="#fff" stroke-width="10"/><path d="M116 210h68v90h-68z" fill="#fff"/><path d="M116 210l68 90M184 210l-68 90" stroke="#d6453a" stroke-width="6"/><path d="M0 350h800" stroke="#fff" stroke-width="8"/><path d="${[...Array(10)].map((_, i) => `M${40 + i * 80} 326v50`).join('')}" stroke="#fff" stroke-width="10"/>`,
  track: () => `<rect width="800" height="450" fill="#8fdcf0"/>${cloud(120, 40, 1.5)}${cloud(560, 60, 1.2)}<path d="M0 250C200 200 500 210 800 250v200H0z" fill="#4fb56b"/><path d="M0 300h800v150H0z" fill="#e0764a"/><path d="M0 350h800M0 400h800" stroke="#fff" stroke-width="5" stroke-dasharray="40 20"/>`,
};
const S = (bg, ...items) => [bg, items];
// Story pictures never show the answer to a question before it is asked by ear; reading pictures open after the answer.
const SCENES = {
  hero: () => S('dusk'),
  r1a: () => S('park', D('kip', 270, 160, 260), I('birthday-cake', 540, 300, 90), I('keycap-5', 560, 210, 70)),
  r1b: () => S('park', I('deciduous-tree', 380, 40, 360), E('dot', 470, 270, 150), D('kip', 130, 170, 240)),
  r1c: () => S('park', D('kip', 90, 170, 240), D('dot', 430, 200, 220)),
  l1a: () => S('park', I('deciduous-tree', 560, 100, 270), D('kip', 200, 190, 220)),
  l1b: () => S('park', D('kip', 130, 200, 210), D('luna', 400, 70, 350, true)),
  l1c: () => S('park', I('deciduous-tree', 480, 30, 350), D('kip', 60, 220, 190), D('luna', 220, 80, 330)),
  l1d: () => S('park', D('kip', 130, 200, 210), D('luna', 400, 70, 350, true), I('sparkles', 350, 90, 70)),
  r2a: () => S('park', D('toby', 260, 130, 300)),
  r2b: () => S('room', D('toby', 100, 150, 270), I('cooked-rice', 440, 280, 110), I('fish', 570, 275, 120)),
  r2c: () => S('classroom', D('toby', 100, 170, 260), I('droplet', 440, 270, 90), I('banana', 560, 265, 110)),
  l2a: () => S('river', D('kip', 60, 210, 200), D('luna', 260, 90, 320), D('toby', 540, 190, 230, true)),
  l2b: () => S('river', D('kip', 50, 210, 200), D('luna', 220, 90, 320), D('toby', 560, 200, 220, true), I('backpack', 480, 300, 110)),
  l2c: () => S('river', I('deciduous-tree', 260, 0, 380), D('kip', 80, 220, 190), D('luna', 270, 150, 260), D('toby', 560, 200, 220, true)),
  l2d: () => S('river', D('kip', 50, 210, 200), D('luna', 220, 90, 320), D('toby', 540, 190, 230, true), I('sparkles', 440, 60, 70)),
  r3a: () => S('room', I('six-oclock', 340, 70, 110), D('bo', 90, 160, 260), I('egg', 430, 300, 80), I('bread', 530, 290, 100)),
  r3b: () => S('school', D('bo', 30, 210, 220), D('luna', 220, 100, 310)),
  r3c: () => S('night', D('bo', 100, 170, 260), I('open-book', 370, 290, 110), I('bed', 560, 240, 180)),
  l3a: () => S('room', I('bed', 240, 130, 300), I('zzz', 510, 110, 80)),
  l3b: () => S('room', D('kip', 280, 150, 260), I('toothbrush', 560, 240, 90), I('droplet', 210, 200, 60)),
  l3c: () => S('school', D('kip', 70, 200, 230), I('dashing-away', 10, 280, 80, true)),
  l3d: () => S('classroom', D('kip', 100, 200, 220), D('green', 450, 100, 320, true)),
  r4a: () => S('room', I('chair', 90, 210, 180), D('dot', 340, 220, 190), I('door', 640, 160, 180)),
  r4b: () => S('room', D('kip', 40, 180, 240), box(300, 310, 150), I('soccer-ball', 335, 245, 85), box(300, 310, 150, 1), I('socks', 580, 345, 70), I('bed', 510, 190, 210)),
  r4c: () => S('room', D('kip', 80, 180, 240), I('chair', 410, 150, 270), D('dot', 460, 100, 170)),
  l4a: () => S('rain', D('luna', 40, 80, 330), D('bo', 330, 200, 230), D('dot', 600, 270, 150)),
  l4b: () => S('dark', D('luna', 60, 110, 300), D('bo', 330, 190, 220), D('dot', 590, 230, 150)),
  l4c: () => S('cave', D('luna', 60, 110, 300), D('bo', 330, 190, 220), D('dot', 590, 230, 150)),
  l4d: () => S('rain', D('luna', 20, 100, 310), D('bo', 250, 220, 200), D('dot', 440, 280, 130), D('kip', 570, 190, 220, true)),
  r5a: () => S('party', D('dot', 180, 170, 240), I('birthday-cake', 450, 230, 170)),
  r5b: () => S('party', D('toby', 20, 200, 220), I('birthday-cake', 215, 320, 90), D('luna', 270, 90, 310), I('microphone', 520, 250, 60), D('bo', 580, 210, 210), I('guitar', 620, 320, 100)),
  r5c: () => S('party', D('kip', 80, 180, 240), I('umbrella', 330, 130, 150), box(330, 330, 150), box(330, 330, 150, 1), D('dot', 540, 210, 200)),
  l5a: () => S('track', D('luna', 40, 80, 310), D('kip', 270, 210, 190), D('green', 510, 110, 290, true)),
  l5b: () => S('track', D('kip', 160, 190, 230), D('toby', 430, 180, 240)),
  l5c: () => S('track', D('luna', 170, 90, 310), D('kip', 440, 190, 230), D('toby', -20, 240, 200), I('dashing-away', 390, 290, 70, true)),
  l5d: () => S('track', D('toby', 200, 190, 240), D('kip', 420, 180, 230, true), I('red-heart', 380, 110, 70)),
  l5e: () => S('track', D('kip', 100, 190, 230), I('trophy', 360, 230, 110), D('luna', 440, 70, 340, true), I('sparkles', 330, 120, 80)),
  // Lessons 6 to 10. Reading pictures (r) open after the answers; listening pictures (l) do not give answers away.
  r6a: () => S('town', D('finn', 90, 130, 300), I('world-map', 460, 250, 130)),
  r6b: () => S('park', I('castle', 480, 90, 260), D('finn', 120, 180, 240)),
  r6c: () => S('town', I('station', 20, 110, 230), D('luna', 260, 70, 330), I('bicycle', 330, 330, 120), D('finn', 560, 180, 240, true)),
  l6a: () => S('station', D('kip', 90, 190, 210), D('toby', 300, 180, 230), D('zuzu', 540, 190, 200, true)),
  l6b: () => S('station', D('toby', 60, 180, 230), D('zuzu', 300, 190, 200), I('chair', 640, 200, 160), D('kip', 480, 190, 210)),
  l6c: () => S('store', D('toby', 20, 200, 220), D('kip', 220, 200, 210), D('green', 500, 110, 290, true)),
  l6d: () => S('store', D('zuzu', 30, 200, 200), D('kip', 250, 200, 210), D('green', 500, 110, 290, true), I('red-apple', 440, 350, 50), I('red-apple', 480, 356, 44)),
  l6e: () => S('station', I('locomotive', 380, 120, 300), D('kip', 20, 200, 200), D('toby', 180, 200, 210), I('dashing-away', -10, 300, 60, true)),
  s6a: () => S('town', I('taxi', 230, 200, 320), D('pip', 30, 180, 220), I('sun', 690, 20, 80)),
  s6b: () => S('town', I('hospital', 480, 70, 290), I('taxi', 120, 230, 240), I('health-worker', 380, 230, 150)),
  s6c: () => S('town', D('pip', 60, 160, 260), I('taxi', 270, 250, 200), I('cat', 530, 210, 170)),
  s6d: () => S('town', I('bank', 20, 90, 200), I('castle', 240, 60, 240), I('fish', 560, 100, 130), I('taxi', 300, 300, 150), I('cat', 560, 250, 130)),
  s6e: () => S('town', D('pip', 90, 160, 260), I('fish', 340, 260, 100), I('cat', 500, 190, 200), I('fish', 690, 290, 90)),
  r7a: () => S('snow', D('bo', 150, 170, 260), D('dot', 460, 240, 170)),
  r7b: () => S('snow', D('bo', 60, 180, 250), I('snowman-without-snow', 310, 140, 230), I('carrot', 540, 200, 70), D('dot', 570, 240, 160, true)),
  r7c: () => S('snow', I('snowman-without-snow', 270, 110, 270), I('scarf', 240, 190, 110), I('billed-cap', 355, 78, 100), D('dot', 560, 220, 180, true), D('bo', 30, 190, 230)),
  l7a: () => S('snow', D('kip', 170, 180, 230), D('pip', 430, 170, 240)),
  l7b: () => S('room', D('pip', 90, 170, 240), D('kip', 330, 180, 230), I('door', 620, 130, 200), box(560, 330, 110), box(560, 330, 110, 1)),
  l7c: () => S('kitchen', D('pip', 110, 170, 250), D('kip', 350, 180, 230)),
  l7d: () => S('snow', D('pip', 50, 170, 230), D('kip', 240, 190, 210), D('dot', 620, 250, 150, true)),
  l7e: () => S('snow', D('kip', 110, 180, 230), D('pip', 440, 170, 240, true), D('dot', 330, 290, 120)),
  s7a: () => S('room', D('luna', 420, 60, 360, true), I('coat', 130, 170, 250), D('dot', 180, 110, 130)),
  s7b: () => S('town', I('coat', 280, 170, 260), D('dot', 340, 110, 130), I('dashing-away', 180, 300, 90, true)),
  s7c: () => S('snow', I('coat', 190, 170, 260), D('dot', 250, 110, 130), I('bird', 520, 140, 130, false)),
  s7d: () => S('snow', I('coat', 270, 160, 280), D('dot', 340, 100, 130), I('bird', 300, 190, 70), I('cat', 110, 290, 130), I('rabbit', 580, 290, 120)),
  s7e: () => S('snow', D('luna', 470, 60, 360, true), I('coat', 120, 170, 260), D('dot', 180, 110, 130), I('bird', 130, 190, 60), I('cat-face', 290, 260, 70), I('rabbit-face', 210, 300, 70)),
  r8a: () => S('kitchen', D('sunny', 90, 160, 270), I('green-salad', 420, 250, 130), I('tomato', 560, 130, 60), I('tomato', 620, 130, 60)),
  r8b: () => S('kitchen', D('sunny', 90, 160, 270), I('tomato', 420, 280, 80), I('kitchen-knife', 500, 250, 100)),
  r8c: () => S('kitchen', `<path d="M420 210h300v20H420zM440 230h16v150h-16zM684 230h16v150h-16z" fill="#a9662f"/>`, D('sunny', 80, 170, 270), I('mouse', 480, 300, 90), I('cheese-wedge', 580, 310, 80)),
  l8a: () => S('room', I('bed', 400, 120, 290), I('old-man', 500, 130, 90), D('gus', 120, 160, 250)),
  l8b: () => S('kitchen', D('gus', 100, 150, 270), I('kitchen-knife', 430, 250, 90)),
  l8c: () => S('room', I('bed', 400, 120, 290), I('old-man', 500, 130, 90), D('gus', 120, 160, 250), I('droplet', 290, 200, 36)),
  l8d: () => S('kitchen', D('gus', 100, 150, 270), I('pot-of-food', 420, 220, 160)),
  l8e: () => S('room', I('old-man', 470, 130, 230), D('gus', 120, 160, 250), I('sparkles', 380, 80, 70)),
  s8a: () => S('kitchen', D('toby', 20, 190, 220), D('bo', 230, 200, 210), D('zuzu', 430, 190, 190, true)),
  s8b: () => S('kitchen', D('toby', 30, 180, 230), I('pizza', 290, 250, 150), I('cheese-wedge', 260, 170, 70), I('banana', 420, 170, 80), D('zuzu', 480, 180, 210, true)),
  s8c: () => S('kitchen', D('bo', 60, 180, 250), I('pizza', 360, 240, 170), I('fish', 400, 170, 110)),
  s8d: () => S('kitchen', D('toby', 10, 200, 210), D('bo', 190, 210, 200), I('pizza', 380, 250, 130), I('fish', 410, 210, 70), D('zuzu', 520, 190, 200, true)),
  s8e: () => S('kitchen', D('dot', 180, 130, 260), I('pizza', 430, 240, 140), I('red-heart', 430, 120, 70)),
  r9a: () => S('park', D('gus', 240, 100, 320)),
  r9b: () => S('classroom', D('pip', 30, 180, 220), I('violin', 210, 260, 100), D('kip', 330, 190, 210), I('musical-keyboard', 480, 290, 110), D('gus', 590, 190, 210, true)),
  r9c: () => S('classroom', box(290, 330, 180), D('gus', 260, 90, 250), box(290, 330, 180, 1), D('pip', 540, 180, 220, true), I('musical-notes', 180, 130, 90)),
  l9a: () => S('snow', D('zuzu', 60, 180, 220), D('pip', 320, 180, 220), D('finn', 530, 170, 230)),
  l9b: () => S('snow', D('pip', 90, 170, 240), D('zuzu', 420, 180, 220, true)),
  l9c: () => S('snow', D('finn', 130, 170, 250), D('zuzu', 400, 190, 210, true), I('sparkles', 370, 130, 70)),
  l9d: () => S('snow', D('zuzu', 330, 120, 290), I('dashing-away', 230, 260, 100, true), I('wind-face', 60, 150, 130)),
  l9e: () => S('room', D('pip', 60, 180, 230), D('zuzu', 290, 190, 210), D('finn', 530, 170, 240, true)),
  s9a: () => S('classroom', D('kip', 30, 200, 210), I('drum', 180, 300, 110), D('pip', 290, 180, 220), I('violin', 460, 250, 90), D('luna', 540, 120, 290, true), I('musical-notes', 380, 80, 80)),
  s9b: () => S('classroom', D('green', 420, 90, 320, true), I('open-book', 360, 290, 110), I('musical-notes', 80, 110, 100), I('drum', 90, 270, 130)),
  s9c: () => S('park', D('kip', 40, 200, 210), I('drum', 200, 310, 90), D('pip', 300, 190, 210), I('bird', 540, 110, 80), I('bird', 640, 60, 70), I('dashing-away', 500, 130, 50, true)),
  s9d: () => S('farm', D('kip', 20, 220, 190), I('drum', 150, 320, 80), D('pip', 220, 210, 200), I('cow', 430, 230, 150), I('cow', 600, 250, 150)),
  s9e: () => S('town', I('farmer', 110, 170, 210), D('kip', 360, 200, 210, true), D('pip', 540, 190, 220, true), I('glass-of-milk', 300, 300, 80)),
  r10a: () => S('beach', I('desert-island', 470, 110, 220), D('nova', 110, 170, 270), I('envelope', 380, 320, 90)),
  r10b: () => S('beach', I('spouting-whale', 490, 120, 230), D('nova', 90, 180, 250), I('crab', 400, 330, 90)),
  r10c: () => S('beachnight', I('tent', 420, 190, 230), D('nova', 110, 180, 250), I('sailboat', 40, 130, 110)),
  l10a: () => S('beach', D('kip', 30, 210, 200), D('luna', 170, 100, 300), D('bo', 400, 210, 200), D('nova', 590, 200, 210, true)),
  l10b: () => S('beach', D('luna', 90, 90, 310), I('fire', 380, 290, 110), D('nova', 510, 180, 240, true)),
  l10c: () => S('beachnight', D('kip', 140, 190, 230), D('bo', 400, 200, 220)),
  l10d: () => S('beachnight', D('kip', 60, 200, 220), D('bo', 260, 210, 210), `<circle cx="620" cy="280" r="60" fill="#7dffb2" opacity=".25"/><circle cx="620" cy="280" r="20" fill="#7dffb2"/>`),
  l10e: () => S('beachnight', D('nova', 430, 130, 310, true), D('kip', 60, 200, 220), D('bo', 230, 230, 190)),
  s10a: () => S('beachnight', D('luna', 60, 90, 310), I('fire', 370, 300, 100), D('bo', 460, 200, 210, true), D('kip', 620, 220, 190, true)),
  s10b: () => S('beachnight', D('luna', 220, 60, 350), I('glowing-star', 480, 50, 70), I('glowing-star', 580, 120, 56), I('glowing-star', 400, 140, 50)),
  s10c: () => S('beachnight', D('bo', 190, 170, 270), I('spiral-shell', 450, 230, 120), I('musical-notes', 540, 120, 90)),
  s10d: () => S('beachnight', D('nova', 60, 170, 260), I('spiral-shell', 330, 310, 70), I('spiral-shell', 410, 320, 60), D('kip', 560, 200, 210, true)),
  s10e: () => S('beach', I('sailboat', 420, 90, 260), D('kip', 500, 150, 110, true), D('nova', 60, 190, 240), `<circle cx="74" cy="296" r="26" fill="#7dffb2" opacity=".5"/>`),
};
function scene(name, label = '') {
  const [bg, items] = SCENES[name]();
  return `<svg viewBox="0 0 800 450" role="img" aria-label="${label}">${BG[bg]()}${items.join('')}</svg>`;
}
const POS = {
  in: () => D('dot', 45, 14, 110) + box(35, 100, 130, 1),
  on: () => box(35, 112, 130) + box(35, 112, 130, 1) + D('dot', 48, -2, 105),
  under: () => I('chair', 20, 0, 170) + D('dot', 66, 120, 74),
  by: () => I('deciduous-tree', -6, 10, 176) + D('dot', 108, 98, 92),
  catunder: () => I('chair', 20, 0, 170) + I('cat', 62, 122, 70),
  ballin: () => box(35, 100, 130) + I('soccer-ball', 60, 42, 84) + box(35, 100, 130, 1),
};
// One small picture by name: 'egg', 'dino:kip' or 'pos:in'
function pic(n) {
  if (!n) return '';
  const [k, v] = n.split(':');
  if (k === 'dino') return dino(v, 'aria-hidden="true"');
  if (k === 'pos') return `<svg viewBox="0 0 200 200" aria-hidden="true">${POS[v]()}</svg>`;
  return `<svg viewBox="0 0 32 32" aria-hidden="true">${icon(n)}</svg>`;
}
