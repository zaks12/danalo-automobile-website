const sharp = require('sharp');
const fs = require('fs');

const W = 1200;
const H = 630;
const FOREST = '#1D3329';
const FOREST_DEEP = '#0F1F17';
const IVORY = '#F3EDE0';
const BRONZE = '#BE9665';

const svg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${FOREST_DEEP}"/>
      <stop offset="1" stop-color="${FOREST}"/>
    </linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${FOREST_DEEP}" stop-opacity="1"/>
      <stop offset="0.55" stop-color="${FOREST_DEEP}" stop-opacity="0.82"/>
      <stop offset="1" stop-color="${FOREST_DEEP}" stop-opacity="0.35"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>

  <!-- Automotive visual, right side -->
  <g clip-path="url(#carClip)">
  </g>

  <!-- Left content panel -->
  <rect width="${W}" height="${H}" fill="url(#fade)"/>

  <!-- Bronze rule + monogram -->
  <circle cx="110" cy="140" r="44" fill="none" stroke="${BRONZE}" stroke-width="2"/>
  <text x="110" y="157" font-family="DejaVu Serif, Georgia, serif" font-size="46" font-weight="bold" fill="${IVORY}" text-anchor="middle">D</text>

  <text x="72" y="272" font-family="DejaVu Serif, Georgia, serif" font-size="64" font-weight="bold" fill="${IVORY}">Dan'alo</text>
  <text x="73" y="318" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" font-weight="bold" letter-spacing="7" fill="${BRONZE}">AUTOMOBILE LTD.</text>

  <rect x="75" y="368" width="90" height="3" fill="${BRONZE}"/>

  <text x="72" y="438" font-family="DejaVu Serif, Georgia, serif" font-size="30" font-style="italic" fill="${IVORY}" opacity="0.92">Your comfort is our commitment!</text>

  <text x="73" y="540" font-family="DejaVu Sans, Arial, sans-serif" font-size="19" letter-spacing="4" fill="${IVORY}" opacity="0.65">KATAMPE • KUBWA EXPRESS ROAD • ABUJA</text>

  <!-- Bottom bronze strip -->
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="${BRONZE}"/>
</svg>
`);

const textOverlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="110" cy="140" r="44" fill="none" stroke="${BRONZE}" stroke-width="2"/>
  <text x="110" y="157" font-family="DejaVu Serif, Georgia, serif" font-size="46" font-weight="bold" fill="${IVORY}" text-anchor="middle">D</text>
  <text x="72" y="272" font-family="DejaVu Serif, Georgia, serif" font-size="64" font-weight="bold" fill="${IVORY}">Dan'alo</text>
  <text x="73" y="318" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" font-weight="bold" letter-spacing="7" fill="${BRONZE}">AUTOMOBILE LTD.</text>
  <rect x="75" y="368" width="90" height="3" fill="${BRONZE}"/>
  <text x="72" y="438" font-family="DejaVu Serif, Georgia, serif" font-size="30" font-style="italic" fill="${IVORY}" opacity="0.95">Your comfort is our commitment!</text>
  <text x="73" y="540" font-family="DejaVu Sans, Arial, sans-serif" font-size="19" letter-spacing="4" fill="${IVORY}" opacity="0.78">KATAMPE • KUBWA EXPRESS ROAD • ABUJA</text>
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="${BRONZE}"/>
</svg>`);

async function main() {
  // Car photo, positioned right with a soft left fade into the green
  const car = await sharp('/tmp/car.jpg')
    .resize(700, H, { fit: 'cover' })
    .modulate({ brightness: 0.75, saturation: 0.7 })
    .toBuffer();

  await sharp(svg)
    .composite([
      { input: car, left: W - 700, top: 0 },
      // re-apply the left-to-right green fade above the car
      { input: Buffer.from(
        `<svg width="${W}" height="${H}">
           <defs>
             <linearGradient id="fade2" x1="0" y1="0" x2="1" y2="0">
               <stop offset="0" stop-color="${FOREST_DEEP}" stop-opacity="1"/>
               <stop offset="0.45" stop-color="${FOREST_DEEP}" stop-opacity="0.85"/>
               <stop offset="1" stop-color="${FOREST_DEEP}" stop-opacity="0.25"/>
             </linearGradient>
           </defs>
           <rect width="${W}" height="${H}" fill="url(#fade2)"/>
         </svg>`), left: 0, top: 0 },
      { input: textOverlay, left: 0, top: 0 }
    ])
    .jpeg({ quality: 88 })
    .toFile('public/images/danalo-social-preview.jpg');

  const meta = await sharp('public/images/danalo-social-preview.jpg').metadata();
  console.log('OK', meta.width, 'x', meta.height, fs.statSync('public/images/danalo-social-preview.jpg').size, 'bytes');
}

main().catch((e) => { console.error(e); process.exit(1); });
