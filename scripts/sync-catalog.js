#!/usr/bin/env node

/**
 * Catalog & Multi-Client Sync Script
 *
 * Scans all skill directories in `skills/` and regenerates `.agents/catalog.json`.
 * When running on the main repository, automatically synchronizes:
 *   - `.antigravity-plugin/plugin.json`
 *   - `.claude-plugin/plugin.json`
 *   - `.claude-plugin/marketplace.json`
 *   - `plugin.json` (ChatGPT / Codex portable manifest)
 *   - `README.md` auto-generated Bundles & Available Skills tables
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
const BUNDLES_CONFIG_PATH = join(ROOT, 'config', 'plugin-bundles.json');
const PLUGIN_MANIFEST_PATH = join(ROOT, '.antigravity-plugin', 'plugin.json');
const CLAUDE_PLUGIN_MANIFEST_PATH = join(ROOT, '.claude-plugin', 'plugin.json');
const CLAUDE_MARKETPLACE_PATH = join(ROOT, '.claude-plugin', 'marketplace.json');
const CHATGPT_PLUGIN_MANIFEST_PATH = join(ROOT, 'plugin.json');
const README_PATH = join(ROOT, 'README.md');

const CLEAN_CLAUDE_KEYWORDS = [
  'antigravity',
  'claude-code',
  'codex',
  'skills',
  'software-engineering',
  'architecture',
  'security',
  'quality',
  'multi-agent',
];

function writeJsonIfChanged(filePath, nextObj, label) {
  const nextRaw = JSON.stringify(nextObj, null, 2) + '\n';
  const prevRaw = existsSync(filePath) ? readFileSync(filePath, 'utf8') : null;
  if (prevRaw !== nextRaw) {
    writeFileSync(filePath, nextRaw);
    console.log(`  🧩 Synced ${label}`);
  }
}

function replaceMarkerBlock(content, markerName, renderedBlock) {
  const startMarker = `<!-- AUTO-GENERATED:${markerName}:START -->`;
  const endMarker = `<!-- AUTO-GENERATED:${markerName}:END -->`;
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    return content;
  }
  const before = content.slice(0, startIdx + startMarker.length);
  const after = content.slice(endIdx);
  return `${before}\n${renderedBlock}\n${after}`;
}

function renderBundlesTable(bundlesCfg, totalSkills) {
  const lines = [
    '| Antigravity Plugin Bundle | Type | Skills | Focus |',
    '|---|---|---|---|',
    `| **\`${bundlesCfg.master.name}\`** | Master Plugin | **All ${totalSkills} catalog skills** | ${bundlesCfg.master.description} |`,
  ];
  for (const b of bundlesCfg.bundles) {
    const skillList = b.skills.map((s) => `\`${s}\``).join(', ');
    lines.push(`| **\`${b.name}\`** | Thematic Suite | **${b.skills.length}** | ${skillList} |`);
  }
  return lines.join('\n');
}

const CATEGORY_TITLES = {
  'ferreccio-scoping-sdd': '### 🧭 Scoping, Product & Productivity',
  'ferreccio-backend-data': '### 🏗️ Backend, Architecture & Data',
  'ferreccio-quality-security': '### 🛡️ Quality, Debugging & Security',
  'ferreccio-frontend-media': '### 🎨 Frontend, UX & Brand Media',
  'ferreccio-devops-governance': '### ⚙️ DevOps, Triage & Governance',
  'ferreccio-local-mcp': '### ⚡ Local AI & Token Optimization',
};

function renderSkillsTable(sortedSkills, bundlesCfg) {
  const skillMap = new Map(sortedSkills.map((s) => [s.name, s]));
  const rendered = new Set();
  const sections = [];

  const renderRows = (skillList) => {
    const rows = ['| Skill | Version | Description | Tags |', '|---|---|---|---|'];
    for (const s of skillList) {
      const desc = (s.description || '').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
      const tags = (s.tags || []).slice(0, 4).join(', ');
      rows.push(`| \`${s.name}\` | ${s.version} | ${desc} | ${tags} |`);
    }
    return rows.join('\n');
  };

  if (bundlesCfg && Array.isArray(bundlesCfg.bundles)) {
    for (const b of bundlesCfg.bundles) {
      const groupSkills = b.skills
        .map((name) => skillMap.get(name))
        .filter(Boolean)
        .sort((a, bSkill) => a.name.localeCompare(bSkill.name));
      if (groupSkills.length === 0) continue;
      for (const s of groupSkills) rendered.add(s.name);
      const heading = CATEGORY_TITLES[b.name] || `### 📦 ${b.displayName || b.name}`;
      sections.push(`${heading}\n\n${renderRows(groupSkills)}`);
    }
  }

  const remaining = sortedSkills.filter((s) => !rendered.has(s.name));
  if (remaining.length > 0) {
    sections.push(`### 📦 Other Skills\n\n${renderRows(remaining)}`);
  }

  return sections.join('\n\n');
}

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

let packageVersion = '1.0.0';
if (existsSync(PKG_PATH)) {
  const pkg = JSON.parse(readFileSync(PKG_PATH, 'utf8'));
  packageVersion = pkg.version;
}

const sortedSkills = skills.sort((a, b) => a.name.localeCompare(b.name));

// Sync all multi-client manifests and README tables when running on main repository
if (!process.env.ANTIGRAVITY_SKILLS_ROOT) {
  const bundlesCfg = existsSync(BUNDLES_CONFIG_PATH)
    ? JSON.parse(readFileSync(BUNDLES_CONFIG_PATH, 'utf8'))
    : null;
  const masterDesc =
    bundlesCfg?.master?.description ||
    'Production-grade software engineering, autonomous scoping, modular design review, security, and QA skills.';

  if (existsSync(PLUGIN_MANIFEST_PATH)) {
    try {
      const m = JSON.parse(readFileSync(PLUGIN_MANIFEST_PATH, 'utf8'));
      m.version = packageVersion;
      if (bundlesCfg?.master?.description) {
        m.description = bundlesCfg.master.description;
      }
      writeJsonIfChanged(PLUGIN_MANIFEST_PATH, m, `.antigravity-plugin/plugin.json (v${packageVersion})`);
    } catch {
      // Reported by validate.js --plugin
    }
  }

  if (existsSync(CLAUDE_PLUGIN_MANIFEST_PATH)) {
    try {
      const m = JSON.parse(readFileSync(CLAUDE_PLUGIN_MANIFEST_PATH, 'utf8'));
      m.version = packageVersion;
      m.description = masterDesc;
      m.keywords = CLEAN_CLAUDE_KEYWORDS;
      writeJsonIfChanged(CLAUDE_PLUGIN_MANIFEST_PATH, m, `.claude-plugin/plugin.json (v${packageVersion})`);
    } catch {
      // Reported by validate.js --plugin
    }
  }

  if (existsSync(CLAUDE_MARKETPLACE_PATH)) {
    try {
      const m = JSON.parse(readFileSync(CLAUDE_MARKETPLACE_PATH, 'utf8'));
      m.description = masterDesc;
      m.metadata = m.metadata || {};
      m.metadata.version = packageVersion;
      m.metadata.description = `Ferreccio Engineering Suite — dual Antigravity & Claude Code plugin bundling ${sortedSkills.length} production-grade skills.`;
      if (Array.isArray(m.plugins) && m.plugins[0]) {
        m.plugins[0].version = packageVersion;
        m.plugins[0].description = masterDesc;
      }
      writeJsonIfChanged(CLAUDE_MARKETPLACE_PATH, m, `.claude-plugin/marketplace.json (v${packageVersion})`);
    } catch {
      // Reported by validate.js --plugin
    }
  }

  if (existsSync(CHATGPT_PLUGIN_MANIFEST_PATH)) {
    try {
      const m = JSON.parse(readFileSync(CHATGPT_PLUGIN_MANIFEST_PATH, 'utf8'));
      m.version = packageVersion;
      writeJsonIfChanged(CHATGPT_PLUGIN_MANIFEST_PATH, m, `plugin.json (v${packageVersion})`);
    } catch {
      // Reported by validate.js --plugin
    }
  }

  if (existsSync(README_PATH) && bundlesCfg) {
    const prevReadme = readFileSync(README_PATH, 'utf8');
    const normalized = prevReadme.replace(/\r\n/g, '\n');
    let nextReadme = replaceMarkerBlock(normalized, 'BUNDLES-TABLE', renderBundlesTable(bundlesCfg, sortedSkills.length));
    nextReadme = replaceMarkerBlock(nextReadme, 'SKILLS-TABLE', renderSkillsTable(sortedSkills, bundlesCfg));
    if (nextReadme !== normalized) {
      writeFileSync(README_PATH, nextReadme);
      console.log(`  📖 Synced README.md tables (${sortedSkills.length} skills, ${bundlesCfg.bundles.length} suites)`);
    }
  }
}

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
