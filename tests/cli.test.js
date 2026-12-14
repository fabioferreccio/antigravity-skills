/**
 * Integration tests for the CLI commands.
 */
import { execSync } from 'child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { tmpdir } from 'os';
import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { fileURLToPath } from 'url';
import { resolveSkillFromGitTag } from '../cli/commands/install.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');
const CLI_ENTRY = join(ROOT, 'cli', 'index.js');

describe('CLI Commands', () => {
  let tempDir;
  let env;

  const runCLI = (command, additionalOpts = {}) => {
    return execSync(`node "${CLI_ENTRY}" ${command}`, { 
      encoding: 'utf8', 
      cwd: ROOT, 
      env,
      ...additionalOpts
    });
  };

  const runCLIExpectingError = (command) => {
    try {
      execSync(`node "${CLI_ENTRY}" ${command}`, { 
        encoding: 'utf8', 
        cwd: ROOT, 
        env,
        stdio: 'pipe'
      });
      assert.fail('Should have failed');
    } catch (err) {
      if (err.name === 'AssertionError') throw err;
      assert.strictEqual(err.status, 1, 'Process should exit with status 1 on failure');
      return err.stdout + err.stderr;
    }
  };

  before(() => {
    // Create a temporary sandbox directory
    tempDir = mkdtempSync(join(tmpdir(), 'antigravity-cli-test-'));
    
    // Setup a dummy package.json to test local installation hooks without breaking real things
    writeFileSync(join(tempDir, 'package.json'), JSON.stringify({
      name: "test-workspace"
    }));

    env = { 
      ...process.env, 
      USERPROFILE: tempDir, // Mock Windows homedir
      HOME: tempDir         // Mock POSIX homedir
    };
  });

  after(() => {
    // Cleanup sandbox
    if (tempDir && existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('list command should display skills', () => {
    const result = runCLI('list');
    assert.match(result, /software-design-review/, 'List should output software-design-review');
    assert.match(result, /skill-registry-audit/, 'List should output skill-registry-audit');
  });

  it('search command should find matching skills', () => {
    const result = runCLI('search design');
    assert.match(result, /software-design-review/, 'Search for "design" should find software-design-review');
  });

  it('info command should display skill details', () => {
    const result = runCLI('info software-design-review');
    assert.match(result, /software-design-review/, 'Info should display skill name');
    assert.match(result, /Security:/, 'Info should display security sections');
  });

  it('info command should gracefully fail for non-existent skill', () => {
    const output = runCLIExpectingError('info non-existent-skill-1234');
    assert.match(output, /not found/i, 'CLI should inform user that skill was not found gracefully');
  });

  it('doctor command should run health checks', () => {
    const result = runCLI('doctor');
    assert.match(result, /Antigravity Doctor/, 'Doctor should output a report');
  });

  it('install command with "all" should install globally for all clients', () => {
    // Install all skills globally and for all clients
    const result = runCLI('install all --global --all-clients', { cwd: tempDir });

    assert.match(result, /Flag 'all' detected/, 'Should recognize "all" flag');
    assert.match(result, /Antigravity/, 'Should mention Antigravity client');
    assert.match(result, /Claude Code/, 'Should mention Claude Code client');
    assert.match(result, /Codex/, 'Should mention Codex client');

    // Verify paths were created in the mocked homedir (tempDir)
    const antigravityGlobalPath = join(tempDir, '.gemini', 'config', 'skills', 'software-design-review', 'SKILL.md');
    const claudeGlobalPath = join(tempDir, '.claude', 'skills', 'software-design-review', 'SKILL.md');
    const codexGlobalPath = join(tempDir, '.agents', 'skills', 'software-design-review', 'SKILL.md');
    
    assert.ok(existsSync(antigravityGlobalPath), 'Skill should be installed in global antigravity path');
    assert.ok(existsSync(claudeGlobalPath), 'Skill should be installed in global claude path');
    assert.ok(existsSync(codexGlobalPath), 'Skill should be installed in global codex path');
  });

  it('update command should check, update cleanly, and remove stale files', () => {
    const skillDir = join(tempDir, '.gemini', 'config', 'skills', 'software-design-review');
    const skillPath = join(skillDir, 'SKILL.md');
    const staleFile = join(skillDir, 'stale-removed-file.txt');
    const content = readFileSync(skillPath, 'utf8');
    
    try {
      const newContent = content.replace(/version:\s*([^\s]+)/, 'version: 0.0.1');
      writeFileSync(skillPath, newContent);
      writeFileSync(staleFile, 'old file');

      // Run update with --all
      const result = runCLI('update --all', { cwd: tempDir });
      assert.match(result, /Updated software-design-review/, 'Should mention updating software-design-review');
      
      // Verify version is restored and stale file was removed
      const updatedContent = readFileSync(skillPath, 'utf8');
      assert.ok(!updatedContent.includes('version: 0.0.1'), 'Version should no longer be 0.0.1');
      assert.ok(!existsSync(staleFile), 'Stale file from older version should be removed on update');
    } finally {
      // Ensure we restore even if assertions fail
      writeFileSync(skillPath, content);
    }
  });

  it('install should keep package.json untouched by default, support opt-in --save/--setup-postinstall, and deduplicate workspace clients', () => {
    const wsDir = mkdtempSync(join(tmpdir(), 'antigravity-ws-test-'));
    try {
      const pkgPath = join(wsDir, 'package.json');
      writeFileSync(pkgPath, JSON.stringify({ name: 'ws-test', version: '1.0.0' }, null, 2));

      // Default install with --all-clients should not mutate package.json and should deduplicate ./.agents/skills/
      const defaultOut = runCLI('install software-design-review --all-clients', { cwd: wsDir });
      assert.doesNotMatch(defaultOut, /already installed/i, 'Antigravity + Codex shared workspace path should be deduplicated');
      assert.ok(existsSync(join(wsDir, '.agents', 'skills', 'software-design-review', 'SKILL.md')));
      assert.ok(existsSync(join(wsDir, '.claude', 'skills', 'software-design-review', 'SKILL.md')));
      let pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
      assert.strictEqual(pkg.antigravity, undefined, 'Default install must not mutate package.json');
      assert.strictEqual(pkg.scripts, undefined, 'Default install must not add postinstall script');

      // Opt-in --save saves exact version without postinstall
      runCLI('install software-design-review --codex --force --save', { cwd: wsDir });
      pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
      assert.ok(pkg.antigravity?.skills?.['software-design-review'], '--save should record skill version');
      assert.ok(!String(pkg.antigravity.skills['software-design-review']).startsWith('^'), '--save should store exact version');
      assert.strictEqual(pkg.scripts?.postinstall, undefined, '--save alone must not inject postinstall');

      // Opt-in --setup-postinstall adds postinstall hook
      runCLI('install software-design-review --codex --force --setup-postinstall', { cwd: wsDir });
      pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
      assert.match(pkg.scripts?.postinstall || '', /antigravity-skills install/, '--setup-postinstall should configure postinstall');
    } finally {
      if (existsSync(wsDir)) rmSync(wsDir, { recursive: true, force: true });
    }
  });

  it('install should resolve historical versions from git tags and fail cleanly for missing versions', () => {
    const failOut = runCLIExpectingError('install clean-architecture@9.9.9 --global');
    assert.match(failOut, /Could not resolve "clean-architecture@9\.9\.9"/);

    const resolved = resolveSkillFromGitTag('clean-architecture', '1.2.0', ROOT);
    assert.ok(resolved, 'Should resolve clean-architecture@1.2.0 from historical git tag');
    try {
      assert.strictEqual(resolved.tag, 'v1.2.0');
      assert.ok(existsSync(join(resolved.stagingDir, 'SKILL.md')), 'Extracted snapshot should include SKILL.md');
    } finally {
      resolved.cleanup();
    }
  });

  it('plugin list and plugin install commands should manage Antigravity plugin bundles', () => {
    const listJson = JSON.parse(runCLI('plugin list --json'));
    assert.ok(Array.isArray(listJson) && listJson.length >= 7, 'Should list master + 6 thematic plugin bundles');
    assert.ok(listJson.some((b) => b.name === 'ferreccio-engineering-suite' && b.isMaster), 'Master bundle present');

    const installResult = runCLI('plugin install ferreccio-scoping-sdd', { cwd: tempDir });
    assert.match(installResult, /ferreccio-scoping-sdd/, 'Should confirm installing ferreccio-scoping-sdd');

    const installedPluginManifest = join(
      tempDir,
      '.gemini',
      'config',
      'plugins',
      'ferreccio-scoping-sdd',
      'plugin.json'
    );
    const installedScopeSkill = join(
      tempDir,
      '.gemini',
      'config',
      'plugins',
      'ferreccio-scoping-sdd',
      'skills',
      'feature-specification',
      'SKILL.md'
    );

    assert.ok(existsSync(installedPluginManifest), 'Bundled plugin.json should exist in global plugins directory');
    assert.ok(existsSync(installedScopeSkill), 'Bundled feature-specification SKILL.md should exist inside plugin');

    // Also verify --claude --force plugin install into marketplaces/ with marketplace.json
    const claudeResult = runCLI('plugin install ferreccio-scoping-sdd --claude --force', { cwd: tempDir });
    assert.match(claudeResult, /Claude Code Plugin "ferreccio-scoping-sdd"/, 'Should install Claude Code plugin');
    const claudeManifest = join(
      tempDir,
      '.claude',
      'plugins',
      'marketplaces',
      'ferreccio-scoping-sdd',
      '.claude-plugin',
      'plugin.json'
    );
    const claudeMarketplace = join(
      tempDir,
      '.claude',
      'plugins',
      'marketplaces',
      'ferreccio-scoping-sdd',
      '.claude-plugin',
      'marketplace.json'
    );
    assert.ok(existsSync(claudeManifest), 'Bundled .claude-plugin/plugin.json should exist in Claude marketplaces dir');
    assert.ok(existsSync(claudeMarketplace), 'Bundled .claude-plugin/marketplace.json should exist in Claude marketplaces dir');
  });
});
