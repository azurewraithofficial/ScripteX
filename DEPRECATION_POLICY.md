# ScripteX Deprecation Policy

Version 1.0

---

# Purpose

This document defines how features, APIs, commands, plugins, configuration
options, and other functionality are deprecated within the ScripteX ecosystem.

Our goal is to balance innovation with long-term stability by providing
developers with predictable migration paths.

---

# Principles

Deprecation should be:

- Predictable
- Well documented
- Announced early
- Backward compatible whenever practical
- Supported by migration guidance

Removing functionality should always be considered carefully.

---

# What Can Be Deprecated

The following may be deprecated:

- CLI commands
- Public APIs
- SDK APIs
- Plugin APIs
- Configuration options
- Environment variables
- Marketplace features
- Documentation
- Themes
- Templates
- Official plugins
- Services

---

# Deprecation Lifecycle

Every deprecated feature follows this lifecycle.

## Stage 1 — Active

The feature is fully supported.

No warnings are shown.

---

## Stage 2 — Deprecated

The feature continues to work.

Documentation is updated.

Warnings may appear in:

- CLI
- Desktop
- Logs
- Documentation
- Build output

Migration guidance must be available.

---

## Stage 3 — Legacy

The feature remains available but is no longer actively developed.

Only critical fixes may be provided.

New projects should avoid using it.

---

## Stage 4 — Removed

The feature is removed.

Documentation should explain:

- Why it was removed.
- Available replacements.
- Migration instructions.

---

# Minimum Deprecation Period

Unless a critical security issue exists:

| Release Type | Minimum Support |
|---------------|----------------|
| Minor Release | Until next major version |
| Major Release | At least one previous major version |
| LTS Release | Entire LTS support period |

---

# Security Exceptions

Immediately removing functionality is permitted if it:

- Creates a security vulnerability.
- Endangers user data.
- Violates applicable law.
- Threatens infrastructure stability.

Security always takes precedence over compatibility.

---

# CLI Deprecation

Deprecated CLI commands should:

- Continue functioning where practical.
- Display clear warnings.
- Recommend replacement commands.
- Be documented.

Example:

```
Warning:

The command

scriptex plugin update

is deprecated.

Use:

scriptex plugins upgrade

instead.
```

---

# SDK Deprecation

Deprecated SDK APIs should:

- Be marked in documentation.
- Emit compiler warnings where possible.
- Recommend replacement APIs.
- Remain functional until removal.

---

# Plugin Deprecation

Marketplace plugins may be marked as:

- Supported
- Deprecated
- Legacy
- Archived
- Removed

Plugin developers are encouraged to migrate users before removal.

---

# Documentation

Every deprecated feature should include:

- Reason
- Replacement
- Migration Guide
- Planned Removal Version

---

# Migration Guides

Migration guides should include:

- Breaking changes
- Configuration updates
- API replacements
- CLI replacements
- Code examples

---

# Communication

Deprecations should be announced through:

- Release Notes
- CHANGELOG.md
- Documentation
- GitHub Releases
- Official Website

---

# Long-Term Support

LTS releases prioritize stability.

Deprecated functionality may remain available longer on LTS releases where
appropriate.

---

# Responsibilities

Maintainers are responsible for:

- Documenting deprecations.
- Providing migration paths.
- Updating examples.
- Updating documentation.
- Communicating timelines.

---

# Contact

Release Engineering

release@scriptex.dev

Developers

developers@scriptex.dev

Website

https://scriptex.dev

---

A predictable deprecation process helps developers upgrade confidently while
allowing ScripteX to evolve responsibly.

© 2026-present ScripteX.