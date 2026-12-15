#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const srcDir = path.join(projectRoot, 'src');
const dataDir = path.join(srcDir, 'data');
const componentsDir = path.join(srcDir, 'components');
const mediaDir = path.join(projectRoot, 'public', 'media');

const warnOnlyMedia = process.argv.includes('--warn-media');
const MIN_MEDIA_BYTES = 10 * 1024;
const MAX_EYEBROWS = 4;
const TARGET_EYEBROWS = 3;

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, exts));
    } else if (entry.isFile()) {
      if (!exts || exts.some((ext) => entry.name.endsWith(ext))) {
        results.push(fullPath);
      }
    }
  }
  return results.sort();
}

function rel(filePath) {
  return path.relative(projectRoot, filePath);
}

/**
 * Replaces JS/TS single-line and block comments with spaces while preserving
 * string literals and line numbers so copy checks target rendered/data content.
 */
function stripCommentsPreserveLines(source) {
  const tokenRegex =
    /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\/\/[^\n]*|\/\*[\s\S]*?\*\//g;
  return source.replace(tokenRegex, (match) => {
    if (match.startsWith('//') || match.startsWith('/*')) {
      return match.replace(/[^\n]/g, ' ');
    }
    return match;
  });
}

function getLineNumber(text, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

const codeErrors = [];
const mediaErrors = [];
const warnings = [];

// 1. Check for em-dashes (—) in src/data/ and src/components/
const copyFiles = [
  ...walkFiles(dataDir, ['.ts', '.tsx']),
  ...walkFiles(componentsDir, ['.ts', '.tsx']),
];

const emDashHits = [];
for (const filePath of copyFiles) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const stripped = stripCommentsPreserveLines(raw);
  const lines = stripped.split('\n');
  lines.forEach((line, idx) => {
    if (line.includes('\u2014')) {
      emDashHits.push(`${rel(filePath)}:${idx + 1}: ${line.trim()}`);
    }
  });
}

if (emDashHits.length > 0) {
  codeErrors.push(
    `Em-dash (\u2014) found in copy (${emDashHits.length}):\n  - ${emDashHits.join('\n  - ')}`,
  );
}

// 2. Count uppercase + tracking- eyebrow instances across src/components/
const componentFiles = walkFiles(componentsDir, ['.ts', '.tsx']);
const eyebrowHits = [];
const classAttrRegex = /className\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\}|\{([\s\S]*?)\})/g;

for (const filePath of componentFiles) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const stripped = stripCommentsPreserveLines(raw);
  for (const match of stripped.matchAll(classAttrRegex)) {
    const classValue = match[1] ?? match[2] ?? match[3] ?? match[4] ?? '';
    if (/\buppercase\b/.test(classValue) && /\btracking-[a-zA-Z0-9[\]._-]+/.test(classValue)) {
      const line = getLineNumber(stripped, match.index ?? 0);
      eyebrowHits.push(`${rel(filePath)}:${line}`);
    }
  }
}

if (eyebrowHits.length > MAX_EYEBROWS) {
  codeErrors.push(
    `Too many uppercase + tracking- eyebrow instances: ${eyebrowHits.length} (max ${MAX_EYEBROWS}, target <= ${TARGET_EYEBROWS}):\n  - ${eyebrowHits.join('\n  - ')}`,
  );
} else if (eyebrowHits.length > TARGET_EYEBROWS) {
  warnings.push(
    `Eyebrow count is ${eyebrowHits.length} (passes max <= ${MAX_EYEBROWS}, target is <= ${TARGET_EYEBROWS}): ${eyebrowHits.join(', ')}`,
  );
}

// 3. Verify zero lucide-react imports and zero h-screen classes across src/
const allSrcFiles = walkFiles(srcDir, ['.ts', '.tsx', '.css', '.js', '.jsx']);
const lucideHits = [];
const hScreenHits = [];

for (const filePath of allSrcFiles) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const stripped = stripCommentsPreserveLines(raw);
  const lines = stripped.split('\n');
  lines.forEach((line, idx) => {
    if (/(?:from\s+['"]lucide-react['"]|require\(\s*['"]lucide-react['"]\s*\)|import\s+['"]lucide-react['"])/.test(line)) {
      lucideHits.push(`${rel(filePath)}:${idx + 1}: ${line.trim()}`);
    }
    if (/(?<![\w-])h-screen(?![\w-])/.test(line)) {
      hScreenHits.push(`${rel(filePath)}:${idx + 1}: ${line.trim()}`);
    }
  });
}

if (lucideHits.length > 0) {
  codeErrors.push(`Forbidden lucide-react import(s) found:\n  - ${lucideHits.join('\n  - ')}`);
}
if (hScreenHits.length > 0) {
  codeErrors.push(`Forbidden h-screen class(es) found:\n  - ${hScreenHits.join('\n  - ')}`);
}

// 4. Verify every ./media/*.jpg (or /media/*.jpg) referenced in src/ exists in public/media/ and is > 10KB
const mediaRefMap = new Map();
const mediaRegex = /(?:\.)?\/media\/([a-zA-Z0-9._-]+\.jpg)\b/g;

for (const filePath of allSrcFiles) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const stripped = stripCommentsPreserveLines(raw);
  for (const match of stripped.matchAll(mediaRegex)) {
    const filename = match[1];
    if (!mediaRefMap.has(filename)) {
      mediaRefMap.set(filename, new Set());
    }
    mediaRefMap.get(filename).add(rel(filePath));
  }
}

const referencedMedia = [...mediaRefMap.keys()].sort();
let mediaOkCount = 0;

for (const filename of referencedMedia) {
  const diskPath = path.join(mediaDir, filename);
  const refs = [...mediaRefMap.get(filename)].join(', ');
  if (!fs.existsSync(diskPath)) {
    mediaErrors.push(`Missing media file: public/media/${filename} (referenced in ${refs})`);
    continue;
  }
  const stat = fs.statSync(diskPath);
  if (stat.size <= MIN_MEDIA_BYTES) {
    mediaErrors.push(
      `Media file too small (<= 10KB): public/media/${filename} is ${stat.size} bytes (referenced in ${refs})`,
    );
    continue;
  }
  mediaOkCount += 1;
}

// 5. Verify zero case-insensitive "wiseld" strings remain in src/ or index.html
const brandScanFiles = [...allSrcFiles, path.join(projectRoot, 'index.html')].filter((f) =>
  fs.existsSync(f),
);
const legacyBrandHits = [];

for (const filePath of brandScanFiles) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const lines = raw.split('\n');
  lines.forEach((line, idx) => {
    if (/wiseld/i.test(line)) {
      legacyBrandHits.push(`${rel(filePath)}:${idx + 1}: ${line.trim()}`);
    }
  });
}

if (legacyBrandHits.length > 0) {
  codeErrors.push(
    `Legacy "wiseld" reference(s) found (${legacyBrandHits.length}):\n  - ${legacyBrandHits.join('\n  - ')}`,
  );
}

// Print structured report
console.log('=== KORVA Preflight Check ===');
console.log(`- Em-dash check (${copyFiles.length} files in src/data & src/components): ${emDashHits.length === 0 ? 'PASS (0 found)' : `FAIL (${emDashHits.length} found)`}`);
console.log(`- Eyebrow uppercase+tracking check (${componentFiles.length} components): ${eyebrowHits.length}/${MAX_EYEBROWS} (target <= ${TARGET_EYEBROWS})${eyebrowHits.length > 0 ? ` [${eyebrowHits.join(', ')}]` : ''}`);
console.log(`- lucide-react import check: ${lucideHits.length === 0 ? 'PASS (0 found)' : `FAIL (${lucideHits.length} found)`}`);
console.log(`- h-screen class check: ${hScreenHits.length === 0 ? 'PASS (0 found)' : `FAIL (${hScreenHits.length} found)`}`);
console.log(`- Legacy brand ("wiseld") check (${brandScanFiles.length} files): ${legacyBrandHits.length === 0 ? 'PASS (0 found)' : `FAIL (${legacyBrandHits.length} found)`}`);
console.log(`- Referenced ./media/*.jpg check: ${mediaOkCount}/${referencedMedia.length} present & > 10KB`);

if (warnings.length > 0) {
  console.warn('\nWarnings:');
  for (const w of warnings) {
    console.warn(`  [WARN] ${w}`);
  }
}

if (mediaErrors.length > 0) {
  const header = warnOnlyMedia ? '\nMedia Warnings (--warn-media):' : '\nMedia Failures:';
  console[warnOnlyMedia ? 'warn' : 'error'](header);
  for (const err of mediaErrors) {
    console[warnOnlyMedia ? 'warn' : 'error'](`  ${warnOnlyMedia ? '[WARN]' : '[FAIL]'} ${err}`);
  }
}

if (codeErrors.length > 0) {
  console.error('\nCode Failures:');
  for (const err of codeErrors) {
    console.error(`  [FAIL] ${err}`);
  }
}

const hasFatalErrors = codeErrors.length > 0 || (!warnOnlyMedia && mediaErrors.length > 0);
if (hasFatalErrors) {
  console.error('\nPreflight check FAILED.');
  process.exit(1);
}

console.log('\nPreflight check PASSED.');
