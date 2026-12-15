/**
 * Install Command
 *
 * Copies a skill from the registry to the target location.
 * Supports workspace-local and global installation for Antigravity,
 * Claude Code, and Codex clients, plus opt-in package.json tracking
 * and real git-tag historical version resolution.
 *
 * Target paths:
 *   Antigravity workspace:  ./.agents/skills/<name>/
 *   Antigravity global:     ~/.gemini/config/skills/<name>/
 *   Claude Code workspace:  ./.claude/skills/<name>/
 *   Claude Code global:     ~/.claude/skills/<name>/
 *   Codex workspace:        ./.agents/skills/<name>/
 *   Codex global:           ~/.agents/skills/<name>/
 */

import { execFileSync } from 'child_process';
import { existsSync, mkdirSync, cpSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from 'fs';
import { join, resolve, dirname, basename } from 'path';
import { homedir, tmpdir } from 'os';
import { fileURLToPath } from 'url';
import { loadCatalog, formatSkillName, printBanner, printSuccess, printError, printWarning, printInfo } from '../utils/helpers.js';
import { parseFrontmatter, extractSkillMetadata } from '../../scripts/lib/frontmatter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = resolve(__dirname, '..', '..');
const REGISTRY_ROOT = join(REPO_ROOT, 'skills');

/**
 * Supported client configurations.
 * Each client defines its workspace and global installation paths.
 */
export const CLIENTS = {
  antigravity: {
    name: 'Antigravity',
    workspacePath: (skillName) => join(process.cwd(), '.agents', 'skills', skillName),
    globalPath: (skillName) => join(homedir(), '.gemini', 'config', 'skills', skillName),
  },
  claude: {
    name: 'Claude Code',
    workspacePath: (skillName) => join(process.cwd(), '.claude', 'skills', skillName),
    globalPath: (skillName) => join(homedir(), '.claude', 'skills', skillName),
  },
  codex: {
    name: 'Codex',
    workspacePath: (skillName) => join(process.cwd(), '.agents', 'skills', skillName),
    globalPath: (skillName) => join(homedir(), '.agents', 'skills', skillName),
  },
};

/**
 * Copy a skill directory while excluding dependency caches and git metadata.
 *
 * @param {string} srcDir
 * @param {string} destDir
 */
export function copySkillClean(srcDir, destDir) {
  mkdirSync(destDir, { recursive: true });
  cpSync(srcDir, destDir, {
    recursive: true,
    filter: (src) => {
      const base = basename(src);
      return base !== 'node_modules' && base !== '.git';
    },
  });
}

/**
 * Resolve and extract a specific historical skill version from git tags.
 *
 * @param {string} skillName
 * @param {string} requestedVersion
 * @param {string} [repoRoot]
 * @returns {{ stagingDir: string, tag: string, cleanup: () => void } | null}
 */
export function resolveSkillFromGitTag(skillName, requestedVersion, repoRoot = REPO_ROOT) {
  try {
    execFileSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: repoRoot, stdio: 'ignore' });
  } catch {
    return null;
  }

  let tagsOutput = '';
  try {
    tagsOutput = execFileSync('git', ['tag', '--list', '--sort=-v:refname'], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
  } catch {
    return null;
  }

  const allTags = tagsOutput.split(/\r?\n/).map((t) => t.trim()).filter(Boolean);
  if (allTags.length === 0) return null;

  const prioritized = [
    ...allTags.filter((t) => t === `v${requestedVersion}` || t === requestedVersion),
    ...allTags.filter((t) => t !== `v${requestedVersion}` && t !== requestedVersion),
  ];

  let matchedTag = null;
  let matchedRelPath = null;

  for (const tag of prioritized) {
    for (const candidateRel of [`skills/${skillName}`, `.agents/skills/${skillName}`]) {
      try {
        const content = execFileSync('git', ['show', `${tag}:${candidateRel}/SKILL.md`], {
          cwd: repoRoot,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        });
        const meta = extractSkillMetadata(parseFrontmatter(content));
        if (meta.version === requestedVersion) {
          matchedTag = tag;
          matchedRelPath = candidateRel;
          break;
        }
      } catch {
        // Skill did not exist at this path in this tag
      }
    }
    if (matchedTag) break;
  }

  if (!matchedTag || !matchedRelPath) {
    return null;
  }

  const stagingDir = mkdtempSync(join(tmpdir(), 'antigravity-tag-'));
  try {
    const treeOut = execFileSync('git', ['ls-tree', '-r', '-z', '--name-only', matchedTag, '--', matchedRelPath], {
      cwd: repoRoot,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const prefix = `${matchedRelPath}/`;
    const files = treeOut.toString('utf8').split('\0').filter(Boolean);

    for (const repoPath of files) {
      if (!repoPath.startsWith(prefix)) continue;
      const relFile = repoPath.slice(prefix.length);
      const segments = relFile.split('/');
      if (segments.includes('node_modules') || segments.includes('.git')) continue;

      const fileData = execFileSync('git', ['show', `${matchedTag}:${repoPath}`], {
        cwd: repoRoot,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      const destFile = join(stagingDir, ...segments);
      mkdirSync(dirname(destFile), { recursive: true });
      writeFileSync(destFile, fileData);
    }

    if (!existsSync(join(stagingDir, 'SKILL.md'))) {
      rmSync(stagingDir, { recursive: true, force: true });
      return null;
    }

    return {
      stagingDir,
      tag: matchedTag,
      cleanup: () => {
        if (existsSync(stagingDir)) {
          rmSync(stagingDir, { recursive: true, force: true });
        }
      },
    };
  } catch {
    if (existsSync(stagingDir)) {
      rmSync(stagingDir, { recursive: true, force: true });
    }
    return null;
  }
}

/**
 * Resolves the target installation directory based on client and scope.
 *
 * @param {string} skillName - The skill name
 * @param {string} client - The client key ('antigravity', 'claude', or 'codex')
 * @param {boolean} isGlobal - Whether to install globally
 * @returns {string} The resolved target directory path
 */
export function getTargetDir(skillName, client, isGlobal) {
  const config = CLIENTS[client];
  if (!config) {
    throw new Error(`Unknown client: "${client}". Supported clients: ${Object.keys(CLIENTS).join(', ')}`);
  }
  return isGlobal ? config.globalPath(skillName) : config.workspacePath(skillName);
}

/**
 * Resolves which clients to install for based on options.
 *
 * @param {object} options - Command options
 * @returns {string[]} Array of client keys to install for
 */
function resolveClients(options) {
  if (options.allClients) {
    return Object.keys(CLIENTS);
  }

  const clients = [];
  if (options.claude) clients.push('claude');
  if (options.codex) clients.push('codex');

  if (clients.length === 0) {
    clients.push('antigravity');
  }

  return clients;
}

/**
 * Install a skill from the registry.
 *
 * @param {string|string[]} skillNames - Skill name(s) to install
 * @param {object} options - Installation options
 * @param {boolean} [options.global] - Install to global directory
 * @param {boolean} [options.force] - Overwrite existing installations
 * @param {boolean} [options.claude] - Install for Claude Code client
 * @param {boolean} [options.codex] - Install for Codex client
 * @param {boolean} [options.allClients] - Install for all supported clients
 * @param {boolean} [options.save] - Save installed skills to package.json (opt-in)
 * @param {boolean} [options.setupPostinstall] - Add postinstall hook to package.json (opt-in)
 */
export async function install(skillNames, options = {}) {
  printBanner();

  let names = skillNames;
  if (!names || (Array.isArray(names) && names.length === 0)) {
    names = [];
  } else if (!Array.isArray(names)) {
    names = [names];
  }

  const catalog = loadCatalog();

  if (names.length === 1 && names[0].toLowerCase() === 'all') {
    names = catalog.skills.map((s) => s.name);
    console.log(`  Flag 'all' detected. Preparing to install all ${names.length} skills from the registry...`);
  } else if (names.length === 0) {
    const localPkgPath = join(process.cwd(), 'package.json');
    if (existsSync(localPkgPath)) {
      try {
        const pkg = JSON.parse(readFileSync(localPkgPath, 'utf8'));
        const skillsToInstall = pkg.antigravity?.skills || {};
        if (typeof skillsToInstall !== 'object' || skillsToInstall === null || Array.isArray(skillsToInstall)) {
          printError('"antigravity.skills" in package.json must be an object.');
          process.exit(1);
        }
        const skillEntries = Object.keys(skillsToInstall);
        if (skillEntries.length > 0) {
          names = skillEntries.map((n) => `${n}@${skillsToInstall[n]}`);
          printInfo(`Found ${names.length} skill(s) defined in package.json. Installing...`);
        } else {
          printError('No skills found in package.json under "antigravity.skills".');
          process.exit(1);
        }
      } catch (err) {
        printError(`Failed to read or parse local package.json: ${err.message}`);
        process.exit(1);
      }
    } else {
      printError('No skill names provided, and no local package.json found.');
      process.exit(1);
    }
  }

  const clients = resolveClients(options);
  const scope = options.global ? 'global' : 'workspace';
  const clientLabels = clients.map((c) => CLIENTS[c].name).join(' + ');

  console.log(`  Installing ${names.length} skill(s) to ${scope} for ${clientLabels}...\n`);

  let hasError = false;
  let successCount = 0;
  let expectedInstallations = 0;
  const installedSkills = new Map(); // name -> version

  for (const rawName of names) {
    const atIndex = rawName.lastIndexOf('@');
    let name = rawName;
    let requestedVersion = null;
    if (atIndex > 0) {
      name = rawName.slice(0, atIndex);
      requestedVersion = rawName.slice(atIndex + 1).replace(/^[~^]/, '').trim();
    }

    const formattedName = formatSkillName(name);
    const skill = catalog.skills.find((s) => s.name === formattedName);

    let sourceDir = null;
    let resolvedVersion = skill ? skill.version : null;
    let tagResolution = null;

    if (requestedVersion && (!skill || skill.version !== requestedVersion)) {
      tagResolution = resolveSkillFromGitTag(formattedName, requestedVersion, REPO_ROOT);
      if (!tagResolution) {
        printError(
          `Could not resolve "${formattedName}@${requestedVersion}" from current registry or git tags.`
        );
        hasError = true;
        continue;
      }
      sourceDir = tagResolution.stagingDir;
      resolvedVersion = requestedVersion;
      printInfo(`Resolved "${formattedName}@${requestedVersion}" from git tag ${tagResolution.tag}.`);
    } else if (!skill) {
      printError(`Skill "${formattedName}" not found in the registry.`);
      hasError = true;
      continue;
    } else {
      sourceDir = join(REGISTRY_ROOT, formattedName);
      if (!existsSync(sourceDir)) {
        printError(`Skill directory not found for "${formattedName}": ${sourceDir}`);
        hasError = true;
        continue;
      }
    }

    try {
      // Deduplicate target directories (e.g. Antigravity and Codex share ./.agents/skills/<name>)
      const targetGroups = new Map();
      for (const client of clients) {
        const targetDir = getTargetDir(formattedName, client, options.global);
        const resolvedTarget = resolve(targetDir);
        if (!targetGroups.has(resolvedTarget)) {
          targetGroups.set(resolvedTarget, { targetDir, clientKeys: [] });
        }
        targetGroups.get(resolvedTarget).clientKeys.push(client);
      }

      expectedInstallations += targetGroups.size;

      for (const { targetDir, clientKeys } of targetGroups.values()) {
        const groupLabel = clientKeys.map((c) => CLIENTS[c].name).join(' + ');

        if (existsSync(targetDir) && !options.force) {
          printWarning(`Skill "${formattedName}" is already installed for ${groupLabel} at:\n  ${targetDir}`);
          console.log('  Use --force to overwrite.');
          continue;
        }

        if (resolve(sourceDir) === resolve(targetDir)) {
          printWarning(`Skill "${formattedName}" source and target are the same for ${groupLabel}. Skipping.`);
          continue;
        }

        try {
          copySkillClean(sourceDir, targetDir);

          printSuccess(`Skill "${formattedName}" installed for ${groupLabel}!`);
          console.log(`    📍 Location: ${targetDir}`);
          console.log(`    📦 Version:  ${resolvedVersion}`);
          console.log(`    🎯 Client:   ${groupLabel}\n`);
          successCount++;
          installedSkills.set(formattedName, resolvedVersion);
        } catch (err) {
          printError(`Failed to install skill "${formattedName}" for ${groupLabel}: ${err.message}`);
          hasError = true;
        }
      }
    } finally {
      if (tagResolution) {
        tagResolution.cleanup();
      }
    }
  }

  // Opt-in only: save installed workspace skills and/or postinstall hook to package.json
  const shouldSave = Boolean(options.save || options.setupPostinstall);
  if (installedSkills.size > 0 && !options.global && shouldSave) {
    const localPkgPath = join(process.cwd(), 'package.json');
    if (existsSync(localPkgPath)) {
      try {
        const pkg = JSON.parse(readFileSync(localPkgPath, 'utf8'));
        pkg.antigravity = pkg.antigravity || {};
        pkg.antigravity.skills = pkg.antigravity.skills || {};

        for (const [sName, sVersion] of installedSkills.entries()) {
          pkg.antigravity.skills[sName] = sVersion;
        }

        if (options.setupPostinstall) {
          let npxCommand = 'npx github:fabioferreccio/antigravity-skills install';
          try {
            const registryPkgPath = join(REPO_ROOT, 'package.json');
            if (existsSync(registryPkgPath)) {
              const registryPkg = JSON.parse(readFileSync(registryPkgPath, 'utf8'));
              const repoUrl = registryPkg.repository?.url || '';
              const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/.]+)/);
              if (match) {
                npxCommand = `npx github:${match[1]}/${match[2]} install`;
              }
            }
          } catch {
            // Fallback to default command
          }

          pkg.scripts = pkg.scripts || {};
          if (!pkg.scripts.postinstall) {
            pkg.scripts.postinstall = npxCommand;
          } else if (!pkg.scripts.postinstall.includes('antigravity') && !pkg.scripts.postinstall.includes('antigravity-skills')) {
            pkg.scripts.postinstall += ` && ${npxCommand}`;
          }
          printInfo(`Configured package.json postinstall script: "${pkg.scripts.postinstall}"`);
        }

        writeFileSync(localPkgPath, JSON.stringify(pkg, null, 2) + '\n');
        printInfo(`Saved ${installedSkills.size} skill(s) to package.json under "antigravity.skills".`);
      } catch (err) {
        printWarning(`Could not update package.json: ${err.message}`);
      }
    } else {
      printWarning('No local package.json found; skipping --save.');
    }
  }

  console.log(`  Done: ${successCount} of ${expectedInstallations} installation(s) completed.`);

  if (clients.length > 1) {
    printInfo('Skills installed for multiple clients.');
  }

  if (hasError) {
    process.exit(1);
  }
}
