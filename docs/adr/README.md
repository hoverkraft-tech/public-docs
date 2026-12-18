# Architecture Decision Records (ADRs)

This directory holds **Architecture Decision Records** for the `public-docs`
repository itself — the Hoverkraft documentation portal.

These ADRs document significant decisions about how the portal is built, deployed, and
operated. They are intentionally kept at the repository root (not under
`application/docs/`) because they are internal, implementation-oriented records rather
than public-facing documentation. See the root [`README.md`](../../README.md) and
[`AGENTS.md`](../../AGENTS.md) for the rule that keeps internal notes out of the
published site.

> Project-level ADRs (for other Hoverkraft repositories) continue to live in their
> source repositories and may be surfaced on the published site via the documentation
> aggregation system. This directory is only for decisions about **this** portal.

## Conventions

- **Filename:** `NNNN-kebab-case-title.md`, where `NNNN` is a zero-padded, strictly
  increasing number (e.g. `0001-...`, `0002-...`).
- **One decision per file.** Keep each ADR focused on a single decision.
- **Immutable once Accepted.** Do not rewrite history. To change a past decision, add a
  new ADR that supersedes the old one, and update the old ADR's status to
  `Superseded by ADR NNNN`.

## Status lifecycle

`Proposed` → `Accepted` → (optionally) `Deprecated` / `Superseded by ADR NNNN`.
Use `Rejected` for decisions that were considered and declined.

## Template

Each ADR should follow this structure:

```markdown
# ADR NNNN: <Short title of the decision>

- Status: Proposed
- Date: YYYY-MM-DD
- Deciders: <who decided>

## Context

<The forces at play: the problem, constraints, and relevant background.>

## Decision

<The change we are proposing or have agreed to make.>

## Rationale

<Why this decision, over the alternatives.>

## Consequences

### Positive

<Good outcomes.>

### Trade-offs

<Costs, risks, and follow-up obligations this decision creates.>

## Rejected Alternatives

<Options considered and why they were not chosen.>

## Follow-up

<Concrete next steps, if the decision implies future work.>
```

## Index

- [ADR 0001: Make the public docs AI-agent friendly](./0001-ai-agent-friendly-public-docs.md)
  - [ADR 0001 — Implementation Plan](./0001-implementation-plan.md)
- [ADR 0002 - Validate project documentation before merging](./0002-validate-project-documentation.md)
