/**
 * Doctor Command
 *
 * Diagnoses the Antigravity, Claude Code, and Codex installation and reports
 * configuration issues, directory availability, and version details.
 */

import { existsSync, readdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { homedir } from 'os';
import { fileURLToPath } from 'url';
import { printBanner, loadCatalog } from '../utils/helpers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Run diagnostic checks.
 */
export async function doctor() {
  printBanner();
  console.log('\n  🩺 Antigravity Doctor — Diagnosing your installation...\n');

  const checks = [];
  let passed = 0;
  let failed = 0;
  let warned = 0;

  // ─── Check 1: Node.js version ──────────────────────────────────
  const nodeVersion = process.versions.node;
  const [major] = nodeVersion.split('.').map(Number);
  if (major >= 18) {
    checks.push({ name: 'Node.js version', status: '🟢 Pass', detail: `v${nodeVersion}` });
    passed++;
  } else {
    checks.push({ name: 'Node.js version', status: '🔴 Fail', detail: `v${nodeVersion} (requires >=18)` });
    failed++;
  }

  // ─── Check 2: Client skill directories ─────────────────────────
  const dirChecks = [
    { name: 'Antigravity/Codex workspace dir', path: join(process.cwd(), '.agents', 'skills') },
    { name: 'Antigravity global dir', path: join(homedir(), '.gemini', 'config', 'skills') },
    { name: 'Claude workspace dir', path: join(process.cwd(), '.claude', 'skills') },
    { name: 'Claude global dir', path: join(homedir(), '.claude', 'skills') },
    { name: 'Codex global dir', path: join(homedir(), '.agents', 'skills') },
  ];

  for (const dc of dirChecks) {
    if (existsSync(dc.path)) {
      const count = readdirSync(dc.path, { withFileTypes: true }).filter((d) => d.isDirectory()).length;
      checks.push({ name: dc.name, status: '🟢 Pass', detail: `${dc.path} (${count} skills)` });
      passed++;
    } else {
      checks.push({ name: dc.name, status: '🟡 Warning', detail: `Not found: ${dc.path}` });
      warned++;
    }
  }

  // ─── Check 3: Catalog file ────────────────────────────────────
  try {
    const catalog = loadCatalog();
    checks.push({ name: 'Catalog file', status: '🟢 Pass', detail: `${catalog.total_skills} skills indexed` });
    passed++;
  } catch {
    checks.push({ name: 'Catalog file', status: '🔴 Fail', detail: 'catalog.json not found or invalid' });
    failed++;
  }

  // ─── Check 4: Package & Manifest versions ─────────────────────
  try {
    const rootDir = join(__dirname, '..', '..');
    const pkg = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'));
    checks.push({ name: 'Package version', status: '🟢 Pass', detail: `v${pkg.version}` });
    passed++;
  } catch {
    checks.push({ name: 'Package version', status: '🔴 Fail', detail: 'package.json not found' });
    failed++;
  }

  // ─── Output Results ───────────────────────────────────────────
  const nameWidth = Math.max(...checks.map((c) => c.name.length)) + 2;
  const statusWidth = 12;

  console.log(`  ${'Check'.padEnd(nameWidth)} ${'Status'.padEnd(statusWidth)} Details`);
  console.log(`  ${'─'.repeat(nameWidth)} ${'─'.repeat(statusWidth)} ${'─'.repeat(50)}`);

  checks.forEach((c) => {
    console.log(`  ${c.name.padEnd(nameWidth)} ${c.status.padEnd(statusWidth)} ${c.detail}`);
  });

  console.log('');
  console.log(`  ✅ Passed: ${passed}  ⚠️ Warnings: ${warned}  ❌ Failed: ${failed}`);

  if (failed > 0) {
    console.log('\n  Some checks failed. Please fix the issues above.');
    process.exit(1);
  } else if (warned > 0) {
    console.log('\n  Some warnings detected. These are optional client directories.');
  } else {
    console.log('\n  Everything looks great! Your installation is healthy. 🚀');
  }
  console.log('');
}
