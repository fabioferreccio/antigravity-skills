#!/usr/bin/env node

/**
 * Antigravity Plugin Bundle Builder
 *
 * Generates standalone, spec-compliant Antigravity Plugin directories from the
 * single canonical `skills/` directory without duplicating files in git.
 *
 * Builds:
 *   - Master bundle: `ferreccio-engineering-suite` (all catalog skills)
 *   - Thematic sub-bundles defined in `config/plugin-bundles.json`
 *
 * Usage:
 *   node scripts/build-plugin-bundles.js                         # Build all bundles into dist/plugins/
 *   node scripts/build-plugin-bundles.js --bundle ferreccio-backend-data
 *   node scripts/build-plugin-bundles.js --out /custom/dir
 */

import { existsSync, mkdirSync, cpSync, rmSync, readdirSync, readFileSync, writeFileSync } from 'fs';
import { join, resolve, dirname, basename } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');
const SKILLS_ROOT = join(ROOT, 'skills');
const MASTER_MANIFEST_PATH = join(ROOT, '.antigravity-plugin', 'plugin.json');
const BUNDLES_CONFIG_PATH = join(ROOT, 'config', 'plugin-bundles.json');
const CATALOG_PATH = join(ROOT, '.agents', 'catalog.json');
const LOGO_SOURCE_PATH = join(ROOT, 'assets', 'logo.svg');

/**
 * Load master plugin manifest, thematic bundle specs, and skill catalog.
 */
export function loadPluginRegistry() {
  const masterManifest = JSON.parse(readFileSync(MASTER_MANIFEST_PATH, 'utf8'));
  const bundlesConfig = JSON.parse(readFileSync(BUNDLES_CONFIG_PATH, 'utf8'));
  const catalog = existsSync(CATALOG_PATH)
    ? JSON.parse(readFileSync(CATALOG_PATH, 'utf8'))
    : { skills: [] };

  const allSkillNames = catalog.skills.map((s) => s.name);

  const masterSpec = {
    name: masterManifest.name,
    displayName: masterManifest.displayName,
    description: masterManifest.description,
    skills: allSkillNames,
    suggestedPrompts: masterManifest.suggestedPrompts || [],
    isMaster: true,
  };

  return {
    masterManifest,
    catalog,
    bundles: [masterSpec, ...bundlesConfig.bundles],
  };
}

/**
 * Generate pre-install Marketplace README.md for a plugin bundle.
 */
function renderBundleReadme(bundleSpec, version, catalogSkills) {
  const rows = bundleSpec.skills
    .map((skillName) => {
      const meta = catalogSkills.find((s) => s.name === skillName);
      const ver = meta ? meta.version : '1.0.0';
      const desc = meta ? meta.description.replace(/\|/g, '\\|') : '';
      return `| \`${skillName}\` | ${ver} | ${desc} |`;
    })
    .join('\n');

  const prompts = (bundleSpec.suggestedPrompts || [])
    .map((p) => `- *"${p}"*`)
    .join('\n');

  return `# ${bundleSpec.displayName} (\`${bundleSpec.name}\`)

> **Version**: ${version} · **Skills Bundled**: ${bundleSpec.skills.length} · **Author**: Fábio Ferreccio

${bundleSpec.description}

## Starter Prompts

${prompts}

## Included Skills (${bundleSpec.skills.length})

| Skill | Version | Description |
|---|---|---|
${rows}

## Installation

\`\`\`bash
# Via Antigravity CLI (local bundle directory)
agy plugin install ./${bundleSpec.name}

# Or via npx helper (installs directly to ~/.gemini/config/plugins/${bundleSpec.name})
npx github:fabioferreccio/antigravity-skills plugin install ${bundleSpec.name}
\`\`\`
`;
}

/**
 * Build a single Antigravity plugin bundle into `targetPluginDir`.
 */
export function buildBundleToDirectory(bundleName, targetPluginDir, options = {}) {
  const { masterManifest, catalog, bundles } = loadPluginRegistry();
  const spec = bundles.find((b) => b.name === bundleName);

  if (!spec) {
    const available = bundles.map((b) => b.name).join(', ');
    throw new Error(`Unknown plugin bundle "${bundleName}". Available bundles: ${available}`);
  }

  if (existsSync(targetPluginDir)) {
    if (options.clean === false) {
      throw new Error(`Target directory already exists: ${targetPluginDir}`);
    }
    // Clean child entries in-place instead of deleting the root folder itself so Windows
    // directory watcher handles held by a running Antigravity IDE never trigger EPERM / Access Denied.
    for (const child of readdirSync(targetPluginDir)) {
      rmSync(join(targetPluginDir, child), { recursive: true, force: true });
    }
  }

  mkdirSync(join(targetPluginDir, 'assets'), { recursive: true });
  mkdirSync(join(targetPluginDir, 'skills'), { recursive: true });

  // 1. Write standard root plugin.json (Antigravity) and/or .claude-plugin/plugin.json (Claude Code)
  if (options.client === 'claude') {
    mkdirSync(join(targetPluginDir, '.claude-plugin'), { recursive: true });
    const repoUrl =
      typeof masterManifest.repository === 'string'
        ? masterManifest.repository
        : masterManifest.repository?.url;
    const claudeManifest = {
      name: spec.name,
      version: masterManifest.version,
      description: spec.description,
      author: masterManifest.author,
      homepage: masterManifest.homepage,
      repository: repoUrl,
      license: 'MIT',
    };
    writeFileSync(
      join(targetPluginDir, '.claude-plugin', 'plugin.json'),
      JSON.stringify(claudeManifest, null, 2) + '\n'
    );

    const claudeMarketplace = {
      $schema: 'https://anthropic.com/claude-code/marketplace.schema.json',
      name: spec.name,
      description: spec.description,
      owner: masterManifest.author,
      metadata: {
        version: masterManifest.version,
        description: `${spec.displayName} — Claude Code local marketplace bundle.`,
      },
      plugins: [
        {
          name: spec.name,
          description: spec.description,
          version: masterManifest.version,
          author: { name: masterManifest.author?.name || 'Fábio Ferreccio' },
          category: 'development',
          source: './',
          homepage: masterManifest.homepage,
        },
      ],
    };
    writeFileSync(
      join(targetPluginDir, '.claude-plugin', 'marketplace.json'),
      JSON.stringify(claudeMarketplace, null, 2) + '\n'
    );
  } else {
    const manifest = {
      $schema: 'https://antigravity.google/schemas/v1/plugin.json',
      name: spec.name,
      displayName: spec.displayName,
      version: masterManifest.version,
      description: spec.description,
      logo: 'assets/logo.svg',
      author: masterManifest.author,
      homepage: masterManifest.homepage,
      repository: masterManifest.repository,
      suggestedPrompts: (spec.suggestedPrompts || []).slice(0, 3),
    };

    writeFileSync(join(targetPluginDir, 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n');
  }

  // 2. Copy bundled square SVG logo
  if (existsSync(LOGO_SOURCE_PATH)) {
    cpSync(LOGO_SOURCE_PATH, join(targetPluginDir, 'assets', 'logo.svg'));
  }

  // 3. Write user-facing Marketplace README.md
  const readme = renderBundleReadme(spec, masterManifest.version, catalog.skills || []);
  writeFileSync(join(targetPluginDir, 'README.md'), readme);

  // 4. Copy each skill cleanly (filtering out node_modules and nested build caches)
  for (const skillName of spec.skills) {
    const srcSkillDir = join(SKILLS_ROOT, skillName);
    if (!existsSync(srcSkillDir)) {
      throw new Error(`Skill "${skillName}" referenced by bundle "${spec.name}" does not exist at ${srcSkillDir}`);
    }
    const destSkillDir = join(targetPluginDir, 'skills', skillName);
    cpSync(srcSkillDir, destSkillDir, {
      recursive: true,
      filter: (src) => {
        const base = basename(src);
        return base !== 'node_modules' && base !== '.git';
      },
    });
  }

  return {
    name: spec.name,
    displayName: spec.displayName,
    version: masterManifest.version,
    skillCount: spec.skills.length,
    path: targetPluginDir,
  };
}

/**
 * Build all bundles (or a filtered single bundle) into `outputRoot`.
 */
export function buildAllPluginBundles(outputRoot = join(ROOT, 'dist', 'plugins'), filterBundle = null) {
  const { bundles } = loadPluginRegistry();
  const targets = filterBundle ? bundles.filter((b) => b.name === filterBundle) : bundles;

  if (targets.length === 0) {
    const available = bundles.map((b) => b.name).join(', ');
    throw new Error(`Unknown bundle "${filterBundle}". Available: ${available}`);
  }

  mkdirSync(outputRoot, { recursive: true });
  const results = [];

  for (const b of targets) {
    const pluginDir = join(outputRoot, b.name);
    results.push(buildBundleToDirectory(b.name, pluginDir, { clean: true }));
  }

  return results;
}

// ─── CLI Entrypoint ─────────────────────────────────────────────
const isDirectExecution = process.argv[1] && resolve(process.argv[1]) === __filename;
if (isDirectExecution) {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out');
  const bundleIdx = args.indexOf('--bundle');
  const outDir = outIdx !== -1 && args[outIdx + 1] ? resolve(args[outIdx + 1]) : join(ROOT, 'dist', 'plugins');
  const targetBundle = bundleIdx !== -1 && args[bundleIdx + 1] ? args[bundleIdx + 1] : null;

  console.log('\n  🧩 Building Antigravity Plugin Bundles...\n');
  try {
    const built = buildAllPluginBundles(outDir, targetBundle);
    for (const item of built) {
      console.log(`  ✅ ${item.name} v${item.version} (${item.skillCount} skills) → ${item.path}`);
    }
    console.log(`\n  🚀 Built ${built.length} Antigravity plugin bundle(s) in: ${outDir}\n`);
  } catch (err) {
    console.error(`\n  ❌ Plugin build failed: ${err.message}\n`);
    process.exit(1);
  }
}
