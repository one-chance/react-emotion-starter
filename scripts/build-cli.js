import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

import { createTemplate } from './template.js';

const root = new URL('../', import.meta.url);
const output = join(import.meta.dirname, '../dist-cli');
const template = join(output, 'template');
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));

rmSync(output, { recursive: true, force: true });
mkdirSync(template, { recursive: true });

const {
  name,
  version,
  description,
  keywords,
  license,
  author,
  repository,
  bin,
  type,
  engines,
} = pkg;
const manifest = {
  name,
  version,
  description,
  keywords,
  license,
  author,
  repository,
  bin,
  type,
  engines,
};
writeFileSync(
  join(output, 'package.json'),
  JSON.stringify(manifest, null, 2) + '\n',
);
for (const file of ['bin', 'README.md', 'LICENSE']) {
  cpSync(new URL(file, root), join(output, file), { recursive: true });
}

createTemplate(template);
