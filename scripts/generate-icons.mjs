import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const ICONS_DIR = path.join(PUBLIC_DIR, 'icons');

/**
 * Core Acadiana Visuals emblem:
 * Deep Bayou Slate (#0F171A) canvas with Cypress Gold (#C88A2B) camera viewfinder
 * brackets, stylized Acadiana architectural/cypress horizon crest, and Marsh Sage (#2E5A4C) river contour.
 */
function buildBrandSvg({ maskable = false } = {}) {
  // Maskable icons need generous safe-zone padding (>= 20% inset) so circular/squircle masks never clip.
  const transform = maskable
    ? 'translate(82, 82) scale(0.68)'
    : 'translate(0, 0) scale(1)';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="${maskable ? 0 : 104}" fill="#0F171A" />
  <g transform="${transform}">
    <!-- Subtle inner border frame -->
    <rect x="38" y="38" width="436" height="436" rx="72" fill="none" stroke="#1E3036" stroke-width="4" />

    <!-- Viewfinder corner brackets in Cypress Gold -->
    <path d="M96 156 V108 C96 101.4 101.4 96 108 96 H156" fill="none" stroke="#C88A2B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M356 96 H404 C410.6 96 416 101.4 416 108 V156" fill="none" stroke="#C88A2B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M96 356 V404 C96 410.6 101.4 416 108 416 H156" fill="none" stroke="#C88A2B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M356 416 H404 C410.6 416 416 410.6 416 404 V356" fill="none" stroke="#C88A2B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Marsh Sage bayou horizon contour -->
    <path d="M116 336 C172 308, 224 354, 280 326 C332 300, 368 322, 396 334" fill="none" stroke="#2E5A4C" stroke-width="16" stroke-linecap="round" />

    <!-- Architectural / Civic A-frame & lens aperture crest -->
    <path d="M174 304 L256 138 L338 304" fill="none" stroke="#F6F4EF" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M206 254 H306" fill="none" stroke="#C88A2B" stroke-width="18" stroke-linecap="round" />

    <!-- Focal aperture dot -->
    <circle cx="256" cy="204" r="16" fill="#C88A2B" />
  </g>
</svg>
`;
}

/**
 * Packs multiple PNG buffers into a single valid multi-resolution .ico file.
 * Modern Windows, macOS, and all browsers support PNG-compressed ICO entries.
 */
function buildIcoFromPngs(entries) {
  const count = entries.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + count * dirEntrySize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type: 1 = ICO
  header.writeUInt16LE(count, 4);

  const dirBuffers = [];
  const dataBuffers = [];

  for (const { size, buffer } of entries) {
    const dir = Buffer.alloc(dirEntrySize);
    dir.writeUInt8(size >= 256 ? 0 : size, 0); // Width
    dir.writeUInt8(size >= 256 ? 0 : size, 1); // Height
    dir.writeUInt8(0, 2); // Color palette
    dir.writeUInt8(0, 3); // Reserved
    dir.writeUInt16LE(1, 4); // Color planes
    dir.writeUInt16LE(32, 6); // Bits per pixel
    dir.writeUInt32LE(buffer.length, 8); // Size of image data
    dir.writeUInt32LE(offset, 12); // Offset in file
    dirBuffers.push(dir);
    dataBuffers.push(buffer);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirBuffers, ...dataBuffers]);
}

async function main() {
  await fs.mkdir(ICONS_DIR, { recursive: true });

  const standardSvg = buildBrandSvg({ maskable: false });
  const maskableSvg = buildBrandSvg({ maskable: true });

  // Write crisp vector favicon.svg
  await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.svg'), standardSvg, 'utf8');

  // Generate standard PNG icons
  const standardSizes = [
    { size: 16, file: 'icon-16x16.png', opaque: false },
    { size: 32, file: 'icon-32x32.png', opaque: false },
    { size: 180, file: 'apple-touch-icon.png', opaque: true },
    { size: 192, file: 'icon-192x192.png', opaque: false },
    { size: 512, file: 'icon-512x512.png', opaque: false },
  ];

  const icoEntries = [];

  for (const item of standardSizes) {
    const svgSource = item.opaque ? buildBrandSvg({ maskable: true }) : standardSvg;
    let pipeline = sharp(Buffer.from(svgSource)).resize(item.size, item.size);

    if (item.opaque) {
      // Apple Touch Icons must be opaque with no alpha transparency
      pipeline = pipeline.flatten({ background: '#0F171A' });
    }

    const buffer = await pipeline.png({ compressionLevel: 9 }).toBuffer();
    await fs.writeFile(path.join(ICONS_DIR, item.file), buffer);

    if (item.size === 16 || item.size === 32) {
      icoEntries.push({ size: item.size, buffer });
    }
  }

  // Generate maskable 512x512 PNG (opaque background + safe-zone padding)
  const maskableBuffer = await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .flatten({ background: '#0F171A' })
    .png({ compressionLevel: 9 })
    .toBuffer();
  await fs.writeFile(path.join(ICONS_DIR, 'icon-maskable-512x512.png'), maskableBuffer);

  // Generate multi-size favicon.ico
  const icoBuffer = buildIcoFromPngs(icoEntries);
  await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer);

  console.log('Generated all Acadiana Visuals PWA icons and favicons successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
