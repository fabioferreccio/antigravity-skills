#!/usr/bin/env node
/**
 * Deterministic inventory & static metrics inspector for Agent Skills.
 * Usage:
 *   node skills/skill-registry-audit/scripts/inspect-skill.mjs --path skills/<skill-name>
 */

import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = { help: false };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--help' || token === '-h') args.help = true;
    else if (token === '--path' && i + 1 < argv.length) args.path = argv[++i];
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
if (args.help || !args.path) {
  console.log('Usage: node skills/skill-auditor/scripts/inspect-skill.mjs --path <skill-dir>');
  process.exit(args.help ? 0 : 1);
}

const skillDir = path.resolve(process.cwd(), args.path);
if (!fs.existsSync(skillDir) || !fs.statSync(skillDir).isDirectory()) {
  console.error(`ERROR: Skill directory not found: ${args.path}`);
  process.exit(1);
}

function walk(dir, base = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, base));
    } else {
      const content = fs.readFileSync(full, 'utf8');
      const rel = path.relative(base, full).replaceAll('\\', '/');
      results.push({
        file: rel,
        bytes: Buffer.byteLength(content, 'utf8'),
        lines: content.split(/\r?\n/).length,
        estimatedTokens: Math.ceil(content.length / 4),
      });
    }
  }
  return results;
}

const files = walk(skillDir);
const skillMdPath = path.join(skillDir, 'SKILL.md');
const skillMdRaw = fs.existsSync(skillMdPath) ? fs.readFileSync(skillMdPath, 'utf8') : '';

// Extract YAML frontmatter description length & negative boundary check
const fmMatch = skillMdRaw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
const frontmatter = fmMatch ? fmMatch[1] : '';
const descMatch = frontmatter.match(/^description:\s*(?:[>|][^\r\n]*\r?\n((?:[ \t]+[^\r\n]+\r?\n?)+)|([^\r\n]+(?:\r?\n[ \t]+[^\r\n]+)*))/m);
const description = descMatch
  ? (descMatch[1] || descMatch[2] || '').replace(/\r?\n\s+/g, ' ').trim()
  : '';

const hasNegativeBoundary = /\b(do\s+not\s+use|not\s+use|não\s+use|avoid\s+using)\b/i.test(description);

// Detect potentially unreferenced auxiliary files (not mentioned in SKILL.md)
const unreferencedFiles = files
  .filter((f) => !['SKILL.md', 'README.md', 'CHANGELOG.md'].includes(f.file) && !f.file.startsWith('examples/') && !f.file.startsWith('tests/'))
  .filter((f) => !skillMdRaw.includes(f.file) && !skillMdRaw.includes(path.basename(f.file)))
  .map((f) => f.file);

const skillMdMeta = files.find((f) => f.file === 'SKILL.md') || { bytes: 0, lines: 0, estimatedTokens: 0 };
const totalBytes = files.reduce((acc, f) => acc + f.bytes, 0);
const totalEstimatedTokens = files.reduce((acc, f) => acc + f.estimatedTokens, 0);

console.log(
  JSON.stringify(
    {
      skillDir: args.path,
      fileCount: files.length,
      totalBytes,
      totalEstimatedTokens,
      skillMd: {
        bytes: skillMdMeta.bytes,
        lines: skillMdMeta.lines,
        estimatedTokens: skillMdMeta.estimatedTokens,
        within24KBPluginLimit: skillMdMeta.bytes <= 24000,
        within200LineGuideline: skillMdMeta.lines <= 200,
      },
      frontmatter: {
        descriptionChars: description.length,
        within200CharGuideline: description.length > 0 && description.length <= 200,
        hasNegativeBoundary,
      },
      unreferencedFiles,
      files,
      note: 'Token counts are rough estimates (chars / 4), not exact tokenizer measurements.',
    },
    null,
    2
  )
);
