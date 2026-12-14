#!/usr/bin/env node

/**
 * Catalog Sync Script
 *
 * Scans all skill directories in `skills/` and regenerates
 * `.agents/catalog.json` with current metadata from each `SKILL.md`.
 * Also synchronizes root plugin manifest versions with `package.json`.
 *
 * Usage:
 *   node scripts/sync-catalog.js
 */

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { parseFrontmatter, extractSkillMetadata } from './lib/frontmatter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');
const SKILLS_DIR = process.env.ANTIGRAVITY_SKILLS_ROOT || join(ROOT, 'skills');
const CATALOG_PATH = process.env.ANTIGRAVITY_CATALOG_PATH || join(ROOT, '.agents', 'catalog.json');
const PKG_PATH = join(ROOT, 'package.json');
const PLUGIN_MANIFEST_PATH = join(ROOT, '.antigravity-plugin', 'plugin.json');
const CLAUDE_PLUGIN_MANIFEST_PATH = join(ROOT, '.claude-plugin', 'plugin.json');
const CHATGPT_PLUGIN_MANIFEST_PATH = join(ROOT, 'plugin.json');

// ─── Main ───────────────────────────────────────────────────────
console.log('\n  📦 Syncing catalog.json...\n');

if (!existsSync(SKILLS_DIR)) {
  console.log('  ⚠️  No skills directory found. Creating empty catalog.\n');
  writeFileSync(
    CATALOG_PATH,
    JSON.stringify({ version: '1.0.0', generated: new Date().toISOString(), total_skills: 0, skills: [] }, null, 2)
  );
  process.exit(0);
}

const skillDirs = readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

const skills = [];

for (const dir of skillDirs) {
  const skillMd = join(SKILLS_DIR, dir, 'SKILL.md');
  if (!existsSync(skillMd)) {
    console.log(`  ⚠️  Skipping ${dir}: no SKILL.md found`);
    continue;
  }

  const content = readFileSync(skillMd, 'utf8');
  const fm = parseFrontmatter(content);
  if (!fm) {
    console.log(`  ⚠️  Skipping ${dir}: invalid frontmatter`);
    continue;
  }

  const meta = extractSkillMetadata(fm);

  skills.push({
    name: meta.name || dir,
    version: meta.version || '0.0.0',
    description: meta.description || '',
    author: meta.author || 'Unknown',
    tags: meta.tags,
    scope: meta.scope || 'workspace',
    path: `skills/${dir}`,
    security: meta.security,
  });

  console.log(`  ✅ Indexed: ${meta.name || dir} v${meta.version || '?'}`);
}

// Read package version
let packageVersion = '1.0.0';
if (existsSync(PKG_PATH)) {
  const pkg = JSON.parse(readFileSync(PKG_PATH, 'utf8'));
  packageVersion = pkg.version;
}

// Sync root Antigravity, Claude & ChatGPT/Codex plugin.json versions when running on main repository
if (!process.env.ANTIGRAVITY_SKILLS_ROOT) {
  for (const [label, manifestPath] of [
    ['.antigravity-plugin/plugin.json', PLUGIN_MANIFEST_PATH],
    ['.claude-plugin/plugin.json', CLAUDE_PLUGIN_MANIFEST_PATH],
    ['plugin.json', CHATGPT_PLUGIN_MANIFEST_PATH],
  ]) {
    if (!existsSync(manifestPath)) continue;
    try {
      const pluginManifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
      if (pluginManifest.version !== packageVersion) {
        pluginManifest.version = packageVersion;
        writeFileSync(manifestPath, JSON.stringify(pluginManifest, null, 2) + '\n');
        console.log(`  🧩 Synced ${label} version to v${packageVersion}`);
      }
    } catch {
      // Ignore parse errors here; validate.js --plugin reports them
    }
  }
}

const sortedSkills = skills.sort((a, b) => a.name.localeCompare(b.name));

let generatedTimestamp = new Date().toISOString();
let isUnchanged = false;

if (existsSync(CATALOG_PATH)) {
  try {
    const existing = JSON.parse(readFileSync(CATALOG_PATH, 'utf8'));
    if (
      existing &&
      existing.version === packageVersion &&
      existing.total_skills === sortedSkills.length &&
      JSON.stringify(existing.skills) === JSON.stringify(sortedSkills)
    ) {
      generatedTimestamp = existing.generated || generatedTimestamp;
      isUnchanged = true;
    }
  } catch {
    // Regenerate cleanly if existing catalog.json was malformed
  }
}

if (isUnchanged) {
  console.log(`\n  ✨ Catalog already up to date (${sortedSkills.length} skills, zero metadata changes)`);
  console.log(`  📂 Preserved: ${CATALOG_PATH}\n`);
} else {
  const catalog = {
    version: packageVersion,
    generated: generatedTimestamp,
    total_skills: sortedSkills.length,
    skills: sortedSkills,
  };

  writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n');

  console.log(`\n  📦 Catalog updated: ${sortedSkills.length} skills indexed`);
  console.log(`  📂 Written to: ${CATALOG_PATH}\n`);
}
