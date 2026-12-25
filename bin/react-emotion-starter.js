#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { basename, join, resolve } from 'node:path';

const target = process.argv[2];
if (!target) {
  console.error('Usage: react-emotion-starter <project-directory>');
  process.exit(1);
}

const directory = resolve(target);
const name = basename(directory)
  .toLowerCase()
  .replace(/[^a-z0-9._-]+/g, '-');
if (
  !/^[a-z0-9]/.test(name) ||
  name.length > 214 ||
  ['node_modules', 'favicon.ico'].includes(name)
) {
  console.error('Please choose a valid project directory name.');
  process.exit(1);
}

try {
  mkdirSync(directory);
  const template = new URL('../template/', import.meta.url);
  if (existsSync(template)) {
    cpSync(template, directory, { recursive: true });
  } else {
    // Running the CLI directly from a source checkout.
    const { createTemplate } = await import('../scripts/template.js');
    createTemplate(directory);
  }
  renameSync(join(directory, 'gitignore'), join(directory, '.gitignore'));
  renameSync(join(directory, 'lock.yaml'), join(directory, 'pnpm-lock.yaml'));
  const file = join(directory, 'package.json');
  const pkg = JSON.parse(readFileSync(file, 'utf8'));
  writeFileSync(file, JSON.stringify({ ...pkg, name }, null, 2) + '\n');
  execFileSync('pnpm', ['install', '--frozen-lockfile'], {
    cwd: directory,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  console.log(`Created ${name}. Run pnpm dev in ${directory}.`);
} catch (error) {
  console.error(
    error.code === 'EEXIST'
      ? `Directory already exists: ${directory}`
      : error.message,
  );
  process.exitCode = 1;
}
