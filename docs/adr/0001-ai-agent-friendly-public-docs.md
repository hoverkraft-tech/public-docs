# ADR 0001: Make the Public Docs AI-Agent Friendly

- Status: Accepted
- Date: 2026-12-07
- Deciders: Maintainers of this repository

## Context

The Hoverkraft documentation portal (`docs.hoverkraft.cloud`) is a
[Docusaurus](https://docusaurus.io/) static site built from the `application/`
workspace and deployed to **GitHub Pages**. It aggregates methodology guides and
project documentation that is synced from source repositories.

Today the site exposes its content **only as rendered HTML**. AI coding agents and
assistants (GitHub Copilot, Claude Code, Cursor, ChatGPT, Perplexity, and MCP-capable
hosts) increasingly consume documentation directly, and HTML is a poor interface for
them:

- Agents must download and parse HTML, spending tokens on navigation chrome, theming,
  and scripts instead of content.
- There is no machine-readable index of the site for an agent to discover what exists.
- There is no low-token, loss-free way to fetch a single page's content as text.
- There is no documented entry point (such as an `llms.txt` or an MCP endpoint) that
  tells an agent how to use the docs.

A de facto standard has emerged to solve this: the [llmstxt.org](https://llmstxt.org/)
convention (`llms.txt` as a curated index plus optional `llms-full.txt` and per-page
Markdown), complemented by serving a raw Markdown copy of each page. The organization's
[`AGENTS.md`](https://github.com/hoverkraft-tech/.github/blob/main/AGENTS.md) also calls
out documentation as a first-class citizen and ADRs as the vehicle for significant
decisions, and favors simple, widely-used, well-maintained tooling (KISS/YAGNI, minimal
dependencies).

The solution needs to satisfy these constraints:

- Work on the existing **static** GitHub Pages hosting, with **no new runtime service**
  to operate or secure.
- Keep the Markdown **source of truth atomic** in each project repository; the portal
  only aggregates and must not become a second place to edit content.
- Be generated automatically at build time so it cannot drift from the published site.
- Add **no breaking changes** to existing routes, URLs, or content.
- Prefer a maintained, widely-used mechanism over bespoke code.

## Decision

Expose the published documentation to AI agents through **open, build-time static
artifacts**, following the llmstxt.org standard, with **no runtime service**.

Concretely, during the production build the site will additionally emit:

1. **`/llms.txt`** — a machine-readable index that links to the documentation pages and
   sections, following the llmstxt.org specification.
2. **`/llms-full.txt`** — the full documentation content concatenated into a single
   file, for agents that prefer one fetch over many.
3. **A raw Markdown copy of every docs page**, served next to its HTML
   (for example `/docs/intro` → `/docs/intro.md`), with frontmatter, MDX, and React
   components flattened to plain Markdown that an LLM can read as-is.

These artifacts will be produced by a single, maintained Docusaurus plugin
(recommended: [`docusaurus-plugin-llms`](https://www.npmjs.com/package/docusaurus-plugin-llms),
which emits `llms.txt`, `llms-full.txt`, and per-page Markdown). The plugin version will
be **pinned**; because it runs only at build time, its blast radius is limited to the
build.

**Generation-first principle (binding):** every agent-facing artifact is auto-generated
at build time from the existing documentation sources. Hand-maintaining a parallel,
agent-only copy of content — a curated `llms.txt`, bespoke per-page text, or ordering
lists — is explicitly out of scope, because keeping such copies in sync is the
maintenance burden this ADR is meant to eliminate. The only hand-written agent-facing
file is a small human usage note (below), which carries instructions rather than
duplicated documentation content.

In addition:

1. **MCP consumption is documented, not hosted.** Rather than operating our own Model
   Context Protocol server, we document how consumers can point an existing generic
   server — [`langchain-ai/mcpdoc`](https://github.com/langchain-ai/mcpdoc) — at
   `https://docs.hoverkraft.cloud/llms.txt` from Claude Code, Cursor, Windsurf, etc.
2. **A short agent-usage note** will be added to the site and/or `AGENTS.md`, stating
   where `llms.txt` lives and how to fetch the `.md` variant of any page.

This ADR records the **decision and direction**. A companion
[implementation plan](./0001-implementation-plan.md) accompanies it in this change; the
code changes it describes (adding and wiring the plugin, the usage note) are intended to
land as a follow-up once the decision and plan are reviewed.

## Rationale

### Why build-time static artifacts

- They work on the current GitHub Pages hosting with no new infrastructure to run,
  scale, or secure — directly aligned with KISS/YAGNI and "minimize operational
  surface".
- Generating them at build time guarantees they stay in sync with the published site
  and never need manual maintenance.
- `llms.txt`/`llms-full.txt` and raw `.md` are an emerging, widely-adopted convention
  (used by LangChain, OpenAI developer docs, and many Docusaurus sites), so agents and
  tools increasingly look for them by default.

### Why a maintained plugin instead of a custom script

- A single plugin covers all three artifacts and handles Docusaurus route metadata,
  versioning, and MDX flattening that a hand-rolled script would have to reimplement.
- It aligns with the organization's technology-selection guidance (prefer up-to-date,
  widely-used, well-maintained tooling over bespoke code).

### Why defer a self-hosted MCP server

- A hosted MCP endpoint would require a runtime service, deployment, and ongoing
  operation — cost and risk that YAGNI tells us to avoid until there is demand.
- `mcpdoc` already lets any MCP host consume our `llms.txt` remotely, so publishing
  `llms.txt` delivers most of the MCP value with none of the hosting burden.

### Why keep the ADR internal (root `docs/adr/`)

- This is an implementation decision about the portal, not public-facing content; the
  repository's readme and `AGENTS.md` keep internal notes out of `application/docs/`.

## Consequences

### Positive

- AI agents get a low-token, loss-free way to discover (`llms.txt`) and read
  (`.md`, `llms-full.txt`) the documentation.
- No new runtime service, secrets, or hosting to operate; everything is static output.
- The Markdown source of truth stays atomic in project repositories; these artifacts are
  purely derived.
- The change is additive and non-breaking: existing HTML routes and URLs are unchanged.
- Establishes a reusable pattern other Hoverkraft Docusaurus sites can adopt.

### Trade-offs

- Build output grows by one `.md` file per page plus the two aggregate files.
- `docusaurus-plugin-llms` is currently pre-1.0; we pin the version and review it
  periodically. The risk is contained because it runs only at build time.
- MDX-heavy and synced pages, and this repo's custom `preprocessMarkdownForMdx`
  preprocessing in `docusaurus.config.ts`, must be verified so the generated Markdown is
  clean and valid.
- GitHub Pages cannot set per-file response headers (e.g. `X-Robots-Tag`,
  `Content-Type: text/plain`). To avoid duplicate-content indexing, the `.md` and
  `llms*.txt` artifacts must be excluded from the sitemap so the HTML page remains the
  canonical, indexed version.
- The build must keep passing with the site's strict settings (`onBrokenLinks: "throw"`
  and the `onBrokenMarkdownLinks` / Markdown hooks) after the new files are added.
- `.mdx` pages are not emitted as Markdown by the plugin (it scans `.md` only). In
  practice the only `.mdx` page is the dynamic Projects card-grid landing page, whose
  content is generated cards rather than prose, so the gap is acceptable; every real
  documentation page (including all individual project pages) is covered.

## Rejected Alternatives

### 1. Do nothing (HTML only; rely on crawlers)

Rejected because HTML is token-expensive and lossy for agents, and leaves the site with
no machine-readable index or entry point.

### 2. Hand-maintain `llms.txt`

Rejected because a manually curated index drifts from the real content and adds
maintenance burden; build-time generation keeps it correct by construction.

### 3. Write a bespoke in-house generator script

Rejected because it reinvents functionality a maintained plugin already provides
(route traversal, MDX flattening, versioning), against the org's preference for
widely-used tooling.

### 4. Self-host a Model Context Protocol (MCP) server now

Deferred (not rejected permanently). It requires standing up and operating a runtime
service; `mcpdoc` pointed at our published `llms.txt` covers the need for now. Revisit if
there is concrete demand for a first-party MCP endpoint.

### 5. Put the ADR under the public `application/docs/`

Rejected because this is an internal implementation decision; publishing it would
violate the repository rule that `application/docs/` holds public-facing content only.

## Follow-up

The detailed, step-by-step implementation is captured in the companion
[ADR 0001 — Implementation Plan](./0001-implementation-plan.md). In summary:

- Add and pin `docusaurus-plugin-llms`, wire it in `docusaurus.config.ts`, and verify
  `llms.txt`, `llms-full.txt`, and per-page `.md` are emitted by `make build`.
- Verify generated Markdown for MDX/synced pages and reconcile with
  `preprocessMarkdownForMdx`.
- Confirm the artifacts stay out of `sitemap.xml` (they are static files, not routes) so
  the HTML page remains canonical and duplicate-content indexing is avoided.
- Add the agent-usage note (where `llms.txt` lives, how to fetch `.md`, and the `mcpdoc`
  recipe).
- Optional enhancement to consider separately: a "Copy page / Open in ChatGPT/Claude"
  affordance (e.g. `docusaurus-copy-page-button`) for human-driven agent hand-off.
