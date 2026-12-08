/**
 * Plugin Command
 *
 * Lists, builds, and installs native Antigravity Plugin bundles — either the
 * complete 31-skill master plugin (`ferreccio-engineering-suite`) or any of the
 * 6 thematic sub-plugin suites (`ferreccio-scoping-sdd`, `ferreccio-backend-data`, etc.).
 *
 * Target paths:
 *   Antigravity global plugin:     ~/.gemini/config/plugins/<bundle-name>/
 *   Antigravity workspace plugin:  ./.agents/plugins/<bundle-name>/
 */

import { existsSync } from 'fs';
import { join, resolve } from 'path';
import { homedir } from 'os';
import {
  loadPluginRegistry,
  buildBundleToDirectory,
  buildAllPluginBundles,
} from '../../scripts/build-plugin-bundles.js';
import { printBanner, printSuccess, printError, printWarning, printInfo } from '../utils/helpers.js';

/**
 * List available Antigravity plugin bundles (master + thematic sub-bundles).
 */
export async function listPlugins(options = {}) {
  const { masterManifest, bundles } = loadPluginRegistry();

  if (options.json) {
    console.log(
      JSON.stringify(
        bundles.map((b) => ({
          name: b.name,
          displayName: b.displayName,
          version: masterManifest.version,
          isMaster: Boolean(b.isMaster),
          skillCount: b.skills.length,
          skills: b.skills,
          description: b.description,
        })),
        null,
        2
      )
    );
    return;
  }

  printBanner();
  console.log('\n  🧩 Available Antigravity Plugin Bundles\n');

  for (const b of bundles) {
    const tag = b.isMaster ? ' [MASTER ALL-IN-ONE]' : ' [THEMATIC SUITE]';
    console.log(`  📦 ${b.name} (v${masterManifest.version})${tag}`);
    console.log(`     Title:  ${b.displayName}`);
    console.log(`     Skills: ${b.skills.length} (${b.skills.slice(0, 5).join(', ')}${b.skills.length > 5 ? ', ...' : ''})`);
    console.log(`     About:  ${b.description}\n`);
  }
}

/**
 * Install one or more Antigravity plugin bundles globally or into the active workspace.
 */
export async function installPlugin(bundleName = 'ferreccio-engineering-suite', options = {}) {
  printBanner();
  const { bundles } = loadPluginRegistry();

  const targets =
    bundleName === 'all-suites'
      ? bundles.filter((b) => !b.isMaster).map((b) => b.name)
      : [bundleName || 'ferreccio-engineering-suite'];

  const basePluginsDir = options.workspace
    ? join(process.cwd(), '.agents', 'plugins')
    : join(homedir(), '.gemini', 'config', 'plugins');

  const scopeLabel = options.workspace ? 'workspace (.agents/plugins/)' : 'global (~/.gemini/config/plugins/)';
  console.log(`  Installing ${targets.length} Antigravity plugin bundle(s) to ${scopeLabel}...\n`);

  let hasError = false;

  for (const name of targets) {
    const targetDir = join(basePluginsDir, name);

    if (existsSync(targetDir) && !options.force) {
      printWarning(`Plugin "${name}" is already installed at:\n    ${targetDir}`);
      console.log('    Pass --force to update/overwrite.\n');
      continue;
    }

    try {
      const built = buildBundleToDirectory(name, targetDir, { clean: true });
      printSuccess(`Antigravity Plugin "${built.name}" (v${built.version}) installed!`);
      console.log(`    📍 Location:   ${built.path}`);
      console.log(`    🧠 Components: ${built.skillCount} bundled skills`);
      console.log(`    🔗 Manage UI:  customization://${built.name}\n`);
    } catch (err) {
      printError(`Failed to install plugin "${name}": ${err.message}`);
      hasError = true;
    }
  }

  if (hasError) {
    process.exit(1);
  }
}

/**
 * Build standalone plugin bundle directories for distribution or `agy plugin validate`.
 */
export async function buildPlugins(options = {}) {
  printBanner();
  const outDir = options.out ? resolve(options.out) : resolve(process.cwd(), 'dist', 'plugins');

  try {
    const built = buildAllPluginBundles(outDir, options.bundle || null);
    for (const item of built) {
      printSuccess(`Built ${item.name} v${item.version} (${item.skillCount} skills)`);
      console.log(`    📂 ${item.path}`);
    }
    printInfo(`Generated ${built.length} standalone Antigravity plugin directory(ies).`);
  } catch (err) {
    printError(`Plugin build failed: ${err.message}`);
    process.exit(1);
  }
}
