# {{RULE_TOPIC}}

<!-- Claude Code rule file — .claude/rules/*.md (No YAML frontmatter, <= 60 lines). -->

## Trigger

- {{RULE_CONTEXT}}

## Mandatory Requirements

{{RULE_REQUIREMENTS}}
<!-- Use conditional rules: IF <scope> -> MUST <pattern> / NEVER <anti-pattern> -->

## Examples (`{{GOLDEN_PATH_FILE}}`)

✅ Correct:
```{{CODE_LANG}}
{{RIGHT_SNIPPET}}
```

❌ Incorrect:
```{{CODE_LANG}}
{{WRONG_SNIPPET}}
```

## Verify Before Done

- Run: `{{VERIFY_COMMAND}}`
