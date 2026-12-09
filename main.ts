const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const line = 'ERR_LOW_BATTERY: 1% remaining, reserved for opening the map.';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), `${line}\n`, 'utf8');
