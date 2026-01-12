import * as esbuild from 'esbuild';
import { copyFileSync, mkdirSync, existsSync, readdirSync } from 'fs';
import { join, dirname } from 'path';

const isWatch = process.argv.includes('--watch');
const isProd = process.argv.includes('--prod');

// Ensure dist directories exist
const dirs = ['dist', 'dist/popup', 'dist/styles', 'dist/icons', 'dist/background', 'dist/content'];
for (const dir of dirs) {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

// Copy static files
const filesToCopy = [
  { from: 'src/manifest.json', to: 'dist/manifest.json' },
  { from: 'src/popup/popup.html', to: 'dist/popup/popup.html' },
  { from: 'src/popup/popup.css', to: 'dist/popup/popup.css' },
  { from: 'src/styles/badge.css', to: 'dist/styles/badge.css' },
];

for (const { from, to } of filesToCopy) {
  if (existsSync(from)) {
    copyFileSync(from, to);
    console.log(`Copied ${from} -> ${to}`);
  }
}

// Copy icons
const iconsDir = 'public/icons';
if (existsSync(iconsDir)) {
  const icons = readdirSync(iconsDir);
  for (const icon of icons) {
    copyFileSync(join(iconsDir, icon), join('dist/icons', icon));
    console.log(`Copied ${join(iconsDir, icon)} -> dist/icons/${icon}`);
  }
}

const buildOptions = {
  entryPoints: [
    'src/background/service-worker.ts',
    'src/content/content-script.ts',
    'src/popup/popup.ts',
  ],
  bundle: true,
  outdir: 'dist',
  format: 'esm',
  target: 'chrome100',
  minify: isProd,
  sourcemap: !isProd,
};

if (isWatch) {
  const ctx = await esbuild.context(buildOptions);
  await ctx.watch();
  console.log('Watching for changes...');
} else {
  await esbuild.build(buildOptions);
  console.log('Build complete!');
}
