// Simple script to create placeholder PNG icons
// These are minimal valid PNG files with a book icon representation

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const iconsDir = join(__dirname, '..', 'public', 'icons');

if (!existsSync(iconsDir)) {
  mkdirSync(iconsDir, { recursive: true });
}

// Minimal valid PNG files (solid green squares as placeholders)
// These are base64 encoded PNG images

// 16x16 green square PNG
const icon16 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAKklEQVQ4T2NkYGD4z0ABYBw1gGE0DBiHQxgwDvkwYBwOYcA47MOAcSiEAQBSzgn/d8ANqgAAAABJRU5ErkJggg==',
  'base64'
);

// 48x48 green square PNG
const icon48 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAPklEQVRoQ+3QMQEAAAgDoC251z9OAbg1IALvGtlCsC1ACxYsWLBgwYIFCxYsWLBgwYIFCxYsWLBgwYKFvyxcAUQGMEB4nJgAAAAASUVORK5CYII=',
  'base64'
);

// 128x128 green square PNG
const icon128 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAV0lEQVR42u3BAQ0AAADCoPdPbQ43oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8G0nAAABn5SpwAAAAABJRU5ErkJggg==',
  'base64'
);

writeFileSync(join(iconsDir, 'icon16.png'), icon16);
writeFileSync(join(iconsDir, 'icon48.png'), icon48);
writeFileSync(join(iconsDir, 'icon128.png'), icon128);

console.log('Icons generated in public/icons/');
console.log('Note: These are placeholder icons. Replace with custom icons for production.');
