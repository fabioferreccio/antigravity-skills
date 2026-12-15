# {{RULE_TOPIC}}

<!-- Workspace rule file: .agents/rules/*.md
     Keep <= 60 lines. Use Trigger -> Must -> Never -> Verify + concrete repo anchors. -->

## Scope & Trigger

- **Applies when**: {{WHEN_ENFORCED}}

## Enforceable Rules

{{RULE_CONTENT}}
<!-- Format:
- **IF** touching `<glob/layer>` → **MUST** `<concrete action using repo symbol>` → **NEVER** `<forbidden pattern>`
-->

## Golden-Path Example (From This Repo)

- **Reference**: `{{GOLDEN_PATH_FILE}}`

```{{CODE_LANG}}
// WRONG: {{WRONG_WHY}}
{{WRONG_SNIPPET}}

// RIGHT: {{RIGHT_WHY}}
{{RIGHT_SNIPPET}}
```

## Verification & Exceptions

- **Verify before done**: `{{VERIFY_COMMAND}}`
- **Exceptions**: {{EXCEPTIONS}}
