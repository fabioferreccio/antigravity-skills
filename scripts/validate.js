#!/usr/bin/env node

/**
 * Validation Script
 *
 * Validates the antigravity-skills repository against all quality rules:
 * - Directory structure compliance
 * - YAML frontmatter validity
 * - Semantic versioning correctness & version bump enforcement
 * - Root README.md Available Skills table registration & version parity
 * - Test and example presence
 * - Duplicate name detection
 * - Catalog consistency
 *
 * Usage:
 *   node scripts/validate.js                          # Run all standard checks
 *   node scripts/validate.js --structure              # Structure only
 *   node scripts/validate.js --frontmatter            # Frontmatter only
 *   node scripts/validate.js --catalog                # Catalog only
 *   node scripts/validate.js --duplicates             # Duplicate names only
 *   node scripts/validate.js --readme-check           # Root README skills table parity
 *   node scripts/validate.js --version-bump-required  # Verify changed skills bumped semver
 *   node scripts/validate.js --versions --changed '["my-skill"]'
 */

import { execSync } from 'child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { parseFrontmatter, extractSkillMetadata, getSkillBody } from './lib/frontmatter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');
const IS_CUSTOM_SKILLS_ROOT = Boolean(process.env.ANTIGRAVITY_SKILLS_ROOT);
const SKILLS_DIR = process.env.ANTIGRAVITY_SKILLS_ROOT || join(ROOT, 'skills');
const CATALOG_PATH = process.env.ANTIGRAVITY_CATALOG_PATH || join(ROOT, '.agents', 'catalog.json');
const README_PATH = process.env.ANTIGRAVITY_README_PATH || join(ROOT, 'README.md');
const PLUGIN_MANIFEST_PATH = join(ROOT, '.antigravity-plugin', 'plugin.json');
const CLAUDE_PLUGIN_MANIFEST_PATH = join(ROOT, '.claude-plugin', 'plugin.json');
const CLAUDE_MARKETPLACE_PATH = join(ROOT, '.claude-plugin', 'marketplace.json');
const CHATGPT_PLUGIN_MANIFEST_PATH = join(ROOT, 'plugin.json');
const PORTABLE_TOP_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'allowed-tools', 'metadata']);
const CHATGPT_MARKETPLACE_PATH = join(ROOT, '.agents', 'plugins', 'marketplace.json');
const WORKSPACE_SKILLS_JSON_PATH = join(ROOT, '.agents', 'skills.json');
const BUNDLES_CONFIG_PATH = join(ROOT, 'config', 'plugin-bundles.json');
const PKG_PATH = join(ROOT, 'package.json');
const GIT_CWD = process.env.ANTIGRAVITY_GIT_CWD || ROOT;

// ─── Parse CLI Flags ─────────────────────────────────────────────
const args = process.argv.slice(2);
const runDefaultSuite = args.includes('--all') || args.length === 0;
const flags = {
  structure: args.includes('--structure') || runDefaultSuite,
  frontmatter: args.includes('--frontmatter') || runDefaultSuite,
  catalog: args.includes('--catalog') || runDefaultSuite,
  duplicates: args.includes('--duplicates') || runDefaultSuite,
  readmeCheck:
    args.includes('--readme-check') ||
    (runDefaultSuite && (!IS_CUSTOM_SKILLS_ROOT || Boolean(process.env.ANTIGRAVITY_README_PATH))),
  plugin: args.includes('--plugin') || (runDefaultSuite && !IS_CUSTOM_SKILLS_ROOT),
  versions: args.includes('--versions'),
  versionBumpRequired: args.includes('--version-bump-required'),
  changed: args.includes('--changed') ? JSON.parse(args[args.indexOf('--changed') + 1]) : null,
};

// ─── State ────────────────────────────────────────────────────────
let errors = 0;
let warnings = 0;
let passed = 0;

function pass(msg) {
  console.log(`  🟢 PASS: ${msg}`);
  passed++;
}

function warn(msg) {
  console.log(`  🟡 WARN: ${msg}`);
  warnings++;
}

function fail(msg) {
  console.log(`  🔴 FAIL: ${msg}`);
  errors++;
}

// ─── SemVer Comparison ──────────────────────────────────────────
function compareSemver(vA, vB) {
  const parseParts = (v) => String(v || '').trim().split('.').map((n) => Number.parseInt(n, 10));
  const [majA, minA, patA] = parseParts(vA);
  const [majB, minB, patB] = parseParts(vB);
  if ([majA, minA, patA, majB, minB, patB].some((n) => Number.isNaN(n))) return 0;
  if (majA !== majB) return majA > majB ? 1 : -1;
  if (minA !== minB) return minA > minB ? 1 : -1;
  if (patA !== patB) return patA > patB ? 1 : -1;
  return 0;
}

function isValidSingleStepBump(prev, curr) {
  const parseParts = (v) => String(v || '').trim().split('.').map((n) => Number.parseInt(n, 10));
  const [majP, minP, patP] = parseParts(prev);
  const [majC, minC, patC] = parseParts(curr);
  if ([majP, minP, patP, majC, minC, patC].some((n) => Number.isNaN(n))) return false;
  const isPatch = majC === majP && minC === minP && patC === patP + 1;
  const isMinor = majC === majP && minC === minP + 1 && patC === 0;
  const isMajor = majC === majP + 1 && minC === 0 && patC === 0;
  return isPatch || isMinor || isMajor;
}

function walkSkillFiles(dir, base = dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkSkillFiles(full, base));
    } else {
      const rel = full.slice(base.length + 1).replace(/\\/g, '/');
      results.push(rel);
    }
  }
  return results;
}

// ─── Get All Skill Directories ──────────────────────────────────
function getSkillDirs() {
  if (!existsSync(SKILLS_DIR)) {
    fail(`Skills directory not found: ${SKILLS_DIR}`);
    return [];
  }
  return readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

// ─── Validate Structure ─────────────────────────────────────────
function validateStructure(skillName) {
  const skillDir = join(SKILLS_DIR, skillName);
  const required = ['SKILL.md', 'README.md'];
  const requiredDirs = ['examples', 'tests'];

  for (const file of required) {
    const filePath = join(skillDir, file);
    if (existsSync(filePath)) {
      pass(`${skillName}/${file} exists`);
    } else {
      fail(`${skillName}/${file} is MISSING`);
    }
  }

  for (const dir of requiredDirs) {
    const dirPath = join(skillDir, dir);
    if (existsSync(dirPath) && statSync(dirPath).isDirectory()) {
      const contents = readdirSync(dirPath);
      if (contents.length > 0) {
        pass(`${skillName}/${dir}/ exists and is not empty`);
      } else {
        fail(`${skillName}/${dir}/ exists but is EMPTY`);
      }
    } else {
      fail(`${skillName}/${dir}/ is MISSING`);
    }
  }
}

// ─── Validate Frontmatter & Portable Core ───────────────────────
function validateFrontmatter(skillName) {
  const skillMd = join(SKILLS_DIR, skillName, 'SKILL.md');
  if (!existsSync(skillMd)) {
    fail(`${skillName}/SKILL.md not found — cannot validate frontmatter`);
    return;
  }

  const content = readFileSync(skillMd, 'utf8');
  const fm = parseFrontmatter(content);

  if (!fm) {
    fail(`${skillName}/SKILL.md has NO valid YAML frontmatter`);
    return;
  }

  const meta = extractSkillMetadata(fm);

  // Layer 1: Portable Agent Skills Core
  const nonPortableKeys = Object.keys(fm).filter((k) => !PORTABLE_TOP_KEYS.has(k));
  if (nonPortableKeys.length > 0 || !fm.metadata || typeof fm.metadata !== 'object' || Array.isArray(fm.metadata)) {
    fail(
      `${skillName}: frontmatter must use portable top-level keys only and place registry metadata under 'metadata:'` +
        (nonPortableKeys.length > 0 ? ` (found: ${nonPortableKeys.join(', ')})` : '')
    );
  } else {
    pass(`${skillName}: frontmatter uses portable top-level keys + metadata:`);
  }

  for (const field of ['name', 'description']) {
    if (meta[field]) {
      pass(`${skillName}: portable field '${field}' present`);
    } else {
      fail(`${skillName}: frontmatter field '${field}' is MISSING`);
    }
  }

  if (meta.description) {
    if (meta.description.length <= 200) {
      pass(`${skillName}: description length (${meta.description.length} chars) is within 200-char guideline`);
    } else if (meta.description.length <= 1024) {
      fail(`${skillName}: description length (${meta.description.length} chars) exceeds 200-char guideline`);
    } else {
      fail(`${skillName}: description length (${meta.description.length} chars) exceeds 1,024-char Agent Skills limit`);
    }

    if (/\b(do\s+not\s+use|not\s+use|não\s+use|avoid\s+using)\b/i.test(meta.description)) {
      pass(`${skillName}: description includes explicit negative triggering boundary`);
    } else {
      fail(`${skillName}: description is missing explicit negative boundary (e.g. "Do NOT use for ...")`);
    }
  }

  // Name must match directory name
  if (meta.name && meta.name !== skillName) {
    fail(`${skillName}: frontmatter 'name' ("${meta.name}") does NOT match directory name`);
  } else if (meta.name) {
    pass(`${skillName}: frontmatter 'name' matches directory name`);
  }

  // Name must be kebab-case
  if (meta.name) {
    const kebabRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;
    if (kebabRegex.test(meta.name)) {
      pass(`${skillName}: name is valid kebab-case`);
    } else {
      fail(`${skillName}: name "${meta.name}" is NOT valid kebab-case`);
    }
  }

  // Line count & byte size caps
  const lineCount = content.split(/\r?\n/).length;
  if (lineCount <= 200) {
    pass(`${skillName}: SKILL.md line count (${lineCount}) is within 200-line guideline`);
  } else {
    fail(`${skillName}: SKILL.md line count (${lineCount}) exceeds 200-line guideline — extract details to references/`);
  }

  const bodyContent = getSkillBody(content);
  const bodyBytes = Buffer.byteLength(bodyContent, 'utf8');
  if (bodyBytes <= 24000) {
    pass(`${skillName}: SKILL.md body size (${bodyBytes} B) is within 24,000-byte plugin limit`);
  } else {
    fail(
      `${skillName}: SKILL.md body size (${bodyBytes} B) exceeds Antigravity's 24,000-byte limit — extract sections to references/`
    );
  }

  // Reject hardcoded .agents/skills/ paths inside SKILL.md body for cross-host portability
  if (/\.agents\/skills\//i.test(bodyContent)) {
    fail(`${skillName}: SKILL.md body contains hardcoded ".agents/skills/" path — use skill-relative paths`);
  } else {
    pass(`${skillName}: SKILL.md body has no hardcoded ".agents/skills/" paths`);
  }

  // Reject unreferenced auxiliary files & stray package-lock.json inside skill dir
  const skillDir = join(SKILLS_DIR, skillName);
  const allSkillFiles = walkSkillFiles(skillDir);
  if (allSkillFiles.some((f) => f.endsWith('package-lock.json'))) {
    fail(`${skillName}: contains stray package-lock.json — repository standard is pnpm`);
  } else {
    pass(`${skillName}: no stray package-lock.json`);
  }

  const unreferencedFiles = allSkillFiles
    .filter((f) => !['SKILL.md', 'README.md', 'CHANGELOG.md'].includes(f) && !f.startsWith('examples/') && !f.startsWith('tests/'))
    .filter((f) => !content.includes(f) && !content.includes(f.split('/').pop()));
  if (unreferencedFiles.length > 0) {
    fail(`${skillName}: unreferenced auxiliary file(s) in SKILL.md: ${unreferencedFiles.join(', ')}`);
  } else {
    pass(`${skillName}: all auxiliary files referenced in SKILL.md`);
  }

  // Layer 2: Registry Policy metadata (supports metadata.* and legacy top-level)
  if (meta.version) {
    pass(`${skillName}: registry field 'version' present`);
    const semverRegex = /^\d+\.\d+\.\d+$/;
    if (semverRegex.test(meta.version)) {
      pass(`${skillName}: version "${meta.version}" is valid semver`);
    } else {
      fail(`${skillName}: version "${meta.version}" is NOT valid semver`);
    }
  } else {
    fail(`${skillName}: frontmatter field 'version' is MISSING`);
  }

  if (meta.author) {
    pass(`${skillName}: registry field 'author' present`);
  } else {
    fail(`${skillName}: frontmatter field 'author' is MISSING`);
  }

  if (Array.isArray(meta.tags) && meta.tags.length > 0) {
    pass(`${skillName}: registry field 'tags' present`);
  } else {
    fail(`${skillName}: frontmatter field 'tags' is MISSING`);
  }
}

// ─── Check Duplicates ───────────────────────────────────────────
function checkDuplicates(skills) {
  const names = new Map();
  for (const skill of skills) {
    const skillMd = join(SKILLS_DIR, skill, 'SKILL.md');
    if (!existsSync(skillMd)) continue;

    const content = readFileSync(skillMd, 'utf8');
    const fm = parseFrontmatter(content);
    if (!fm || !fm.name) continue;

    if (names.has(fm.name)) {
      fail(`Duplicate skill name "${fm.name}" in directories: ${names.get(fm.name)}, ${skill}`);
    } else {
      names.set(fm.name, skill);
    }
  }

  if (names.size === skills.length) {
    pass(`No duplicate skill names found (${names.size} unique names)`);
  }
}

// ─── Validate Catalog ───────────────────────────────────────────
function validateCatalog(skills) {
  if (!existsSync(CATALOG_PATH)) {
    fail('catalog.json does NOT exist');
    return;
  }

  try {
    const catalog = JSON.parse(readFileSync(CATALOG_PATH, 'utf8'));

    if (!catalog.skills || !Array.isArray(catalog.skills)) {
      fail('catalog.json has invalid structure (missing skills array)');
      return;
    }

    // Check all skill dirs are in catalog with matching version
    for (const skill of skills) {
      const entry = catalog.skills.find((s) => s.name === skill);
      if (!entry) {
        fail(`${skill} is NOT listed in catalog.json — run \`pnpm run catalog:sync\``);
        continue;
      }
      const skillMd = join(SKILLS_DIR, skill, 'SKILL.md');
      if (existsSync(skillMd)) {
        const meta = extractSkillMetadata(parseFrontmatter(readFileSync(skillMd, 'utf8')));
        if (meta.version && entry.version !== meta.version) {
          fail(`${skill}: catalog.json version (${entry.version}) does NOT match SKILL.md (${meta.version}) — run \`pnpm run catalog:sync\``);
          continue;
        }
      }
      pass(`${skill} is listed in catalog.json at v${entry.version}`);
    }

    // Check catalog doesn't have orphan entries
    for (const entry of catalog.skills) {
      if (!skills.includes(entry.name)) {
        fail(`catalog.json contains orphan entry: "${entry.name}" — run \`pnpm run catalog:sync\``);
      }
    }

    pass(`catalog.json is valid JSON with ${catalog.skills.length} entries`);
  } catch (err) {
    fail(`catalog.json parse error: ${err.message}`);
  }
}

// ─── Validate Root README Skills Table ──────────────────────────
function validateReadmeTable(skills) {
  if (!existsSync(README_PATH)) {
    fail(`Root README.md not found at: ${README_PATH}`);
    return;
  }

  const readmeContent = readFileSync(README_PATH, 'utf8');
  const rowRegex = /^\|\s*`([a-z0-9-]+)`\s*\|\s*(\d+\.\d+\.\d+)\s*\|/gm;
  const readmeSkills = new Map();

  let match;
  while ((match = rowRegex.exec(readmeContent)) !== null) {
    readmeSkills.set(match[1], match[2]);
  }

  for (const skill of skills) {
    const skillMd = join(SKILLS_DIR, skill, 'SKILL.md');
    if (!existsSync(skillMd)) continue;
    const fm = parseFrontmatter(readFileSync(skillMd, 'utf8'));
    if (!fm) continue;
    const meta = extractSkillMetadata(fm);

    if (!readmeSkills.has(skill)) {
      fail(`${skill} is MISSING from the Available Skills table in README.md`);
    } else if (meta.version && readmeSkills.get(skill) !== String(meta.version)) {
      fail(
        `${skill}: README.md version (${readmeSkills.get(skill)}) does NOT match SKILL.md version (${meta.version})`
      );
    } else {
      pass(`${skill} is documented in README.md at v${meta.version}`);
    }
  }
}

// ─── Resolve Git Base Reference for Version Diffs ───────────────
function resolveBaseRef() {
  const runGit = (cmd) =>
    execSync(cmd, { cwd: GIT_CWD, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

  if (process.env.ANTIGRAVITY_BASE_REF) {
    return process.env.ANTIGRAVITY_BASE_REF;
  }

  if (process.env.GITHUB_BASE_REF) {
    try {
      const candidate = `origin/${process.env.GITHUB_BASE_REF}`;
      return runGit(`git merge-base HEAD ${candidate}`);
    } catch {
      // Fallback below
    }
  }

  try {
    const headSha = runGit('git rev-parse HEAD');
    const originMainSha = runGit('git rev-parse origin/main');
    if (headSha !== originMainSha) {
      const mergeBase = runGit('git merge-base HEAD origin/main');
      if (mergeBase && mergeBase !== headSha) {
        return mergeBase;
      }
    }
  } catch {
    // Fallback to HEAD~1 when origin/main is unavailable
  }

  return 'HEAD~1';
}

// ─── Detect Changed Skills Against Base Ref ─────────────────────
function detectChangedSkills(baseRef) {
  try {
    const diffOutput = execSync(`git diff -M --name-only ${baseRef} HEAD -- skills/ .agents/skills/`, {
      cwd: GIT_CWD,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });

    const changedSet = new Set();
    for (const rawLine of diffOutput.split(/\r?\n/)) {
      const normalized = rawLine.trim().replace(/\\/g, '/');
      if (!normalized) continue;
      const parts = normalized.split('/');
      if (parts[0] === 'skills' && parts[1]) {
        changedSet.add(parts[1]);
      } else if (parts[0] === '.agents' && parts[1] === 'skills' && parts[2]) {
        changedSet.add(parts[2]);
      }
    }
    return Array.from(changedSet);
  } catch (err) {
    warn(`Could not compute git diff against ${baseRef}: ${err.message}`);
    return [];
  }
}

// ─── Validate Version Bumps on Changed Skills ───────────────────
function validateVersionBumps() {
  const baseRef = resolveBaseRef();
  const targetSkills = Array.isArray(flags.changed) ? flags.changed : detectChangedSkills(baseRef);

  if (targetSkills.length === 0) {
    pass(`No modified skills detected relative to ${baseRef.slice(0, 12)}`);
    return;
  }

  for (const skill of targetSkills) {
    const skillMd = join(SKILLS_DIR, skill, 'SKILL.md');
    if (!existsSync(skillMd)) {
      pass(`${skill}: skill directory removed`);
      continue;
    }

    const currentMeta = extractSkillMetadata(parseFrontmatter(readFileSync(skillMd, 'utf8')));
    if (!currentMeta.version) {
      fail(`${skill}: missing valid frontmatter version in current SKILL.md`);
      continue;
    }

    // Check if git diff -M has actual content hunks (ignore pure 100% path relocations)
    try {
      const contentDiff = execSync(
        `git diff -M ${baseRef} HEAD -- "skills/${skill}" ".agents/skills/${skill}"`,
        { cwd: GIT_CWD, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
      );
      if (contentDiff && !/^@@ /m.test(contentDiff)) {
        pass(`${skill}: relocated cleanly with zero content changes (v${currentMeta.version})`);
        continue;
      }
    } catch {
      // Proceed to standard git show comparison
    }

    let previousContent = null;
    for (const candidatePath of [`skills/${skill}/SKILL.md`, `.agents/skills/${skill}/SKILL.md`]) {
      try {
        previousContent = execSync(`git show ${baseRef}:${candidatePath}`, {
          cwd: GIT_CWD,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        });
        if (previousContent) break;
      } catch {
        // Try next candidate path
      }
    }

    if (!previousContent) {
      // File did not exist in baseRef -> newly created skill must start at 1.0.0
      if (currentMeta.version === '1.0.0') {
        pass(`${skill}: new skill added at v${currentMeta.version}`);
      } else {
        fail(`${skill}: newly added skill must start at v1.0.0 (found v${currentMeta.version})`);
      }
      continue;
    }

    const previousMeta = extractSkillMetadata(parseFrontmatter(previousContent));
    if (!previousMeta.version) {
      pass(`${skill}: previous SKILL.md had no version; now at v${currentMeta.version}`);
      continue;
    }

    if (compareSemver(currentMeta.version, previousMeta.version) > 0) {
      if (isValidSingleStepBump(previousMeta.version, currentMeta.version)) {
        pass(`${skill}: version bumped ${previousMeta.version} → ${currentMeta.version}`);
      } else {
        fail(
          `${skill}: anomalous multi-step version jump ${previousMeta.version} → ${currentMeta.version} (expected single +0.0.1, +0.1.0, or +1.0.0 step)`
        );
      }
    } else {
      fail(
        `${skill}: skill files changed since ${baseRef.slice(0, 12)}, but version (${currentMeta.version}) was NOT bumped above ${previousMeta.version}`
      );
    }
  }
}

// ─── Validate Native Antigravity Plugin & Thematic Bundles ──────
function validatePluginArchitecture(skills) {
  const forbiddenBrandPrefix = /^(antigravity|gemini|claude|cursor)\b/i;
  const kebabRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;

  // 0A. Enforce pnpm-only lockfile hygiene
  if (existsSync(join(ROOT, 'package-lock.json'))) {
    fail('Root package-lock.json exists — repository standard is pnpm (pnpm-lock.yaml)');
  } else {
    pass('Repository enforces pnpm-only lockfile hygiene');
  }

  // 0. ChatGPT and Codex portable Agent Plugin + marketplace
  try {
    const chatgptManifest = JSON.parse(readFileSync(CHATGPT_PLUGIN_MANIFEST_PATH, 'utf8'));
    const antigravityManifestForChatGPT = JSON.parse(readFileSync(PLUGIN_MANIFEST_PATH, 'utf8'));
    const chatgptMarketplace = JSON.parse(readFileSync(CHATGPT_MARKETPLACE_PATH, 'utf8'));
    const marketplacePlugin = chatgptMarketplace.plugins?.find((plugin) => plugin.name === chatgptManifest.name);
    const isPortableManifest =
      chatgptManifest.$schema === 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json' &&
      chatgptManifest.name && chatgptManifest.version && chatgptManifest.description &&
      chatgptManifest.extensions?.['com.openai']?.interface && existsSync(join(ROOT, 'skills'));

    if (isPortableManifest) {
      pass('ChatGPT portable Agent Plugin manifest is valid and declares the OpenAI listing');
    } else {
      fail('plugin.json must define a portable Agent Plugin with OpenAI listing metadata and root skills/');
    }
    if (chatgptManifest.name === antigravityManifestForChatGPT.name &&
      chatgptManifest.version === antigravityManifestForChatGPT.version) {
      pass(`ChatGPT plugin identity (${chatgptManifest.name} v${chatgptManifest.version}) matches the master plugin`);
    } else {
      fail('plugin.json name and version must match .antigravity-plugin/plugin.json');
    }
    if (
      chatgptMarketplace.name && Array.isArray(chatgptMarketplace.plugins) && marketplacePlugin &&
      marketplacePlugin.source?.source === 'local' && marketplacePlugin.source.path === './' &&
      marketplacePlugin.category && marketplacePlugin.policy?.installation && marketplacePlugin.policy?.authentication
    ) {
      pass('ChatGPT marketplace points to the root plugin and defines category and install policies');
    } else {
      fail('.agents/plugins/marketplace.json must reference the root plugin with marketplace policy metadata');
    }
  } catch (err) {
    fail(`ChatGPT plugin manifest or marketplace parse error: ${err.message}`);
  }

  // 1. Workspace .agents/skills.json redirection
  if (!existsSync(WORKSPACE_SKILLS_JSON_PATH)) {
    fail('.agents/skills.json is MISSING (required to map workspace discovery to root ./skills)');
  } else {
    try {
      const wsSkillsCfg = JSON.parse(readFileSync(WORKSPACE_SKILLS_JSON_PATH, 'utf8'));
      const hasSkillsEntry =
        Array.isArray(wsSkillsCfg.entries) && wsSkillsCfg.entries.some((e) => e.path === 'skills');
      if (hasSkillsEntry) {
        pass('.agents/skills.json maps workspace discovery to root "skills" directory');
      } else {
        fail('.agents/skills.json must contain an entry with { "path": "skills" }');
      }
    } catch (err) {
      fail(`.agents/skills.json parse error: ${err.message}`);
    }
  }

  // 2. Root .antigravity-plugin/plugin.json manifest
  if (!existsSync(PLUGIN_MANIFEST_PATH)) {
    fail('.antigravity-plugin/plugin.json is MISSING');
    return;
  }

  let masterManifest;
  try {
    masterManifest = JSON.parse(readFileSync(PLUGIN_MANIFEST_PATH, 'utf8'));
  } catch (err) {
    fail(`.antigravity-plugin/plugin.json parse error: ${err.message}`);
    return;
  }

  if (!masterManifest.name || !kebabRegex.test(masterManifest.name)) {
    fail(`.antigravity-plugin/plugin.json 'name' ("${masterManifest.name}") must be valid kebab-case`);
  } else if (forbiddenBrandPrefix.test(masterManifest.name)) {
    fail(`.antigravity-plugin/plugin.json 'name' ("${masterManifest.name}") must NOT start with Antigravity/Gemini/Claude/Cursor`);
  } else {
    pass(`Master plugin name "${masterManifest.name}" is valid and Marketplace-compliant`);
  }

  if (!masterManifest.displayName || forbiddenBrandPrefix.test(masterManifest.displayName)) {
    fail(`.antigravity-plugin/plugin.json 'displayName' must be present and must NOT start with Antigravity/Gemini/Claude/Cursor`);
  } else {
    pass(`Master plugin displayName "${masterManifest.displayName}" is Marketplace-compliant`);
  }

  const staleCountRegex = /\b31[\s-]skills?\b|\b31 production-grade/i;
  if (staleCountRegex.test(masterManifest.description || '')) {
    fail('.antigravity-plugin/plugin.json description contains hardcoded stale skill count ("31")');
  } else {
    pass('.antigravity-plugin/plugin.json description avoids hardcoded stale skill counts');
  }

  if (existsSync(PKG_PATH)) {
    const pkg = JSON.parse(readFileSync(PKG_PATH, 'utf8'));
    if (masterManifest.version === pkg.version) {
      pass(`Master plugin version (${masterManifest.version}) matches package.json`);
    } else {
      fail(`Master plugin version (${masterManifest.version}) does NOT match package.json (${pkg.version})`);
    }
  }

  if (masterManifest.logo) {
    const logoPath = join(ROOT, masterManifest.logo);
    if (existsSync(logoPath)) {
      pass(`Master plugin logo "${masterManifest.logo}" exists`);
    } else {
      fail(`Master plugin logo "${masterManifest.logo}" does NOT exist at ${logoPath}`);
    }
  } else {
    warn('Master plugin has no bundled logo configured');
  }

  if (
    Array.isArray(masterManifest.suggestedPrompts) &&
    masterManifest.suggestedPrompts.length >= 1 &&
    masterManifest.suggestedPrompts.length <= 3
  ) {
    pass(`Master plugin defines ${masterManifest.suggestedPrompts.length} starter prompt(s)`);
  } else {
    fail('Master plugin suggestedPrompts must contain 1 to 3 starter prompts');
  }

  // 2B. Root .claude-plugin/plugin.json manifest (Dual-client Claude Code support)
  if (!existsSync(CLAUDE_PLUGIN_MANIFEST_PATH)) {
    fail('.claude-plugin/plugin.json is MISSING');
  } else {
    try {
      const claudeManifest = JSON.parse(readFileSync(CLAUDE_PLUGIN_MANIFEST_PATH, 'utf8'));
      if (claudeManifest.name !== masterManifest.name) {
        fail(`.claude-plugin/plugin.json 'name' (${claudeManifest.name}) does NOT match master plugin name (${masterManifest.name})`);
      } else if (claudeManifest.version !== masterManifest.version) {
        fail(`.claude-plugin/plugin.json 'version' (${claudeManifest.version}) does NOT match master plugin version (${masterManifest.version})`);
      } else if (staleCountRegex.test(claudeManifest.description || '')) {
        fail('.claude-plugin/plugin.json description contains hardcoded stale skill count ("31")');
      } else {
        pass(`Claude Code plugin manifest (.claude-plugin/plugin.json) matches "${claudeManifest.name}" v${claudeManifest.version}`);
      }
    } catch (err) {
      fail(`.claude-plugin/plugin.json parse error: ${err.message}`);
    }
  }

  // 2C. Root .claude-plugin/marketplace.json manifest
  if (!existsSync(CLAUDE_MARKETPLACE_PATH)) {
    fail('.claude-plugin/marketplace.json is MISSING');
  } else {
    try {
      const claudeMarket = JSON.parse(readFileSync(CLAUDE_MARKETPLACE_PATH, 'utf8'));
      const marketPlugin = Array.isArray(claudeMarket.plugins) ? claudeMarket.plugins[0] : null;
      const hasStaleMarketCount =
        staleCountRegex.test(claudeMarket.description || '') ||
        staleCountRegex.test(claudeMarket.metadata?.description || '') ||
        staleCountRegex.test(marketPlugin?.description || '');
      if (hasStaleMarketCount) {
        fail('.claude-plugin/marketplace.json contains hardcoded stale skill count ("31")');
      } else if (
        claudeMarket.metadata?.version !== masterManifest.version ||
        marketPlugin?.version !== masterManifest.version
      ) {
        fail(`.claude-plugin/marketplace.json versions must match master plugin v${masterManifest.version}`);
      } else {
        pass(`Claude Code marketplace (.claude-plugin/marketplace.json) matches v${masterManifest.version}`);
      }
    } catch (err) {
      fail(`.claude-plugin/marketplace.json parse error: ${err.message}`);
    }
  }

  // 3. Thematic Sub-Plugin Bundles (config/plugin-bundles.json)
  if (!existsSync(BUNDLES_CONFIG_PATH)) {
    fail('config/plugin-bundles.json is MISSING');
    return;
  }

  try {
    const bundlesCfg = JSON.parse(readFileSync(BUNDLES_CONFIG_PATH, 'utf8'));
    if (staleCountRegex.test(bundlesCfg.master?.description || '')) {
      fail('config/plugin-bundles.json master.description contains hardcoded stale skill count ("31")');
    } else {
      pass('config/plugin-bundles.json master.description avoids hardcoded stale skill counts');
    }
    if (!Array.isArray(bundlesCfg.bundles) || bundlesCfg.bundles.length === 0) {
      fail('config/plugin-bundles.json must contain a non-empty "bundles" array');
      return;
    }

    const seenBundleNames = new Set([masterManifest.name]);
    const coveredSkills = new Set();

    for (const bundle of bundlesCfg.bundles) {
      if (!bundle.name || !kebabRegex.test(bundle.name) || forbiddenBrandPrefix.test(bundle.name)) {
        fail(`Sub-bundle "${bundle.name}" must be kebab-case and must NOT lead with Antigravity/Gemini/Claude/Cursor`);
      } else if (seenBundleNames.has(bundle.name)) {
        fail(`Duplicate plugin bundle name "${bundle.name}"`);
      } else {
        seenBundleNames.add(bundle.name);
        pass(`Thematic sub-bundle "${bundle.name}" manifest definition is valid`);
      }

      if (!Array.isArray(bundle.skills) || bundle.skills.length === 0) {
        fail(`Sub-bundle "${bundle.name}" has no skills assigned`);
        continue;
      }

      for (const sName of bundle.skills) {
        if (!skills.includes(sName)) {
          fail(`Sub-bundle "${bundle.name}" references unknown skill "${sName}"`);
        } else {
          coveredSkills.add(sName);
        }
      }
    }

    const uncovered = skills.filter((s) => !coveredSkills.has(s));
    if (uncovered.length > 0) {
      fail(`Skills not assigned to any thematic sub-bundle in config/plugin-bundles.json: ${uncovered.join(', ')}`);
    } else {
      pass(`All ${skills.length} registry skills are covered across ${bundlesCfg.bundles.length} thematic sub-bundles`);
    }
  } catch (err) {
    fail(`config/plugin-bundles.json parse error: ${err.message}`);
  }
}

// ─── Main ───────────────────────────────────────────────────────
console.log('\n  ══════════════════════════════════════════════');
console.log('  🔍 Antigravity Skills — Validation Suite');
console.log('  ══════════════════════════════════════════════\n');

const skills = getSkillDirs();

if (skills.length === 0) {
  fail(`No skill directories found in ${SKILLS_DIR}`);
} else {
  console.log(`  Found ${skills.length} skill(s): ${skills.join(', ')}\n`);

  if (flags.structure) {
    console.log('  ── Structure Validation ──────────────────────\n');
    for (const skill of skills) {
      validateStructure(skill);
    }
    console.log('');
  }

  if (flags.frontmatter) {
    console.log('  ── Frontmatter Validation ────────────────────\n');
    for (const skill of skills) {
      validateFrontmatter(skill);
    }
    console.log('');
  }

  if (flags.duplicates) {
    console.log('  ── Duplicate Detection ───────────────────────\n');
    checkDuplicates(skills);
    console.log('');
  }

  if (flags.catalog) {
    console.log('  ── Catalog Validation ────────────────────────\n');
    validateCatalog(skills);
    console.log('');
  }

  if (flags.readmeCheck) {
    console.log('  ── Root README Skills Table Validation ───────\n');
    validateReadmeTable(skills);
    console.log('');
  }

  if (flags.plugin) {
    console.log('  ── Antigravity Plugin & Bundles Validation ───\n');
    validatePluginArchitecture(skills);
    console.log('');
  }

  if (flags.versions || flags.versionBumpRequired) {
    console.log('  ── Semantic Version Bump Validation ──────────\n');
    validateVersionBumps();
    console.log('');
  }
}

// ─── Summary ────────────────────────────────────────────────────
console.log('  ══════════════════════════════════════════════');
console.log(`  ✅ Passed: ${passed}  ⚠️ Warnings: ${warnings}  ❌ Failed: ${errors}`);
console.log('  ══════════════════════════════════════════════\n');

if (errors > 0) {
  console.log('  Validation FAILED. Please fix the errors above.\n');
  process.exit(1);
} else {
  console.log('  Validation PASSED. Repository is compliant. 🚀\n');
}
