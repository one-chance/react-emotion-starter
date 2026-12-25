import {
  cpSync,
  globSync,
  lstatSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');

export function createTemplate(template) {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const { type, engines } = pkg;
  const { dev, build, lint, preview, typecheck, format } = pkg.scripts;
  const manifest = {
    name: 'my-app',
    version: '0.0.0',
    private: true,
    type,
    scripts: { dev, build, lint, preview, typecheck, format },
    dependencies: pkg.dependencies,
    devDependencies: pkg.devDependencies,
    engines,
    packageManager: pkg.packageManager,
  };
  writeFileSync(
    join(template, 'package.json'),
    JSON.stringify(manifest, null, 2) + '\n',
  );
  for (const file of [
    ...globSync(['public/**/*', 'src/**/*'], { cwd: root }),
    'index.html',
    'vite.config.ts',
    'tsconfig.json',
    'tsconfig.node.json',
    'tsconfig.paths.json',
    '.oxfmtrc.json',
    '.oxlintrc.json',
    'LICENSE',
  ]) {
    const source = join(root, file);
    if (lstatSync(source).isFile()) cpSync(source, join(template, file));
  }
  // Keep package managers from filtering these files out of the tarball.
  cpSync(join(root, '.gitignore'), join(template, 'gitignore'));
  cpSync(join(root, 'pnpm-lock.yaml'), join(template, 'lock.yaml'));
}
