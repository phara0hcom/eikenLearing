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
};
const dino = (n, attr = '') => `<svg viewBox="0 0 200 200" ${attr}>${DINOS[n].draw(DINOS[n])}</svg>`;
const EGGC = { luna: '#c9a8ff', toby: '#ffb877', bo: '#8fd6f5', dot: '#ffb3cd', zuzu: '#ffcf4a' };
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
