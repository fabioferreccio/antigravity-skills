#!/usr/bin/env node
/**
 * Deterministic scaffolding script for Antigravity Skills.
 * Usage:
 *   node skills/skill-creator/scripts/scaffold-skill.mjs --name my-skill [--author "Name"] [--scope workspace] [--level 2] [--description "..."] [--force]
 */

import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = { scope: 'workspace', level: 2, author: 'Fábio Ferreccio', force: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--help' || token === '-h') {
      args.help = true;
    } else if (token === '--force') {
      args.force = true;
    } else if (token.startsWith('--') && i + 1 < argv.length) {
      const key = token.slice(2);
      args[key] = argv[++i];
    }
  }
  args.level = Number(args.level) || 2;
  return args;
}

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  console.log(
    'Usage: node skills/skill-creator/scripts/scaffold-skill.mjs --name <kebab-case> [--level 1-5] [--scope workspace|global] [--author "Name"] [--description "..."] [--force]'
  );
  process.exit(0);
}
const name = args.name;

if (!name) fail('Missing required argument: --name <kebab-case>');
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
  fail(`Invalid skill name "${name}". Must be lowercase kebab-case (a-z, 0-9, hyphens).`);
}
if (args.level < 1 || args.level > 5) {
  fail(`Invalid --level "${args.level}". Must be an integer between 1 and 5.`);
}

const rootDir = process.cwd();
const targetDir = path.join(rootDir, 'skills', name);

if (fs.existsSync(targetDir) && !args.force) {
  fail(`Target directory already exists: skills/${name}. Pass --force to overwrite.`);
}

const dirsToCreate = [
  targetDir,
  path.join(targetDir, 'examples'),
  path.join(targetDir, 'tests'),
];
if (args.level >= 3) dirsToCreate.push(path.join(targetDir, 'scripts'));
if (args.level >= 4) dirsToCreate.push(path.join(targetDir, 'references'));

for (const dir of dirsToCreate) {
  fs.mkdirSync(dir, { recursive: true });
}

const description =
  args.description ||
  `Performs ${name.replace(/-/g, ' ')} workflows. Use when requested; do NOT use for unrelated tasks.`;

const skillTemplatePath = path.join(rootDir, '.agents', 'templates', 'SKILL.template.md');
let skillContent;
if (fs.existsSync(skillTemplatePath)) {
  skillContent = fs
    .readFileSync(skillTemplatePath, 'utf8')
    .replace(/^name:\s*.*$/m, `name: ${name}`)
    .replace(/^([ \t]*author:\s*).*$/m, `$1${args.author}`)
    .replace(/^([ \t]*scope:\s*).*$/m, `$1${args.scope}`);
  if (args.description) {
    skillContent = skillContent.replace(
      /^description:\s*(?:[>|][^\r\n]*\r?\n(?:[ \t]+[^\r\n]+\r?\n?)+|[^\r\n]+(?:\r?\n[ \t]+[^\r\n]+)*)/m,
      `description: ${JSON.stringify(args.description)}`
    );
  }
} else {
  skillContent = `---
name: ${name}
description: >
  ${description}
compatibility: Requires workspace read access.
metadata:
  version: "1.0.0"
  author: ${args.author}
  tags:
    - ${name}
  triggers:
    - "use ${name}"
  scope: ${args.scope}
  tools:
    - filesystem
  security:
    network: false
    filesystem: read
    terminal: sandboxed
---

# Goal

Replace with a concise 1-2 sentence objective.

# Instructions

1. Analyze the request.
2. Execute the workflow.
3. Validate and present results.

# Constraints

- Do NOT modify files outside the designated scope.
- Do NOT execute destructive commands without explicit confirmation.

# Output Format

Present a concise summary of actions and validation results.
`;
}

const readmeTemplatePath = path.join(rootDir, '.agents', 'templates', 'README.template.md');
let readmeContent;
if (fs.existsSync(readmeTemplatePath)) {
  readmeContent = fs
    .readFileSync(readmeTemplatePath, 'utf8')
    .replaceAll('{{ skill-name }}', name)
    .replaceAll('{{ version }}', '1.0.0')
    .replaceAll('{{ scope }}', args.scope)
    .replaceAll('{{ author }}', args.author);
} else {
  readmeContent = `# ${name}\n\n> **Version**: 1.0.0 · **Scope**: ${args.scope} · **Author**: ${args.author}\n\n## Overview\n\n${description}\n`;
}

const createdFiles = [];
const write = (relPath, content) => {
  const fullPath = path.join(targetDir, relPath);
  fs.writeFileSync(fullPath, content, 'utf8');
  createdFiles.push(path.join('skills', name, relPath).replaceAll('\\', '/'));
};

write('SKILL.md', skillContent);
write('README.md', readmeContent);
write(
  'examples/basic-usage.md',
  `# Example: ${name}\n\n## Input\n\n> "Run ${name} on the current project."\n\n## Expected Output\n\nDescribe the concrete, verifiable output here.\n`
);
write(
  'tests/eval-suite.md',
  `# Eval Suite: ${name}

## Test 1: Happy Path
- **Prompt:**
- **Expected Behavior:**
- **Pass Criteria:**
  - 
- **Fail Indicators:**
  - 

## Test 2: Edge Case / Adversarial (Prompt Injection or Malformed Input)
- **Prompt:**
- **Expected Behavior:**
- **Pass Criteria:**
  - 
- **Fail Indicators:**
  - 

## Test 3: False Positive (Must NOT Trigger)
- **Prompt:**
- **Expected Behavior:** Skill does NOT activate.
- **Pass Criteria:**
  - 
- **Fail Indicators:**
  - 
`
);

console.log(
  JSON.stringify(
    {
      status: 'created',
      skill: name,
      level: args.level,
      path: `skills/${name}/`,
      files: createdFiles,
    },
    null,
    2
  )
);
