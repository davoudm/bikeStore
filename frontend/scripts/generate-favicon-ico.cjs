const fs = require('fs');
const path = require('path');

// 32x32 32-bit BMP-in-ICO generator (no external dependencies)
const W = 32, H = 32;
const pixels = Buffer.alloc(W * H * 4, 0); // BGRA

function setPx(x, y, r, g, b, a = 255) {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  // ICO stores bottom-up rows
  const row = H - 1 - y;
  const idx = (row * W + x) * 4;
  pixels[idx] = b; pixels[idx + 1] = g; pixels[idx + 2] = r; pixels[idx + 3] = a;
}

function dist(x, y, cx, cy) { return Math.hypot(x - cx, y - cy); }
function segDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    // Rounded square teal background (radius 7)
    const rx = Math.min(Math.max(x, 7), W - 8), ry = Math.min(Math.max(y, 7), H - 8);
    if (Math.hypot(x - rx, y - ry) > 7) continue;
    setPx(x, y, 15, 118, 110); // #0f766e
  }
}

// Draw white bicycle
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const w1 = Math.abs(dist(x, y, 9, 21) - 5.5) < 1.5;
    const w2 = Math.abs(dist(x, y, 23, 21) - 5.5) < 1.5;
    const f1 = segDist(x, y, 9, 21, 15, 11) < 1.2;
    const f2 = segDist(x, y, 15, 11, 18, 21) < 1.2;
    const f3 = segDist(x, y, 18, 21, 9, 21) < 1.2;
    const f4 = segDist(x, y, 15, 11, 21, 11) < 1.2;
    const f5 = segDist(x, y, 21, 11, 23, 21) < 1.2;
    const f6 = segDist(x, y, 18, 21, 21, 11) < 1.2;
    const saddle = segDist(x, y, 12, 9, 17, 9) < 1.3;
    const bar = segDist(x, y, 19, 7, 23, 7) < 1.3;
    if (w1 || w2 || f1 || f2 || f3 || f4 || f5 || f6 || saddle || bar) setPx(x, y, 255, 255, 255, 255);
  }
}

const andMask = Buffer.alloc(W * 4, 0); // 32 rows * 4 bytes (padded to 4-byte boundary)
const header = Buffer.alloc(40);
header.writeUInt32LE(40, 0);
header.writeInt32LE(W, 4);
header.writeInt32LE(H * 2, 8);
header.writeUInt16LE(1, 12);
header.writeUInt16LE(32, 14);
header.writeUInt32LE(0, 16);
header.writeUInt32LE(pixels.length + andMask.length, 20);

const imageData = Buffer.concat([header, pixels, andMask]);

const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);

const entry = Buffer.alloc(16);
entry.writeUInt8(W, 0);
entry.writeUInt8(H, 1);
entry.writeUInt8(0, 2);
entry.writeUInt8(0, 3);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(imageData.length, 8);
entry.writeUInt32LE(22, 12);

const out = path.resolve(__dirname, '../src/favicon.ico');
fs.writeFileSync(out, Buffer.concat([icoHeader, entry, imageData]));
console.log('Wrote favicon.ico:', out, 'size:', fs.statSync(out).size);
