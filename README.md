# Chromaplay

A color palette experimentation tool.

<https://zooce.github.io/chromaplay>

![screenshot](https://github.com/Zooce/chromaplay/blob/main/docs/chromaplay.png)

## Setup

Install [mise](https://mise.jdx.dev/getting-started.html), then:

```bash
mise trust
mise install
mise run dev
```

`mise install` also points git at the committed gitleaks pre-commit hook. A commit that contains a secret fails locally. `mise run gitleaks` scans git history.

`mise run build` writes the production site to `dist`. `mise run serve` previews that build.
