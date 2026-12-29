/**
 * Generates local studio-style SVG illustrations for BikeStore products,
 * categories, hero banner and fallback image.
 * Run: node scripts/generate-images.cjs
 */
const fs = require('fs');
const path = require('path');

const outRoot = path.resolve(__dirname, '../src/assets');
fs.mkdirSync(path.join(outRoot, 'images/products'), { recursive: true });

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}
function shade(hex, pct) {
  const [r, g, b] = hexToRgb(hex);
  const t = pct / 100;
  const target = pct >= 0 ? 255 : 0;
  return rgbToHex(r + (target - r) * t, g + (target - g) * t, b + (target - b) * t);
}

function line(x1, y1, x2, y2, stroke, w, extra = '') {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
}

function tube(x1, y1, x2, y2, color, w = 18, darkBg = false) {
  const outline = darkBg ? '#082825' : shade(color, -45);
  return `
    ${line(x1, y1, x2, y2, outline, w + 5)}
    ${line(x1, y1, x2, y2, color, w)}
    ${line(x1 - 2, y1 - 2, x2 - 2, y2 - 2, shade(color, 42), Math.max(3, w * 0.26), 'opacity="0.75"')}
  `;
}

function pathTube(d, color, w = 18, darkBg = false) {
  const outline = darkBg ? '#082825' : shade(color, -45);
  return `
    <path d="${d}" fill="none" stroke="${outline}" stroke-width="${w + 5}" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="${shade(color, 45)}" stroke-width="${Math.max(3, w * 0.25)}" stroke-linecap="round" opacity="0.7" transform="translate(-2,-2)"/>
  `;
}

function wheel(cx, cy, r, opts = {}) {
  const { knobby = false, tanWall = false, disc = false, motor = false, darkBg = false, accent = '#0f766e' } = opts;
  const tire = darkBg ? '#0c1922' : '#1e293b';
  const tireEdge = darkBg ? '#1f3b40' : '#0f172a';
  let s = `<g>`;
  // soft tire base
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${tire}" stroke-width="25"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r + 11}" fill="none" stroke="${tireEdge}" stroke-width="3" opacity="0.6"/>`;
  if (knobby) {
    // knobby tread blocks
    const blocks = [];
    for (let i = 0; i < 36; i++) {
      const a = (i * 10 * Math.PI) / 180;
      const x1 = cx + (r + 8) * Math.cos(a), y1 = cy + (r + 8) * Math.sin(a);
      const x2 = cx + (r + 15) * Math.cos(a), y2 = cy + (r + 15) * Math.sin(a);
      blocks.push(line(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), tireEdge, 7));
    }
    s += blocks.join('');
  }
  // sidewall
  s += `<circle cx="${cx}" cy="${cy}" r="${r - 8}" fill="none" stroke="${tanWall ? '#d6b98c' : (darkBg ? accent : '#334155')}" stroke-width="${tanWall ? 7 : 4}" opacity="${tanWall ? 0.95 : 0.8}"/>`;
  // rim
  s += `<circle cx="${cx}" cy="${cy}" r="${r - 15}" fill="#ffffff" fill-opacity="${darkBg ? 0.04 : 0.45}" stroke="${darkBg ? '#e2e8f0' : '#cbd5e1'}" stroke-width="7"/>`;
  // spokes
  const spokeColor = darkBg ? '#99f6e4' : '#94a3b8';
  for (let i = 0; i < 20; i++) {
    const a = (i * 18 * Math.PI) / 180;
    const a2 = a + 0.22;
    const x1 = cx + 14 * Math.cos(a2), y1 = cy + 14 * Math.sin(a2);
    const x2 = cx + (r - 18) * Math.cos(a), y2 = cy + (r - 18) * Math.sin(a);
    s += line(x1.toFixed(1), y1.toFixed(1), x2.toFixed(1), y2.toFixed(1), spokeColor, 2, 'opacity="0.75"');
  }
  if (disc) {
    s += `<circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="#cbd5e1" stroke-width="9" stroke-dasharray="12 5"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="40" fill="none" stroke="#94a3b8" stroke-width="2"/>`;
  }
  if (motor) {
    s += `<circle cx="${cx}" cy="${cy}" r="40" fill="#334155" stroke="#1e293b" stroke-width="4"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="30" fill="#64748b"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="${accent}" stroke-width="4"/>`;
  }
  // hub
  s += `<circle cx="${cx}" cy="${cy}" r="${motor ? 14 : 18}" fill="#475569" stroke="#1e293b" stroke-width="3"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="6" fill="#e2e8f0"/>`;
  s += `</g>`;
  return s;
}

function crank(bx, by, color = '#334155') {
  let s = `<g>`;
  s += `<circle cx="${bx}" cy="${by}" r="38" fill="${color}" stroke="#0f172a" stroke-width="3"/>`;
  s += `<circle cx="${bx}" cy="${by}" r="28" fill="#cbd5e1"/>`;
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 * Math.PI) / 180;
    s += `<circle cx="${(bx + 18 * Math.cos(a)).toFixed(1)}" cy="${(by + 18 * Math.sin(a)).toFixed(1)}" r="6.5" fill="${color}"/>`;
  }
  s += `<circle cx="${bx}" cy="${by}" r="8" fill="#1e293b"/>`;
  // crank arms + pedals
  s += line(bx - 8, by - 6, bx - 36, by - 46, '#475569', 11);
  s += `<rect x="${bx - 58}" y="${by - 53}" width="38" height="12" rx="4" fill="#1e293b"/>`;
  s += line(bx + 8, by + 6, bx + 38, by + 48, '#334155', 13);
  s += `<rect x="${bx + 26}" y="${by + 42}" width="42" height="14" rx="4" fill="#111827"/>`;
  s += `<rect x="${bx + 30}" y="${by + 45}" width="34" height="3" rx="1.5" fill="#94a3b8"/>`;
  s += `</g>`;
  return s;
}

function bikeSvg(cfg) {
  const {
    frame, accent = frame, bg1, bg2, ringColor, brand,
    style = 'diamond', tanWall = false, basket = false, battery = false,
    darkBg = false, width = 1200, height = 990, extraBg = '', offsetY = 45
  } = cfg;

  const R = { x: 330, y: 595 }, F = { x: 870, y: 595 };
  const BB = { x: 560, y: 625 }, ST = { x: 475, y: 390 };
  const HTt = { x: 778, y: 372 }, HTb = { x: 798, y: 448 };
  const isMtb = style === 'mtb';
  const stepThrough = style === 'step';

  const rearWheelOpts = { tanWall, disc: isMtb, motor: battery, darkBg, accent };
  const frontWheelOpts = { tanWall, knobby: isMtb, disc: isMtb, darkBg, accent };

  let backParts = '';
  let mainParts = '';

  // Background
  const bgSvg = darkBg ? `
    <rect width="${width}" height="${height}" fill="url(#heroGrad)"/>
    <circle cx="600" cy="640" r="470" fill="url(#glow)"/>
    <circle cx="600" cy="650" r="410" fill="none" stroke="#5eead4" stroke-opacity="0.18" stroke-width="2"/>
    <circle cx="600" cy="650" r="465" fill="none" stroke="#5eead4" stroke-opacity="0.1" stroke-width="1.5" stroke-dasharray="10 14"/>
    <circle cx="200" cy="160" r="3" fill="#99f6e4" opacity="0.5"/><circle cx="1020" cy="240" r="4" fill="#99f6e4" opacity="0.4"/>
    <circle cx="960" cy="140" r="2.5" fill="#fff" opacity="0.45"/><circle cx="130" cy="900" r="4" fill="#5eead4" opacity="0.3"/>
    <path d="M60 880 L380 880 M880 240 L1140 240 M80 920 L280 920" stroke="#5eead4" stroke-width="2" opacity="0.16" stroke-linecap="round"/>
  ` : `
    <rect width="1200" height="990" fill="url(#bgGrad)"/>
    <circle cx="600" cy="470" r="350" fill="#ffffff" opacity="0.62"/>
    <circle cx="600" cy="470" r="390" fill="none" stroke="${ringColor}" stroke-opacity="0.12" stroke-width="2"/>
    <circle cx="180" cy="180" r="56" fill="${ringColor}" opacity="0.05"/>
    <circle cx="1050" cy="220" r="34" fill="${ringColor}" opacity="0.06"/>
    ${extraBg}
  `;

  // Ground shadow
  const shadowSvg = `<ellipse cx="600" cy="792" rx="455" ry="24" fill="${darkBg ? '#041615' : '#0f172a'}" opacity="${darkBg ? 0.5 : 0.13}" filter="url(#blur)"/>`;

  // Far-side wheel & parts (depth)
  backParts += line(R.x + 8, R.y + 4, F.x + 8, F.y + 4, 'transparent', 0); // anchor

  // Chain + chainstay + seatstay (behind main frame)
  mainParts += line(BB.x, BB.y - 32, R.x, R.y - 15, darkBg ? '#475569' : '#475569', 5);
  mainParts += line(BB.x, BB.y + 32, R.x, R.y + 15, darkBg ? '#475569' : '#475569', 5);

  // Far chainstay & seatstay (offset slightly for 3D)
  mainParts += line(BB.x - 6, BB.y + 2, R.x + 10, R.y - 6, shade(frame, -25), 12);
  mainParts += line(ST.x - 6, ST.y + 8, R.x + 10, R.y - 6, shade(frame, -25), 10);

  // Fenders (behind fork/frame legs, over wheels)
  if (!isMtb) {
    const fenderColor = battery || style === 'step' ? '#334155' : shade(frame, -10);
    mainParts += `<path d="M 127 577 A 204 204 0 1 1 522 665" fill="none" stroke="#1e293b" stroke-width="15" stroke-linecap="round"/>`;
    mainParts += `<path d="M 127 577 A 204 204 0 1 1 522 665" fill="none" stroke="${fenderColor}" stroke-width="10" stroke-linecap="round"/>`;
    mainParts += `<path d="M 678 665 A 204 204 0 1 1 1073 577" fill="none" stroke="#1e293b" stroke-width="15" stroke-linecap="round"/>`;
    mainParts += `<path d="M 678 665 A 204 204 0 1 1 1073 577" fill="none" stroke="${fenderColor}" stroke-width="10" stroke-linecap="round"/>`;
    // fender stays
    mainParts += line(522, 665, F.x, F.y, '#64748b', 3.5);
    mainParts += line(1055, 600, F.x, F.y, '#64748b', 3.5);
    mainParts += line(150, 560, R.x, R.y, '#64748b', 3.5);
  }

  // Rear rack (above fender at y=368)
  if (!isMtb && style !== 'mtb') {
    const rackC = darkBg ? '#cbd5e1' : '#475569';
    mainParts += line(238, 372, R.x, R.y, '#64748b', 5);
    mainParts += line(415, 372, R.x, R.y, '#64748b', 5);
    mainParts += line(206, 370, 438, 370, '#1e293b', 13);
    mainParts += line(206, 370, 438, 370, rackC, 8);
    mainParts += `<rect x="192" y="358" width="15" height="24" rx="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>`;
    // small bag on rack for city bikes
    if (style === 'step' && !battery) {
      mainParts += `<path d="M235 330 L375 330 Q386 330 386 341 L386 366 L228 366 L228 341 Q228 330 235 330 Z" fill="${darkBg ? '#134e4a' : '#1e3a34'}"/>`;
      mainParts += `<rect x="228" y="348" width="158" height="5" fill="${accent}" opacity="0.9"/>`;
    }
  }

  // Chain stays & seat stays (near side)
  mainParts += line(BB.x, BB.y, R.x, R.y, shade(frame, -18), 14);
  mainParts += line(ST.x, ST.y, R.x, R.y, frame, 11);

  // Main frame
  if (stepThrough) {
    // Curved step-through Dutch frame
    mainParts += pathTube('M 560 625 C 625 525, 700 460, 795 448', frame, 22, darkBg);
    mainParts += pathTube('M 475 408 C 555 445, 665 472, 776 398', frame, 17, darkBg);
  } else {
    mainParts += tube(ST.x, ST.y, HTt.x, HTt.y, frame, 19, darkBg);
    mainParts += tube(BB.x, BB.y, HTb.x, HTb.y, frame, 23, darkBg);
  }

  // Seat tube & head tube
  mainParts += tube(BB.x, BB.y, ST.x, ST.y, frame, 20, darkBg);
  mainParts += tube(HTb.x, HTb.y, HTt.x, HTt.y, accent === frame ? shade(frame, -8) : accent, 24, darkBg);

  // Accent graphic on top/down tube for MTB & e-bike
  if (isMtb) {
    mainParts += tube(600, 389, 745, 376, accent === frame ? shade(frame, -20) : accent, 8, darkBg);
  }

  // Battery pack on downtube
  if (battery) {
    mainParts += `
      <g transform="translate(679, 536) rotate(-36.6)">
        <rect x="-104" y="-23" width="208" height="46" rx="12" fill="#0f172a" stroke="#334155" stroke-width="3"/>
        <rect x="-96" y="-18" width="192" height="10" rx="5" fill="#1e293b"/>
        <rect x="52" y="-7" width="40" height="14" rx="4" fill="#0f766e"/>
        <rect x="58" y="-4" width="7" height="8" rx="2" fill="#4ade80"/>
        <rect x="68" y="-4" width="7" height="8" rx="2" fill="#4ade80"/>
        <rect x="78" y="-4" width="7" height="8" rx="2" fill="#4ade80"/>
        <rect x="-92" y="6" width="120" height="5" rx="2.5" fill="${accent}" opacity="0.85"/>
      </g>
    `;
  }

  // Chain guard for city bikes (non electric)
  if (style === 'step' && !battery) {
    mainParts += `<path d="M 330 568 L 560 585 A 40 40 0 0 1 560 655 L 340 612 Z" fill="${shade(frame, -12)}" stroke="#1e293b" stroke-width="3"/>`;
  }

  // Fork
  if (isMtb) {
    // Suspension fork: upper silver stanchion + lower black leg
    mainParts += line(HTb.x, HTb.y, 834, 525, '#cbd5e1', 14);
    mainParts += line(HTb.x, HTb.y, 834, 525, '#f8fafc', 5);
    mainParts += line(829, 522, 839, 531, accent === frame ? '#dc2626' : accent, 18);
    mainParts += tube(836, 528, F.x, F.y, '#1e293b', 21, darkBg);
    mainParts += line(F.x - 10, F.y, F.x + 10, F.y, '#94a3b8', 12);
  } else {
    mainParts += tube(HTb.x + 3, HTb.y, F.x, F.y, accent === frame ? frame : accent, 16, darkBg);
    mainParts += tube(HTb.x - 7, HTb.y + 3, F.x - 12, F.y, shade(frame, -15), 11, darkBg);
  }

  // Seatpost & saddle
  mainParts += line(ST.x, ST.y, 458, 328, '#94a3b8', 13);
  mainParts += `<path d="M400 320 Q440 306 506 316 Q516 322 503 330 L418 333 Q398 331 400 320 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>`;
  mainParts += `<path d="M412 319 Q445 311 495 317" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>`;

  // Stem & handlebars
  mainParts += line(HTt.x, HTt.y, 756, 310, darkBg ? '#cbd5e1' : '#475569', 15);
  mainParts += line(HTt.x, HTt.y, 756, 310, darkBg ? '#f8fafc' : '#94a3b8', 6);
  if (isMtb) {
    mainParts += line(692, 302, 812, 298, '#1e293b', 12);
    mainParts += line(692, 302, 716, 301.5, '#0f172a', 19);
    mainParts += line(790, 299, 812, 298, '#0f172a', 19);
    mainParts += pathTube('M 712 306 C 740 345, 820 420, 842 560', '#1e293b', 3.5, darkBg);
    mainParts += pathTube('M 786 304 C 800 350, 835 420, 855 520', '#1e293b', 3.5, darkBg);
  } else {
    // Swept-back city handlebars
    mainParts += pathTube('M 756 310 C 748 288, 722 288, 692 298', darkBg ? '#e2e8f0' : '#64748b', 11, darkBg);
    mainParts += line(708, 293, 688, 300, '#1e293b', 18);
    // bell
    mainParts += `<circle cx="734" cy="287" r="9" fill="${darkBg ? '#fbbf24' : '#f59e0b'}" stroke="#92400e" stroke-width="2"/>`;
    mainParts += pathTube('M 700 306 C 725 360, 820 430, 845 568', '#334155', 3, darkBg);
    mainParts += `<path d="M 700 306 L 712 320" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>`;
  }

  // E-bike LCD display on handlebar
  if (battery) {
    mainParts += `
      <g transform="translate(746, 296) rotate(-8)">
        <rect x="-16" y="-28" width="34" height="26" rx="5" fill="#0f172a"/>
        <rect x="-11" y="-24" width="24" height="15" rx="3" fill="#2dd4bf"/>
        <rect x="-4" y="-3" width="8" height="14" fill="#475569"/>
      </g>
    `;
  }

  // Basket (front city basket above front fender)
  if (basket) {
    mainParts += line(792, 340, 815, 340, '#475569', 7);
    mainParts += line(885, 378, 856, 535, '#475569', 5);
    mainParts += `<path d="M 800 272 L 934 272 L 918 378 L 816 378 Z" fill="#e7caa1" stroke="#8c6239" stroke-width="4"/>`;
    // weave lines
    for (let x = 820; x <= 918; x += 16) {
      mainParts += line(x, 274, x - 5, 376, '#c89f6c', 3);
    }
    for (let y = 294; y <= 364; y += 18) {
      mainParts += line(804, y, 931, y, '#c89f6c', 3);
    }
    mainParts += `<rect x="796" y="264" width="142" height="16" rx="7" fill="#d4af7a" stroke="#8c6239" stroke-width="3"/>`;
  }

  // Brand decal on downtube / frame
  if (!stepThrough && brand) {
    mainParts += `
      <g transform="translate(662, 548) rotate(-36.6)">
        <text x="0" y="0" font-family="Arial, sans-serif" font-size="22" font-weight="800" letter-spacing="4" fill="#ffffff" text-anchor="middle" opacity="0.92">${brand.toUpperCase()}</text>
      </g>
    `;
  }

  // Crankset on top
  const crankSvg = crank(BB.x, BB.y);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1 || '#f5faf9'}"/>
      <stop offset="100%" stop-color="${bg2 || '#e2f1ee'}"/>
    </linearGradient>
    <linearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a2e2b"/>
      <stop offset="55%" stop-color="#0f766e"/>
      <stop offset="100%" stop-color="#0b3f3a"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#5eead4" stop-opacity="0.35"/>
      <stop offset="60%" stop-color="#2dd4bf" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#0f766e" stop-opacity="0"/>
    </radialGradient>
    <filter id="blur" x="-20%" y="-50%" width="140%" height="200%">
      <feGaussianBlur stdDeviation="12"/>
    </filter>
  </defs>
  ${bgSvg}
  ${shadowSvg}
  <g transform="translate(0, ${offsetY})">
    ${wheel(R.x, R.y, 178, rearWheelOpts)}
    ${wheel(F.x, F.y, 178, frontWheelOpts)}
    ${mainParts}
    ${crankSvg}
  </g>
</svg>`;
  return svg;
}

function eScooterSvg(cfg) {
  const { body, bodyStroke, accent, bg1, bg2, ringColor } = cfg;
  const R = { x: 305, y: 662 }, F = { x: 892, y: 662 };
  let s = '';
  // Rear wheel + front wheel
  s += wheel(R.x, R.y, 96, { darkBg: false, accent });
  s += wheel(F.x, F.y, 96, { darkBg: false, accent });

  // Fenders (rear + front)
  s += `<path d="M 178 650 A 130 130 0 0 1 412 568" fill="none" stroke="${bodyStroke}" stroke-width="24" stroke-linecap="round"/>`;
  s += `<path d="M 178 650 A 130 130 0 0 1 412 568" fill="none" stroke="${body}" stroke-width="16" stroke-linecap="round"/>`;
  // Tail light
  s += `<rect x="164" y="632" width="22" height="28" rx="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="3"/>`;

  // Front fork
  s += tube(872, 625, F.x, F.y, bodyStroke, 22);
  s += line(F.x - 16, F.y, F.x + 16, F.y, '#64748b', 10);

  // Deck
  s += `<path d="M 272 628 L 828 628 L 876 604 L 882 648 L 836 672 L 272 672 Q 250 672 250 650 Q 250 628 272 628 Z" fill="${body}" stroke="${bodyStroke}" stroke-width="4" stroke-linejoin="round"/>`;
  // Grip tape top
  s += `<path d="M 278 632 L 824 632 L 866 612 L 860 628 L 820 644 L 278 644 Z" fill="#1e293b"/>`;
  // Side accent strip + reflective stripe
  s += `<rect x="282" y="655" width="520" height="7" rx="3.5" fill="${accent}"/>`;
  for (let x = 315; x <= 790; x += 48) {
    s += `<rect x="${x}" y="633" width="22" height="5" rx="2" fill="#334155"/>`;
  }

  // Stem (steering column)
  s += tube(875, 620, 792, 222, body, 26, false);
  // Dark cable along stem
  s += `<path d="M 862 620 C 840 480, 812 350, 780 232" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>`;

  // Folding latch mechanism
  s += `<rect x="846" y="574" width="42" height="58" rx="10" transform="rotate(-10 867 603)" fill="#1e293b"/>`;
  s += `<rect x="868" y="580" width="34" height="11" rx="5" transform="rotate(-28 868 580)" fill="${accent === body ? '#ef4444' : accent}"/>`;

  // Handlebar
  s += line(684, 222, 904, 222, '#1e293b', 14);
  s += line(684, 222, 724, 222, '#0f172a', 23);
  s += line(864, 222, 904, 222, '#0f172a', 23);
  // Grips texture
  for (let x = 688; x < 720; x += 7) s += line(x, 213, x, 231, '#334155', 2);
  for (let x = 870; x < 900; x += 7) s += line(x, 213, x, 231, '#334155', 2);
  // Brake lever
  s += pathTube('M 726 228 L 748 248', '#94a3b8', 6);

  // LCD display
  s += `<g transform="translate(788, 212) rotate(-4)">
    <rect x="-26" y="-28" width="52" height="38" rx="8" fill="#0f172a" stroke="#334155" stroke-width="3"/>
    <rect x="-19" y="-21" width="38" height="24" rx="4" fill="#0d9488"/>
    <rect x="-14" y="-15" width="7" height="12" rx="1.5" fill="#ecfdf5"/>
    <rect x="-4" y="-15" width="7" height="12" rx="1.5" fill="#ecfdf5"/>
    <rect x="6" y="-15" width="7" height="12" rx="1.5" fill="#ecfdf5"/>
  </g>`;

  // Headlight + light beam
  s += `<polygon points="822,252 1040,210 1040,340 822,274" fill="url(#beam)" opacity="0.55"/>`;
  s += `<ellipse cx="814" cy="264" rx="10" ry="14" transform="rotate(12 814 264)" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>`;

  // Subtle front reflector on stem
  s += `<rect x="822" y="392" width="12" height="42" rx="5" transform="rotate(12 828 412)" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>`;

  return scooterWrap(bg1, bg2, ringColor, s, '#0f172a');
}

function kickScooterSvg(cfg) {
  const { body, accent, bg1, bg2, ringColor } = cfg;
  const R = { x: 320, y: 704 }, F = { x: 880, y: 704 };
  let s = '';
  s += wheel(R.x, R.y, 58, { accent });
  s += wheel(F.x, F.y, 58, { accent });

  // Rear foot brake fender
  s += `<path d="M 248 700 A 82 82 0 0 1 392 652" fill="none" stroke="#b91c1c" stroke-width="18" stroke-linecap="round"/>`;
  s += `<path d="M 248 700 A 82 82 0 0 1 392 652" fill="none" stroke="${body}" stroke-width="12" stroke-linecap="round"/>`;

  // Stem & front fork
  s += line(880, 690, F.x, F.y, '#475569', 14);
  s += tube(876, 688, 816, 258, '#cbd5e1', 17);
  s += line(874, 686, 817, 266, '#f8fafc', 5);

  // Deck (thin kick scooter board)
  s += `<rect x="292" y="682" width="580" height="20" rx="10" fill="${body}" stroke="#b91c1c" stroke-width="3"/>`;
  s += `<rect x="306" y="684" width="540" height="8" rx="4" fill="#1e293b"/>`;

  // Height collar + quick release
  s += `<circle cx="852" cy="468" r="16" fill="${body}" stroke="#b91c1c" stroke-width="3"/>`;
  s += `<circle cx="852" cy="468" r="5" fill="#475569"/>`;

  // Simple T-bar
  s += line(724, 258, 908, 258, '#94a3b8', 13);
  s += line(724, 258, 758, 258, '#1e293b', 21);
  s += line(874, 258, 908, 258, '#1e293b', 21);
  // Red handlebar accent ring
  s += `<rect x="812" y="246" width="12" height="24" rx="4" fill="${accent}"/>`;

  return scooterWrap(bg1, bg2, ringColor, s, '#0f172a', 690);
}

function scooterWrap(bg1, bg2, ringColor, bodyContent, shadowColor, groundY = 784) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 990" width="1200" height="990">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
    </linearGradient>
    <filter id="blur" x="-20%" y="-50%" width="140%" height="200%">
      <feGaussianBlur stdDeviation="12"/>
    </filter>
  </defs>
  <rect width="1200" height="990" fill="url(#bgGrad)"/>
  <circle cx="600" cy="480" r="350" fill="#ffffff" opacity="0.65"/>
  <circle cx="600" cy="480" r="390" fill="none" stroke="${ringColor}" stroke-opacity="0.12" stroke-width="2"/>
  <circle cx="1020" cy="190" r="48" fill="${ringColor}" opacity="0.06"/>
  <circle cx="170" cy="220" r="30" fill="${ringColor}" opacity="0.07"/>
  <ellipse cx="595" cy="${groundY + 12}" rx="420" ry="22" fill="${shadowColor}" opacity="0.14" filter="url(#blur)"/>
  <g transform="translate(0, 20)">
    ${bodyContent}
  </g>
</svg>`;
}

function fallbackSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
  <rect width="1200" height="900" fill="#eef7f5"/>
  <circle cx="600" cy="440" r="230" fill="#ffffff"/>
  <g stroke="#0f766e" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="470" cy="490" r="80"/>
    <circle cx="740" cy="490" r="80"/>
    <path d="M470 490 L580 350 L655 490 L470 490 M580 350 L715 355 L740 490"/>
    <path d="M655 490 L580 350"/>
    <path d="M560 335 L600 335" stroke-width="12"/>
  </g>
  <text x="600" y="700" text-anchor="middle" font-family="Tahoma, sans-serif" font-size="36" font-weight="bold" fill="#0f766e">BikeStore</text>
</svg>`;
}

function faviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#0f766e"/>
  <g stroke="#ffffff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="18" cy="40" r="11"/>
    <circle cx="47" cy="40" r="11"/>
    <path d="M18 40 L29 24 L36 40 L18 40 M29 24 L42 24 L47 40 M36 40 L29 24"/>
    <path d="M26 20 L34 20"/>
  </g>
</svg>`;
}

const products = {
  'aria-city.svg': bikeSvg({
    frame: '#0f766e', accent: '#0d9488', bg1: '#f1faf7', bg2: '#d9f0e7', ringColor: '#0f766e',
    brand: 'Aria', style: 'step', tanWall: true
  }),
  'venice-city.svg': bikeSvg({
    frame: '#d4b483', accent: '#c49f68', bg1: '#fdfaf3', bg2: '#f4e9d3', ringColor: '#b45309',
    brand: 'Venice', style: 'diamond', tanWall: true
  }),
  'falcon-mtb.svg': bikeSvg({
    frame: '#1f2937', accent: '#dc2626', bg1: '#f8f9fb', bg2: '#e7ecf3', ringColor: '#dc2626',
    brand: 'Falcon', style: 'mtb'
  }),
  'rock-mtb.svg': bikeSvg({
    frame: '#2563eb', accent: '#1d4ed8', bg1: '#f2f7ff', bg2: '#dfeaff', ringColor: '#2563eb',
    brand: 'Rock', style: 'mtb'
  }),
  'volt-ebike.svg': bikeSvg({
    frame: '#64748b', accent: '#0f766e', bg1: '#f5f7fa', bg2: '#e3e9f1', ringColor: '#0f766e',
    brand: 'Volt', style: 'diamond', battery: true
  }),
  'cityplus-ebike.svg': bikeSvg({
    frame: '#38bdf8', accent: '#0284c7', bg1: '#f0f9ff', bg2: '#d9f0ff', ringColor: '#0284c7',
    brand: 'CityPlus', style: 'step', battery: true, basket: true
  }),
  'smart-scooter.svg': eScooterSvg({
    body: '#273449', bodyStroke: '#0f172a', accent: '#0f766e', bg1: '#f3f6f9', bg2: '#e2e9f0', ringColor: '#0f766e'
  }),
  'pro-scooter.svg': eScooterSvg({
    body: '#f1f5f9', bodyStroke: '#64748b', accent: '#0f766e', bg1: '#eefaf8', bg2: '#d3f0ea', ringColor: '#0d9488'
  }),
  'mini-scooter.svg': kickScooterSvg({
    body: '#ef4444', accent: '#dc2626', bg1: '#fff5f5', bg2: '#ffe2e2', ringColor: '#ef4444'
  })
};

for (const [name, content] of Object.entries(products)) {
  fs.writeFileSync(path.join(outRoot, 'images/products', name), content, 'utf8');
}

// Hero banner (1200x1160) using mint carbon bike on rich teal backdrop
const heroSvg = bikeSvg({
  frame: '#2dd4bf', accent: '#0f766e', brand: 'BikeStore', style: 'mtb',
  darkBg: true, width: 1200, height: 1160, offsetY: 185
});
fs.writeFileSync(path.join(outRoot, 'images/hero-bike.svg'), heroSvg, 'utf8');
fs.writeFileSync(path.join(outRoot, 'images/fallback.svg'), fallbackSvg(), 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/favicon.svg'), faviconSvg(), 'utf8');

console.log('Generated', Object.keys(products).length, 'product SVGs + hero + fallback + favicon.');
