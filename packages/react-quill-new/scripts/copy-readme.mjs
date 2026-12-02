import fs from 'node:fs';
import path from 'node:path';

// npm shows the README from the published tarball, so ship the repo-root README
// (the one GitHub shows) instead of keeping a separate copy in this package.
const pkgRoot = path.resolve(new URL('.', import.meta.url).pathname, '..');
const from = path.resolve(pkgRoot, '../../README.md');
const to = path.resolve(pkgRoot, 'README.md');

fs.copyFileSync(from, to);
