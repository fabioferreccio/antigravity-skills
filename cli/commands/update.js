/**
 * Update Command
 *
 * Checks installed skills against the registry catalog
 * and updates them cleanly via staging + validation + rollback.
 */

import { existsSync, readFileSync, writeFileSync, readdirSync, mkdtempSync, rmSync, cpSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { tmpdir } from 'os';
import { fileURLToPath } from 'url';
import { loadCatalog, printBanner, printSuccess, printWarning, printError } from '../utils/helpers.js';
import { CLIENTS, getTargetDir, copySkillClean } from './install.js';
import { parseFrontmatter, extractSkillMetadata } from '../../scripts/lib/frontmatter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REGISTRY_ROOT = resolve(__dirname, '..', '..', 'skills');

/**
 * Extract version from a SKILL.md frontmatter (supports both metadata.version and top-level version).
 */
function getInstalledVersion(skillDir) {
  const skillMd = join(skillDir, 'SKILL.md');
  if (!existsSync(skillMd)) return null;

  const content = readFileSync(skillMd, 'utf8');
  const meta = extractSkillMetadata(parseFrontmatter(content));
  return meta.version || null;
}

/**
 * Get all deduplicated installed skill parent directories dynamically from supported clients.
 */
function getLocations() {
  const byResolved = new Map();

  for (const client of Object.keys(CLIENTS)) {
    for (const isGlobal of [false, true]) {
      const dir = dirname(getTargetDir('__DUMMY__', client, isGlobal));
      const key = resolve(dir);
      const scope = isGlobal ? 'global' : 'workspace';
      if (!byResolved.has(key)) {
        byResolved.set(key, { dir, scope, clients: [CLIENTS[client].name] });
      } else {
        byResolved.get(key).clients.push(CLIENTS[client].name);
      }
    }
  }

  return Array.from(byResolved.values()).map((entry) => ({
    dir: entry.dir,
    scope: entry.scope,
    clientLabel: entry.clients.join(' + '),
  }));
}

/**
 * Replace an installed skill directory atomically using staging + backup rollback
 * so files removed in newer versions are not left behind.
 */
function replaceSkillCleanly(sourceDir, targetDir) {
  const stagingRoot = mkdtempSync(join(tmpdir(), 'antigravity-update-'));
  const stagedSkill = join(stagingRoot, 'staged');
  const backupSkill = join(stagingRoot, 'backup');

  try {
    copySkillClean(sourceDir, stagedSkill);
    if (!existsSync(join(stagedSkill, 'SKILL.md'))) {
      throw new Error('Staged update is missing SKILL.md');
    }

    if (existsSync(targetDir)) {
      cpSync(targetDir, backupSkill, { recursive: true });
      for (const child of readdirSync(targetDir)) {
        rmSync(join(targetDir, child), { recursive: true, force: true });
      }
    }

    try {
      copySkillClean(stagedSkill, targetDir);
    } catch (replaceErr) {
      if (existsSync(backupSkill)) {
        for (const child of readdirSync(targetDir)) {
          rmSync(join(targetDir, child), { recursive: true, force: true });
        }
        cpSync(backupSkill, targetDir, { recursive: true });
      }
      throw replaceErr;
    }
  } finally {
    if (existsSync(stagingRoot)) {
      rmSync(stagingRoot, { recursive: true, force: true });
    }
  }
}

/**
 * Update installed skills.
 */
export async function update(options = {}) {
  printBanner();
  const catalog = loadCatalog();

  console.log('\n  🔄 Checking for updates...\n');

  const locations = getLocations();
  let updatesFound = 0;
  const updatedSkills = new Map(); // name -> version

  for (const { dir, scope, clientLabel } of locations) {
    if (!existsSync(dir)) continue;

    const entries = readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (options.name && entry.name !== options.name) continue;

      const targetDir = join(dir, entry.name);
      const installedVersion = getInstalledVersion(targetDir);
      const catalogEntry = catalog.skills.find((s) => s.name === entry.name);

      if (!catalogEntry) continue;

      if (installedVersion !== catalogEntry.version) {
        updatesFound++;
        console.log(
          `  📦 ${entry.name}: ${installedVersion || '?'} → ${catalogEntry.version} (${scope}: ${clientLabel})`
        );

        if (options.all || options.name) {
          const sourceDir = join(REGISTRY_ROOT, entry.name);
          if (resolve(sourceDir) === resolve(targetDir)) {
            continue;
          }

          try {
            replaceSkillCleanly(sourceDir, targetDir);
            printSuccess(`  ✅ Updated ${entry.name} to v${catalogEntry.version}`);

            if (scope === 'workspace') {
              updatedSkills.set(entry.name, catalogEntry.version);
            }
          } catch (err) {
            printError(`  ❌ Failed to update ${entry.name}: ${err.message}`);
          }
        }
      }
    }
  }

  // Update package.json only for skills already tracked under antigravity.skills
  if (updatedSkills.size > 0) {
    const localPkgPath = join(process.cwd(), 'package.json');
    if (existsSync(localPkgPath)) {
      try {
        const pkg = JSON.parse(readFileSync(localPkgPath, 'utf8'));
        if (pkg.antigravity?.skills && typeof pkg.antigravity.skills === 'object') {
          let touched = false;
          for (const [sName, sVersion] of updatedSkills.entries()) {
            if (Object.prototype.hasOwnProperty.call(pkg.antigravity.skills, sName)) {
              pkg.antigravity.skills[sName] = sVersion;
              touched = true;
            }
          }
          if (touched) {
            writeFileSync(localPkgPath, JSON.stringify(pkg, null, 2) + '\n');
            console.log(`  ℹ️  Updated tracked skill version(s) in package.json.\n`);
          }
        }
      } catch (err) {
        printWarning(`  ⚠️  Could not update package.json: ${err.message}`);
      }
    }
  }

  if (updatesFound === 0) {
    console.log('  ✅ All installed skills are up to date.\n');
  } else if (!options.all && !options.name) {
    console.log(`\n  Run \`antigravity update --all\` to apply all updates.\n`);
  }
}
