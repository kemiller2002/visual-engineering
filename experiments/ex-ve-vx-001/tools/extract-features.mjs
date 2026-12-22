#!/usr/bin/env node
// Thin wrapper so the extractor can be run as `node extract-features.mjs <png>... > out.json`.
// The implementation is extract_features.py (Python 3 + numpy + Pillow); output is identical.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./extract_features.py', import.meta.url));
const result = spawnSync('python3', [script, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(result.status === null ? 1 : result.status);
