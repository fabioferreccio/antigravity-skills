/**
 * Shared SKILL.md frontmatter parser and portable metadata extractor.
 *
 * Supports both legacy top-level registry fields and portable Agent Skills
 * frontmatter where registry metadata lives under `metadata:`.
 */

import { parse as parseYaml } from 'yaml';

const FRONTMATTER_REGEX = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

/**
 * Parse YAML frontmatter from SKILL.md content.
 *
 * @param {string} content
 * @returns {object|null}
 */
export function parseFrontmatter(content) {
  if (typeof content !== 'string') return null;
  const match = content.match(FRONTMATTER_REGEX);
  if (!match) return null;

  try {
    const parsed = parseYaml(match[1]);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Return the Markdown body of SKILL.md without its YAML frontmatter block.
 *
 * @param {string} content
 * @returns {string}
 */
export function getSkillBody(content) {
  if (typeof content !== 'string') return '';
  return content.replace(FRONTMATTER_REGEX, '');
}

/**
 * Extract normalized Skill metadata, preferring `fm.metadata.*` and falling
 * back to legacy top-level registry keys.
 *
 * @param {object|null} fm
 * @returns {object}
 */
export function extractSkillMetadata(fm) {
  if (!fm || typeof fm !== 'object') {
    return {
      name: undefined,
      description: '',
      version: undefined,
      author: undefined,
      tags: [],
      scope: 'workspace',
      triggers: [],
      tools: [],
      security: undefined,
      compatibility: undefined,
      license: undefined,
      allowedTools: undefined,
      metadata: {},
    };
  }

  const meta = fm.metadata && typeof fm.metadata === 'object' && !Array.isArray(fm.metadata)
    ? fm.metadata
    : {};

  const rawVersion = meta.version !== undefined ? meta.version : fm.version;
  const version = rawVersion !== undefined && rawVersion !== null ? String(rawVersion).trim() : undefined;
  const author = meta.author !== undefined ? meta.author : fm.author;
  const rawTags = meta.tags !== undefined ? meta.tags : fm.tags;
  const tags = Array.isArray(rawTags) ? rawTags.map((t) => String(t)) : [];
  const scope = (meta.scope !== undefined ? meta.scope : fm.scope) || 'workspace';
  const rawTriggers = meta.triggers !== undefined ? meta.triggers : fm.triggers;
  const triggers = Array.isArray(rawTriggers) ? rawTriggers.map((t) => String(t)) : [];
  const rawTools = meta.tools !== undefined ? meta.tools : fm.tools;
  const tools = Array.isArray(rawTools) ? rawTools.map((t) => String(t)) : [];
  const rawSecurity = meta.security !== undefined ? meta.security : fm.security;
  const security =
    rawSecurity && typeof rawSecurity === 'object' && !Array.isArray(rawSecurity) && Object.keys(rawSecurity).length > 0
      ? rawSecurity
      : undefined;

  return {
    name: fm.name !== undefined ? String(fm.name).trim() : undefined,
    description: typeof fm.description === 'string' ? fm.description.trim() : '',
    version,
    author: author !== undefined && author !== null ? String(author).trim() : undefined,
    tags,
    scope: String(scope).trim(),
    triggers,
    tools,
    security,
    compatibility: typeof fm.compatibility === 'string' ? fm.compatibility.trim() : undefined,
    license: typeof fm.license === 'string' ? fm.license.trim() : undefined,
    allowedTools: fm['allowed-tools'],
    metadata: meta,
  };
}
