/**
 * Plugin Command
 *
 * Lists, builds, and installs native Plugin bundles for Antigravity and Claude Code —
 * either the complete 31-skill master plugin (`ferreccio-engineering-suite`) or any of the
 * 6 thematic sub-plugin suites (`ferreccio-scoping-sdd`, `ferreccio-backend-data`, etc.).
 *
 * Target paths:
 *   Antigravity global plugin:     ~/.gemini/config/plugins/<bundle-name>/
 *   Antigravity workspace plugin:  ./.agents/plugins/<bundle-name>/
 *   Claude Code global plugin:     ~/.claude/plugins/<bundle-name>/
 *   Claude Code workspace plugin:  ./.claude/plugins/<bundle-name>/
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

const PLUGIN_CLIENTS = {
  antigravity: {
    label: 'Antigravity',
    globalBase: () => join(homedir(), '.gemini', 'config', 'plugins'),
    workspaceBase: () => join(process.cwd(), '.agents', 'plugins'),
  },
  claude: {
    label: 'Claude Code',
    globalBase: () => join(homedir(), '.claude', 'plugins', 'marketplaces'),
    workspaceBase: () => join(process.cwd(), '.claude', 'plugins', 'marketplaces'),
  },
};

function resolvePluginClients(options = {}) {
  if (options.allClients) return ['antigravity', 'claude'];
  if (options.claude) return ['claude'];
  return ['antigravity'];
}

/**
 * List available plugin bundles (master + thematic sub-bundles).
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
  console.log('\n  🧩 Available Plugin Bundles (Antigravity & Claude Code)\n');

  for (const b of bundles) {
    const tag = b.isMaster ? ' [MASTER ALL-IN-ONE]' : ' [THEMATIC SUITE]';
    console.log(`  📦 ${b.name} (v${masterManifest.version})${tag}`);
    console.log(`     Title:  ${b.displayName}`);
    console.log(`     Skills: ${b.skills.length} (${b.skills.slice(0, 5).join(', ')}${b.skills.length > 5 ? ', ...' : ''})`);
    console.log(`     About:  ${b.description}\n`);
  }
}

/**
 * Install one or more plugin bundles globally or into the active workspace.
 */
export async function installPlugin(bundleName = 'ferreccio-engineering-suite', options = {}) {
  printBanner();
  const { bundles } = loadPluginRegistry();

  const targets =
    bundleName === 'all-suites'
      ? bundles.filter((b) => !b.isMaster).map((b) => b.name)
      : [bundleName || 'ferreccio-engineering-suite'];

  const clients = resolvePluginClients(options);
  const clientLabels = clients.map((c) => PLUGIN_CLIENTS[c].label).join(' + ');
  const scopeLabel = options.workspace ? 'workspace' : 'global';

  console.log(`  Installing ${targets.length} plugin bundle(s) to ${scopeLabel} for ${clientLabels}...\n`);

  let hasError = false;

  for (const client of clients) {
    const clientCfg = PLUGIN_CLIENTS[client];
    const basePluginsDir = options.workspace ? clientCfg.workspaceBase() : clientCfg.globalBase();

    for (const name of targets) {
      const targetDir = join(basePluginsDir, name);

      if (existsSync(targetDir) && !options.force) {
        printWarning(`Plugin "${name}" is already installed for ${clientCfg.label} at:\n    ${targetDir}`);
        console.log('    Pass --force to update/overwrite in-place.\n');
        continue;
      }

      try {
        const built = buildBundleToDirectory(name, targetDir, { clean: true, client });
        printSuccess(`${clientCfg.label} Plugin "${built.name}" (v${built.version}) installed!`);
        console.log(`    📍 Location:   ${built.path}`);
        console.log(`    🧠 Components: ${built.skillCount} bundled skills`);
        if (client === 'antigravity') {
          console.log(`    🔗 Manage UI:  customization://${built.name}\n`);
        } else {
          console.log(`    🚀 Register:   claude plugin marketplace add "${built.path}"`);
          console.log(`    📦 Install:    claude plugin install ${built.name}@${built.name}\n`);
        }
      } catch (err) {
        printError(`Failed to install plugin "${name}" for ${clientCfg.label}: ${err.message}`);
        hasError = true;
      }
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
