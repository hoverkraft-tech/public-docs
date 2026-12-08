---
sidebar_position: 3
title: Using these docs with AI agents
---

# Using these docs with AI agents

This site publishes machine-readable copies of its documentation so AI assistants and
coding agents can read it directly, without parsing HTML. Everything below is generated
automatically from the documentation on every deploy, so it always matches what you see
on the site.

## Index files (`llms.txt`)

Following the [llmstxt.org](https://llmstxt.org/) standard:

- [`/llms.txt`](https://docs.hoverkraft.cloud/llms.txt) — an index of every
  documentation page, with links.
- [`/llms-full.txt`](https://docs.hoverkraft.cloud/llms-full.txt) — the entire
  documentation content in a single file.

## Any page as Markdown

Append `.md` to any documentation URL to get a clean Markdown version of that page. For
example:

- Page: `https://docs.hoverkraft.cloud/docs/intro`
- Markdown: `https://docs.hoverkraft.cloud/docs/intro.md`

## Use it over MCP

You can expose these docs to any Model Context Protocol (MCP) host — such as Claude Code,
Cursor, or Windsurf — without us running a server, by pointing
[`mcpdoc`](https://github.com/langchain-ai/mcpdoc) at our index:

```bash
uvx --from mcpdoc mcpdoc \
  --urls "Hoverkraft:https://docs.hoverkraft.cloud/llms.txt" \
  --transport stdio
```

The host can then read our documentation as context while you work.
