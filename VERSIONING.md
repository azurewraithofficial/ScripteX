# ScripteX Versioning Policy

Version 1.0

---

# Purpose

This document defines the official versioning strategy used throughout the
ScripteX ecosystem.

It applies to:

- Desktop Application
- CLI
- Core Packages
- SDK
- Plugin SDK
- Plugin Runtime
- Official Plugins
- Services
- APIs
- Documentation Releases

The goal is to provide predictable releases while maintaining compatibility
and long-term stability.

---

# Semantic Versioning

ScripteX follows Semantic Versioning (SemVer).

```
MAJOR.MINOR.PATCH
```

Example:

```
2.14.7
```

---

# Version Components

## MAJOR

Increase the major version when:

- Breaking API changes are introduced.
- Plugin compatibility changes.
- Core architecture changes.
- Configuration formats become incompatible.
- Migration is required.

Example:

```
1.9.5 → 2.0.0
```

---

## MINOR

Increase the minor version when:

- New features are added.
- New APIs are introduced.
- New commands are added.
- New plugins become officially supported.
- Existing functionality remains compatible.

Example:

```
2.4.1 → 2.5.0
```

---

## PATCH

Increase the patch version when:

- Bugs are fixed.
- Documentation is improved.
- Performance is improved.
- Security fixes are released.
- Internal refactoring occurs without changing public behavior.

Example:

```
2.5.0 → 2.5.1
```

---

# Pre-release Versions

ScripteX supports pre-release identifiers.

Examples:

```
1.0.0-alpha.1

1.0.0-alpha.2

1.0.0-beta.1

1.0.0-beta.2

1.0.0-rc.1
```

Definitions:

Alpha

Early development.

Beta

Feature complete but still under testing.

Release Candidate (RC)

Expected to become the next stable release unless critical issues are found.

---

# Build Metadata

Build metadata may be appended after a plus sign.

Example:

```
2.0.0+20260804

2.0.0+build.428
```

Build metadata does not affect version precedence.

---

# Release Channels

Supported channels include:

- Nightly
- Alpha
- Beta
- Release Candidate
- Stable
- Long-Term Support (LTS)

---

# Package Versioning

Each package within the monorepo maintains its own version.

Major packages should generally stay synchronized with the overall ScripteX
release unless there is a clear reason to version independently.

Examples:

```
@scriptex/core

@scriptex/sdk

@scriptex/logger

@scriptex/plugin-sdk

@scriptex/runtime
```

---

# Plugin Versioning

Official plugins should follow Semantic Versioning.

Example:

```
1.0.0

1.2.0

2.0.0
```

Plugin manifests should specify:

- Plugin Version
- Minimum ScripteX Version
- Maximum Tested Version
- SDK Version

---

# API Versioning

Public APIs should expose explicit versions.

Example:

```
v1

v2

v3
```

Deprecated API versions should remain available for a reasonable period unless
security concerns require immediate removal.

---

# Database Migrations

Schema changes should include:

- Migration Version
- Upgrade Path
- Rollback Strategy (where possible)

Migration versions should correspond to release versions.

---

# Documentation Versioning

Documentation should be versioned alongside software releases.

Older documentation should remain accessible for supported versions.

---

# Version Tags

Git tags should follow this format:

```
v1.0.0

v1.1.0

v2.0.0-beta.1
```

---

# Changelog

Every released version should include:

- Added
- Changed
- Fixed
- Removed
- Deprecated
- Security
- Performance

See:

CHANGELOG.md

---

# Deprecation

Features should be deprecated before removal whenever practical.

See:

DEPRECATION_POLICY.md

---

# Long-Term Support

LTS releases prioritize:

- Stability
- Security
- Critical bug fixes

Feature development primarily targets Stable releases.

---

# Contact

Release Engineering

release@scriptex.dev

Developers

developers@scriptex.dev

Website

https://scriptex.dev

---

Consistent versioning makes upgrades predictable, simplifies maintenance,
and helps developers build with confidence.

© 2026-present ScripteX.