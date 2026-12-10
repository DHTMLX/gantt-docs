---
name: sync-translations
description: Sync the de, ko, ru and zh translations of this docs repo with the English pages - find the out-of-date and missing translations, translate only the changed text with subagents, check, verify, and record the sync. Use when asked to "sync the translations", "update the translations", "translate page X", to check which translations are out of date, or after English pages changed.
---

# Sync translations

This is a Claude Code entry point. Before you take any action, read `.agents/skills/sync-translations/SKILL.md` (from this file: `../../../.agents/skills/sync-translations/SKILL.md`) completely and follow it as the canonical skill. The subagents it names are `.claude/agents/i18n-translator.md` and `.claude/agents/i18n-verifier.md`.
