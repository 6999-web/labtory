import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const jsDir = resolve(__dirname, '../src/js');

const LEGACY_JS_FILES = [
  'config.js',
  'state.js',
  'data.js',
  'data-extended.js',
  'device-twin.js',
  'navigation.js',
  'charts-overview.js',
  'charts-achievements.js',
  'map.js',
  'achievements.js',
  'projects-dynamics.js',
  'activities.js',
  'devices.js',
  'api.js',
  'utils.js',
  'ai-chat.js',
];

const VIRTUAL_ID = 'virtual:legacy-bundle';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

function collectTopLevelFunctions(code) {
  const names = new Set();
  const patterns = [
    /^function\s+([A-Za-z_$][\w$]*)\s*\(/gm,
    /^async\s+function\s+([A-Za-z_$][\w$]*)\s*\(/gm,
  ];

  for (const pattern of patterns) {
    for (const match of code.matchAll(pattern)) {
      names.add(match[1]);
    }
  }

  return [...names];
}

function buildLegacyBundle() {
  const chunks = LEGACY_JS_FILES.map((file) => {
    const filePath = resolve(jsDir, file);
    return readFileSync(filePath, 'utf-8');
  });

  const code = chunks.join('\n\n');
  const fnNames = collectTopLevelFunctions(code);
  const exports = fnNames.map((name) => `window.${name} = ${name};`).join('\n');

  return `${code}\n\n// expose handlers referenced from HTML partials\n${exports}\n`;
}

export default function legacyBundlePlugin() {
  return {
    name: 'legacy-bundle',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id === RESOLVED_ID) return buildLegacyBundle();
    },
  };
}
