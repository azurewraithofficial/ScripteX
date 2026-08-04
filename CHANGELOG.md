# Changelog

All notable changes to the ScripteX project will be documented in this file.

The format is inspired by **Keep a Changelog** and follows **Semantic Versioning (SemVer)** where applicable.

---

# Versioning

ScripteX uses the following version format:

```
MAJOR.MINOR.PATCH
```

Example:

```
2.5.17
```

Meaning:

- **MAJOR** — Breaking changes.
- **MINOR** — New backwards-compatible features.
- **PATCH** — Bug fixes and small improvements.

Pre-release versions may use:

```
1.0.0-alpha.1
1.0.0-beta.2
1.0.0-rc.1
```

---

# Release Channels

| Channel | Description |
|----------|-------------|
| Nightly | Latest development builds |
| Alpha | Early testing |
| Beta | Feature complete, testing |
| Release Candidate | Final testing before stable |
| Stable | Recommended for production |
| LTS | Long-term supported release |

---

# Types of Changes

Each release may contain one or more of the following sections:

- Added
- Changed
- Improved
- Fixed
- Removed
- Deprecated
- Security
- Performance
- Documentation
- Breaking Changes

---

# [Unreleased]

## Added

- Initial project structure.
- Repository governance documents.
- Licensing framework.
- Security policy.
- Code of Conduct.
- Contribution guidelines.
- Trademark policy.
- Third-party notices.

---

# [0.1.0] - Initial Development

## Added

### Repository

- Initial monorepo structure.
- Workspace configuration.
- Documentation framework.
- Repository standards.

### Applications

- Desktop application foundation.
- CLI foundation.
- Admin application foundation.

### Packages

- Core package.
- Runtime package.
- SDK package.
- Plugin SDK.
- Shared Types.
- Logger.
- Configuration package.

### Plugins

- Plugin architecture.
- Plugin lifecycle.
- Manifest specification.
- Permission system.

### Documentation

- Initial documentation.
- Architecture documents.
- Development guides.
- Security documentation.
- Plugin documentation.

### Infrastructure

- CI/CD foundation.
- Testing framework.
- Build pipeline.

---

# Changelog Guidelines

Every release should describe meaningful changes rather than every individual
commit.

Entries should explain:

- What changed.
- Why it changed.
- Whether migration is required.
- Whether compatibility is affected.

---

# Breaking Changes

Breaking changes should always include:

- Migration steps.
- Compatibility notes.
- Alternative APIs.
- Deprecation timeline.

---

# Deprecation Policy

Deprecated functionality will normally remain available for at least one major
release unless a security issue requires immediate removal.

---

# Security Releases

Critical security releases may contain only security fixes.

Security advisories should reference:

- CVE identifiers (when applicable)
- Severity
- Affected versions
- Upgrade instructions

---

# Contributors

Release notes should acknowledge community contributors whenever possible.

---

# Automation

Future releases may generate portions of this changelog automatically from:

- Conventional Commits
- Pull Requests
- Release tooling
- Git tags

Maintainers may edit generated notes for clarity.

---

# Links

Repository

https://github.com/scriptex/scriptex

Documentation

https://docs.scriptex.dev

Website

https://scriptex.dev

---

Thank you to everyone who contributes to ScripteX.

Together we're building a modern, extensible developer platform.

© 2026-present ScripteX.