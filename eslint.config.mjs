import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import globals from 'globals';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

function extractTopLevelSymbols(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const text = fs.readFileSync(filePath, 'utf8');
  const symbols = [];
  const declRe = /^(?:async\s+)?(?:function|const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)/gm;
  let match;
  while ((match = declRe.exec(text)) !== null) {
    symbols.push(match[1]);
  }
  const windowAssignRe = /^window\.([A-Za-z_$][A-Za-z0-9_$]*)\s*=/gm;
  while ((match = windowAssignRe.exec(text)) !== null) {
    symbols.push(match[1]);
  }
  return symbols;
}

const manifestFiles = [
  path.join(ROOT_DIR, 'data/manifest.js'),
  path.join(ROOT_DIR, 'data/enthusiast-manifest.js')
];
const manifestGlobals = {};
for (const mf of manifestFiles) {
  for (const sym of extractTopLevelSymbols(mf)) {
    manifestGlobals[sym] = 'readonly';
  }
}

const jsDir = path.join(ROOT_DIR, 'js');
const jsFiles = fs.existsSync(jsDir)
  ? fs.readdirSync(jsDir).filter((f) => f.endsWith('.js')).sort()
  : [];

const symbolsByJsFile = new Map(
  jsFiles.map((f) => [f, new Set(extractTopLevelSymbols(path.join(jsDir, f)))])
);

const perJsFileConfigs = jsFiles.map((fileName) => {
  const crossFileGlobals = {};
  for (const [otherFile, syms] of symbolsByJsFile.entries()) {
    if (otherFile === fileName) continue;
    for (const sym of syms) {
      crossFileGlobals[sym] = 'writable';
    }
  }
  return {
    files: [`js/${fileName}`],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...manifestGlobals,
        ...crossFileGlobals
      }
    },
    rules: {
      'max-lines-per-function': ['error', { max: 80, skipBlankLines: true, skipComments: true }],
      complexity: ['error', 15],
      'max-lines': ['error', { max: 1000, skipBlankLines: true, skipComments: true }],
      'no-unused-vars': ['error', { vars: 'local', argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }]
    }
  };
});

export default [
  {
    ignores: [
      'node_modules/**',
      'data/**',
      'backups/**',
      'assets/**',
      'playwright-report/**',
      'test-results/**'
    ]
  },
  js.configs.recommended,
  ...perJsFileConfigs,
  {
    files: ['tests/**/*.{js,mjs}', 'scripts/**/*.mjs', '*.mjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser
      }
    },
    rules: {
      'no-unused-vars': ['error', { vars: 'local', argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }]
    }
  }
];
