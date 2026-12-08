# Project skills

| Skill                                                                                            | Vendored version | License                                            |
| ------------------------------------------------------------------------------------------------ | ---------------- | -------------------------------------------------- |
| [Impeccable](https://github.com/pbakaus/impeccable/tree/skill-v4.13.2/.claude/skills/impeccable) | 4.13.2           | [Apache 2.0](../.claude/skills/impeccable/LICENSE) |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/v2.15.0)            | CLI 2.15.0       | [MIT](../.claude/skills/ui-ux-pro-max/LICENSE)     |

The design skills are the public frontend bundles used in the base project. Codex reads them through the relative symlink at `.agents/skills`. Claude Code reads `.claude/skills` directly. The app and CI build independently of the skills.

From the repo root, search the design reference with Python 3:

```sh
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "accessible color form" --domain ux
```

Review a running page with the pinned Impeccable launcher:

```sh
.claude/skills/impeccable/scripts/impeccable detect http://localhost:3000
```

The launcher can download its engine on first use. Check reported findings in the page. When refreshing either bundle, review the upstream release, keep its license and update the version above.
