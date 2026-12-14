#!/usr/bin/env node

/** Build a ChatGPT/Codex plugin ZIP from repository-tracked, non-ignored files. */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, lstatSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_OUTPUT = join(ROOT, 'dist', 'ferreccio-engineering-suite-chatgpt.zip');
const CRC_TABLE = new Uint32Array(256);

for (let n = 0; n < 256; n += 1) {
  let value = n;
  for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  CRC_TABLE[n] = value >>> 0;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime() {
  // Use a fixed timestamp so identical source files produce identical ZIP bytes.
  return { time: 0, date: 0x21 };
}

function collectFiles() {
  const output = execFileSync(
    'git',
    ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', 'plugin.json', 'skills'],
    { cwd: ROOT }
  );
  const paths = output.toString('utf8').split('\0').filter(Boolean);
  if (!paths.includes('plugin.json')) throw new Error('Root plugin.json is not tracked or is ignored.');

  const files = paths
    .map((repoPath) => {
      const absolutePath = resolve(ROOT, repoPath);
      const rootPrefix = ROOT.endsWith(sep) ? ROOT : `${ROOT}${sep}`;
      if (absolutePath !== ROOT && !absolutePath.startsWith(rootPrefix)) {
        throw new Error(`Refusing to package a path outside the repository: ${repoPath}`);
      }
      if (!existsSync(absolutePath) || !lstatSync(absolutePath).isFile()) return null;
      return { name: repoPath.split(sep).join('/'), data: readFileSync(absolutePath) };
    })
    .filter(Boolean)
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

  const skillNames = new Set(
    files.filter((file) => file.name.startsWith('skills/')).map((file) => file.name.split('/')[1])
  );
  for (const skillName of skillNames) {
    if (!files.some((file) => file.name === `skills/${skillName}/SKILL.md`)) {
      throw new Error(`Skill "${skillName}" is missing its SKILL.md file.`);
    }
  }
  if (skillNames.size === 0) throw new Error('No skill folders with SKILL.md files were found.');
  return { files, skillCount: skillNames.size };
}

function createZip(files) {
  if (files.length > 0xffff) throw new Error('ZIP archives are limited to 65,535 files.');
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const { time, date } = dosDateTime();

  for (const file of files) {
    const name = Buffer.from(file.name, 'utf8');
    const compressed = deflateRawSync(file.data, { level: 9 });
    const checksum = crc32(file.data);
    if (file.data.length > 0xffffffff || compressed.length > 0xffffffff || offset > 0xffffffff) {
      throw new Error('ZIP64 archives are not supported by this builder.');
    }

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(date, 12);
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(file.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    localParts.push(local, name, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(time, 12);
    central.writeUInt16LE(date, 14);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(file.data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, name);
    offset += local.length + name.length + compressed.length;
  }

  const centralDirectory = Buffer.concat(centralParts);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralDirectory.length, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, centralDirectory, end]);
}

function main() {
  const args = process.argv.slice(2);
  const outIndex = args.indexOf('--out');
  if (outIndex !== -1 && !args[outIndex + 1]) throw new Error('--out requires a file path.');
  const outputPath = outIndex === -1 ? DEFAULT_OUTPUT : resolve(args[outIndex + 1]);
  const manifest = JSON.parse(readFileSync(join(ROOT, 'plugin.json'), 'utf8'));
  if (!manifest.name || !manifest.version || !manifest.extensions?.['com.openai']?.interface) {
    throw new Error('plugin.json is missing the required plugin identity or OpenAI interface metadata.');
  }

  const { files, skillCount } = collectFiles();
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, createZip(files));
  console.log(`Built ${manifest.name} v${manifest.version}: ${skillCount} skills, ${files.length} files`);
  console.log(outputPath);
}

try {
  main();
} catch (error) {
  console.error(`ChatGPT plugin build failed: ${error.message}`);
  process.exitCode = 1;
}