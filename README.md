# @koumoul/doc

Preview and export professional A4 documents from Markdown.

`@koumoul/doc` turns a single Markdown file into a polished, print-ready document with a title page, table of contents, syntax-highlighted code blocks, Mermaid diagrams, and PDF export.

## Requirements

Node.js >= 23.6.0

## Installation

```bash
npm install @koumoul/doc
```

## Usage

The CLI exposes two commands:

```bash
# Live preview with hot reload
koumoul-doc dev document.md

# Export to PDF
koumoul-doc export document.md
```

### Options

| Option | Default | Description |
|--------|---------|-------------|
| `--port` | `5173` | Dev server port (`dev` only) |
| `--output` | auto | Output PDF path (`export` only) |

## Markdown features

### Frontmatter

YAML frontmatter controls the title page and document options:

```yaml
---
title: My Document
version: "1.0"
date: "2025-01-15"
description: A brief summary shown on the title page.
warning: Displayed as a red warning box on the title page.
toc: true
tocLevels: 2
theme: koumoul
---
```

All fields are optional. Omitting `version` displays a draft warning. `tocLevels` controls how many heading levels are shown in the table of contents (default `2` — `h2` as level 1 and `h3` as level 2, since `h1` is reserved for the generated title page).

### Orientation

Documents are portrait A4 by default. Set `orientation: landscape` in the frontmatter to swap the sheet to 297 × 210 mm — handy for wide tables and diagrams. The whole document uses a single orientation.

```yaml
---
title: Document en paysage
orientation: landscape
---
```

### Layouts

The `layout` field selects the shape of the document (default `report`):

| Layout | First page | Table of contents | Heading numbers | Footer |
|--------|------------|-------------------|-----------------|--------|
| `report` | generated title page | rendered unless `toc: false` | `2.1 - Title` | document title and page counter |
| `compact` | title, version, date, description and logo in a header band, content starts right below | never rendered | `2.1 - Title` | document title and page counter |
| `letterhead` | issuer header band, content starts right below | never rendered | none | legal mentions, page counter only past one page |

`compact` suits working documents of a few pages, where a full title page would be out of proportion. It reads the same `title`, `version`, `date`, `description` and `warning` fields as `report`, without the draft warning when `version` or `date` is missing.

```yaml
---
layout: compact
title: Compte rendu d'atelier
version: "1.0"
date: "2026-08-13"
description: Décisions prises et points à valider.
---
```

`letterhead` suits short official documents — attestations, cover letters, notes — that usually fit a single page but keep paginating when they don't. The header is printed on the first page only, the legal mentions on every page.

```yaml
---
layout: letterhead
title: Attestation de conformité
reference: "2026-014"
place: Vannes
date: "2026-08-13"
---
```

| Field | Rendered as |
|-------|-------------|
| `reference` | `Réf. 2026-014`, right-aligned above the title |
| `place` + `date` | `Fait à Vannes, le 13/08/2026` (either one alone works: `Fait à Vannes` / `Le 13/08/2026`) |
| `title` | centred heading below the reference block |

The issuer identity — logo, name, address lines and the legal mentions printed in the footer — comes from the theme, not from the document. The `koumoul` theme carries Koumoul's; `minimal` carries none, so a `letterhead` document on `minimal` renders the reference block and title without a header band. `version`, `description` and `warning` are ignored in this layout.

Run `npm run dev:letterhead` to preview `examples/letterhead.md`.

### Page breaks

Use a horizontal rule to insert a page break:

```markdown
---
```

### Sub-document includes

A line whose sole content is `@<relative-path>` is replaced by the contents of the referenced Markdown file. Includes can be nested — each file may include its own sub-documents. Image URLs and `@` includes inside a sub-document are resolved **relative to that sub-document's directory**, so sub-files stay self-contained and can be edited in isolation.

```text
book.md
chapters/
  overview.md       # contains  @./deeper/deep-dive.md  and  ![](./diagram.svg)
  diagram.svg
  deeper/
    deep-dive.md    # contains  ![](./icon.svg)
    icon.svg
```

```markdown
# My Book

@./chapters/overview.md
```

Notes:

- Paths must stay inside the root document's directory; `../` escapes are rejected.
- Frontmatter in sub-documents is ignored — only the root file's frontmatter is used.
- Circular includes and includes more than 16 levels deep produce a build error.
- Heading numbering is continuous across included files.
- `@` anywhere else on a line (e.g. in prose like `@handle`) is left alone.

### Custom containers

Four styled container types are available:

```markdown
:::info
Informational content.
:::

:::tip
Helpful advice.
:::

:::warning
Proceed with caution.
:::

:::danger
Critical warning.
:::
```

### Code blocks

Syntax highlighting (via Shiki) supports JavaScript, TypeScript, JSON, HTML, CSS, Bash, YAML, Python, SQL, and Markdown.

### Mermaid diagrams

Fenced code blocks with the `mermaid` language tag are rendered as diagrams:

````markdown
```mermaid
graph TD
    A[Input] --> B[Output]
```
````

## Themes

Two built-in themes are available:

- **koumoul** (default) -- branded theme with custom colors and logo
- **minimal** -- neutral styling

Set the theme via the `theme` frontmatter field (defaults to `koumoul`). Themes control colors, fonts, optional logo display on the title page via CSS variables, and the letterhead identity used by the `letterhead` layout.

## Development

```bash
npm run dev          # Preview examples/example.md
npm run lint         # Lint
npm run typecheck    # Type check
npm run test         # Unit tests
npm run test:e2e     # E2E tests (Playwright)
```
