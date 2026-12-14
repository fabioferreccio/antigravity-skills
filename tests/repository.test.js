/**
 * Repository-level tests for the validation and catalog sync scripts.
 */
import { execSync } from 'child_process';
import { existsSync, readFileSync, mkdirSync, writeFileSync, rmSync, mkdtempSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { fileURLToPath } from 'url';
import { tmpdir } from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');

describe('Validation & Catalog Scripts - Isolated Fixtures', () => {
  let tempRoot;
  let env;

  const runScript = (script, additionalArgs = '') => {
    return execSync(`node "scripts/${script}" ${additionalArgs}`, { 
      cwd: ROOT, 
      encoding: 'utf8', 
      env 
    });
  };

  const runScriptExpectingError = (script, additionalArgs = '') => {
    try {
      execSync(`node "scripts/${script}" ${additionalArgs}`, { 
        cwd: ROOT, 
        encoding: 'utf8', 
        env,
        stdio: 'pipe'
      });
      assert.fail('Should have failed');
    } catch (err) {
      if (err.name === 'AssertionError') throw err;
      return err.stdout + err.stderr;
    }
  };

  before(() => {
    // Create temporary fixtures
    tempRoot = mkdtempSync(join(tmpdir(), 'repo-test-'));
    const skillsDir = join(tempRoot, '.agents', 'skills');
    const catalogPath = join(tempRoot, '.agents', 'catalog.json');
    mkdirSync(skillsDir, { recursive: true });

    env = { 
      ...process.env, 
      ANTIGRAVITY_SKILLS_ROOT: skillsDir,
      ANTIGRAVITY_CATALOG_PATH: catalogPath
    };

    // 1. Valid skill
    const validSkill = join(skillsDir, 'valid-skill');
    mkdirSync(join(validSkill, 'examples'), { recursive: true });
    mkdirSync(join(validSkill, 'tests'), { recursive: true });
    writeFileSync(join(validSkill, 'examples', 'example.txt'), 'test');
    writeFileSync(join(validSkill, 'tests', 'test.txt'), 'test');
    writeFileSync(join(validSkill, 'README.md'), '# Valid Skill');
    writeFileSync(join(validSkill, 'SKILL.md'), `---\nname: valid-skill\ndescription: A valid skill\nversion: 1.0.0\nauthor: Test\ntags:\n  - test\n---\nValid`);

    // 2. Malformed Frontmatter skill
    const malformedSkill = join(skillsDir, 'malformed-skill');
    mkdirSync(join(malformedSkill, 'examples'), { recursive: true });
    mkdirSync(join(malformedSkill, 'tests'), { recursive: true });
    writeFileSync(join(malformedSkill, 'examples', 'example.txt'), 'test');
    writeFileSync(join(malformedSkill, 'tests', 'test.txt'), 'test');
    writeFileSync(join(malformedSkill, 'README.md'), '# Malformed');
    writeFileSync(join(malformedSkill, 'SKILL.md'), `This file has no frontmatter.`);

    // 3. Missing files skill
    const missingFilesSkill = join(skillsDir, 'missing-skill');
    mkdirSync(missingFilesSkill, { recursive: true });
    writeFileSync(join(missingFilesSkill, 'SKILL.md'), `---\nname: missing-skill\ndescription: missing\nversion: 1.0.0\nauthor: Test\ntags:\n  - test\n---\nMissing`);
  });

  after(() => {
    if (tempRoot) rmSync(tempRoot, { recursive: true, force: true });
  });

  describe('Validation Script', () => {
    it('should fail validation when files are missing', () => {
      const output = runScriptExpectingError('validate.js');
      assert.match(output, /missing-skill\/README.md is MISSING/);
      assert.match(output, /missing-skill\/examples\/ is MISSING/);
    });

    it('should fail validation when frontmatter is invalid', () => {
      const output = runScriptExpectingError('validate.js', '--frontmatter');
      assert.match(output, /malformed-skill\/SKILL.md has NO valid YAML frontmatter/);
    });

    it('should pass structure validation for valid skills', () => {
      const output = runScriptExpectingError('validate.js', '--structure');
      assert.match(output, /valid-skill\/SKILL.md exists/);
      assert.match(output, /valid-skill\/examples\/ exists and is not empty/);
    });

    it('should accept portable metadata frontmatter and reject hardcoded .agents/skills/ paths or >1024 char descriptions', () => {
      const portRoot = mkdtempSync(join(tmpdir(), 'portable-test-'));
      try {
        const pSkills = join(portRoot, 'skills');
        const okSkill = join(pSkills, 'portable-skill');
        mkdirSync(join(okSkill, 'examples'), { recursive: true });
        mkdirSync(join(okSkill, 'tests'), { recursive: true });
        writeFileSync(join(okSkill, 'examples', 'ex.md'), 'ex');
        writeFileSync(join(okSkill, 'tests', 't.md'), 't');
        writeFileSync(join(okSkill, 'README.md'), '# Portable');
        writeFileSync(
          join(okSkill, 'SKILL.md'),
          `---\nname: portable-skill\ndescription: Validates portable metadata.\nmetadata:\n  version: "1.0.0"\n  author: Test\n  tags:\n    - test\n---\nUse scripts/run.js relative to this skill.`
        );

        const okOut = execSync('node "scripts/validate.js" --frontmatter', {
          cwd: ROOT,
          encoding: 'utf8',
          env: { ...process.env, ANTIGRAVITY_SKILLS_ROOT: pSkills },
        });
        assert.match(okOut, /portable-skill: version "1\.0\.0" is valid semver/);
        assert.match(okOut, /portable-skill: SKILL\.md body has no hardcoded "\.agents\/skills\/" paths/);

        // Now add hardcoded path and oversized description
        const longDesc = 'x'.repeat(1030);
        writeFileSync(
          join(okSkill, 'SKILL.md'),
          `---\nname: portable-skill\ndescription: ${longDesc}\nmetadata:\n  version: "1.0.0"\n  author: Test\n  tags:\n    - test\n---\nRun python .agents/skills/portable-skill/scripts/run.py`
        );

        try {
          execSync('node "scripts/validate.js" --frontmatter', {
            cwd: ROOT,
            encoding: 'utf8',
            env: { ...process.env, ANTIGRAVITY_SKILLS_ROOT: pSkills },
            stdio: 'pipe',
          });
          assert.fail('Should fail for >1024 description and hardcoded path');
        } catch (err) {
          if (err.name === 'AssertionError') throw err;
          const out = err.stdout + err.stderr;
          assert.match(out, /exceeds 1,024-char Agent Skills limit/);
          assert.match(out, /contains hardcoded "\.agents\/skills\/" path/);
        }
      } finally {
        rmSync(portRoot, { recursive: true, force: true });
      }
    });
  });

  describe('Catalog Sync Script', () => {
    it('should generate a valid catalog.json skipping malformed ones', () => {
      runScript('sync-catalog.js');
      const catalogPath = join(tempRoot, '.agents', 'catalog.json');
      assert.ok(existsSync(catalogPath), 'catalog.json should exist');

      const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
      assert.ok(catalog.skills, 'catalog should have skills array');
      // valid-skill and missing-skill have valid frontmatter
      assert.strictEqual(catalog.skills.length, 2, 'Should index 2 valid frontmatters');
      assert.ok(catalog.skills.find(s => s.name === 'valid-skill'));
      assert.ok(catalog.skills.find(s => s.name === 'missing-skill'));
    });

    it('should be idempotent and preserve timestamp when metadata has not changed', async () => {
      const catalogPath = join(tempRoot, '.agents', 'catalog.json');
      const firstCatalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
      await new Promise((r) => setTimeout(r, 25));
      const secondOut = runScript('sync-catalog.js');
      const secondCatalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
      assert.match(secondOut, /already up to date/);
      assert.strictEqual(secondCatalog.generated, firstCatalog.generated, 'Timestamp must be preserved when unchanged');
    });
  });

  describe('README Parity & Version Bump Checks', () => {
    it('should fail --readme-check when a skill is missing or version mismatches in README.md', () => {
      const readmePath = join(tempRoot, 'README.md');
      writeFileSync(
        readmePath,
        `# Test\n| Skill | Version | Description | Tags |\n|---|---|---|---|\n| \`valid-skill\` | 0.9.0 | Old version | test |\n`
      );
      const readmeEnv = { ...env, ANTIGRAVITY_README_PATH: readmePath };
      try {
        execSync(`node "scripts/validate.js" --readme-check`, { cwd: ROOT, encoding: 'utf8', env: readmeEnv, stdio: 'pipe' });
        assert.fail('Should have failed --readme-check');
      } catch (err) {
        if (err.name === 'AssertionError') throw err;
        const out = err.stdout + err.stderr;
        assert.match(out, /valid-skill: README\.md version \(0\.9\.0\) does NOT match SKILL\.md version \(1\.0\.0\)/);
        assert.match(out, /missing-skill is MISSING from the Available Skills table/);
      }
    });

    it('should enforce semver bumps on modified skills in a git repo', () => {
      const gitTemp = mkdtempSync(join(tmpdir(), 'git-ver-test-'));
      try {
        const gSkills = join(gitTemp, '.agents', 'skills');
        const sDir = join(gSkills, 'alpha-skill');
        mkdirSync(join(sDir, 'examples'), { recursive: true });
        mkdirSync(join(sDir, 'tests'), { recursive: true });
        writeFileSync(join(sDir, 'examples', 'ex.md'), 'ex');
        writeFileSync(join(sDir, 'tests', 't.md'), 't');
        writeFileSync(join(sDir, 'README.md'), '# Alpha');
        writeFileSync(
          join(sDir, 'SKILL.md'),
          `---\nname: alpha-skill\ndescription: Alpha\nversion: 1.0.0\nauthor: Test\ntags:\n  - test\n---\nBody v1`
        );

        execSync('git init', { cwd: gitTemp, stdio: 'ignore' });
        execSync('git config user.email "test@example.com"', { cwd: gitTemp, stdio: 'ignore' });
        execSync('git config user.name "Test"', { cwd: gitTemp, stdio: 'ignore' });
        execSync('git add . && git commit -m "chore: init"', { cwd: gitTemp, stdio: 'ignore' });

        // Modify skill WITHOUT bumping version
        writeFileSync(join(sDir, 'README.md'), '# Alpha Updated');
        execSync('git add . && git commit -m "docs: update without bump"', { cwd: gitTemp, stdio: 'ignore' });

        const gitEnv = {
          ...process.env,
          ANTIGRAVITY_SKILLS_ROOT: gSkills,
          ANTIGRAVITY_GIT_CWD: gitTemp,
          ANTIGRAVITY_BASE_REF: 'HEAD~1',
        };

        try {
          execSync(`node "scripts/validate.js" --version-bump-required`, {
            cwd: ROOT,
            encoding: 'utf8',
            env: gitEnv,
            stdio: 'pipe',
          });
          assert.fail('Should have failed when version was not bumped');
        } catch (err) {
          if (err.name === 'AssertionError') throw err;
          assert.match(err.stdout + err.stderr, /alpha-skill: .*was NOT bumped above 1\.0\.0/);
        }

        // Now bump version to 1.1.0 -> should pass!
        writeFileSync(
          join(sDir, 'SKILL.md'),
          `---\nname: alpha-skill\ndescription: Alpha\nversion: 1.1.0\nauthor: Test\ntags:\n  - test\n---\nBody v2`
        );
        execSync('git add . && git commit -m "feat: bump to 1.1.0"', { cwd: gitTemp, stdio: 'ignore' });

        const passOut = execSync(`node "scripts/validate.js" --version-bump-required`, {
          cwd: ROOT,
          encoding: 'utf8',
          env: gitEnv,
        });
        assert.match(passOut, /alpha-skill: version bumped 1\.0\.0 → 1\.1\.0/);
      } finally {
        rmSync(gitTemp, { recursive: true, force: true });
      }
    });
  });

  describe('Empty State', () => {
    it('should fail validate if skills directory is empty', () => {
      const emptyDir = mkdtempSync(join(tmpdir(), 'empty-'));
      const emptyEnv = { ...env, ANTIGRAVITY_SKILLS_ROOT: emptyDir };
      try {
        execSync(`node "scripts/validate.js"`, { cwd: ROOT, encoding: 'utf8', env: emptyEnv, stdio: 'pipe' });
        assert.fail('Should have failed');
      } catch (err) {
        if (err.name === 'AssertionError') throw err;
        assert.match(err.stdout + err.stderr, /No skill directories found/);
      }
      rmSync(emptyDir, { recursive: true, force: true });
    });
  });
});
