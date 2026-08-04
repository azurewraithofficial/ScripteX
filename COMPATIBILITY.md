# ScripteX Compatibility Policy

Version 1.0

---

# Purpose

This document defines ScripteX's compatibility policy for releases, APIs,
plugins, SDKs, operating systems, and supported technologies.

Maintaining compatibility is essential for providing developers with a stable
and predictable experience while allowing the platform to evolve.

---

# Compatibility Goals

ScripteX aims to provide:

- Stable public APIs
- Predictable upgrades
- Backward compatibility whenever practical
- Clear migration paths
- Long-Term Support (LTS) releases
- Transparent deprecation policies

---

# Semantic Versioning

ScripteX follows Semantic Versioning (SemVer).

```
MAJOR.MINOR.PATCH
```

Examples:

```
1.0.0
1.5.3
2.1.0
```

Meaning:

- MAJOR — Breaking API or behavior changes.
- MINOR — New features with backward compatibility.
- PATCH — Bug fixes and security updates.

---

# Supported Platforms

Official desktop releases are planned for:

| Platform | Status |
|----------|--------|
| Windows | Supported |
| macOS | Supported |
| Linux | Supported |

Additional platforms may be evaluated in future releases.

---

# CLI Compatibility

The ScripteX CLI should:

- Remain script-friendly.
- Preserve existing commands where practical.
- Provide deprecation warnings before removal.
- Avoid breaking automation unexpectedly.

Breaking CLI changes should only occur in major releases.

---

# SDK Compatibility

Public SDK APIs should remain stable within the same major version.

Breaking SDK changes should include:

- Migration guides
- Upgrade notes
- Deprecation notices
- Replacement APIs

---

# Plugin Compatibility

Plugins should declare:

- Minimum ScripteX version
- Maximum tested version
- SDK version
- Required permissions

Marketplace validation may prevent incompatible plugins from being installed.

---

# API Compatibility

Public APIs should:

- Remain stable.
- Avoid unnecessary breaking changes.
- Introduce replacements before removing existing endpoints.
- Document deprecated behavior.

---

# Configuration Files

Configuration formats should remain compatible whenever practical.

When changes are required:

- Automatic migration should be provided where possible.
- Documentation must explain manual migration steps.

---

# Data Compatibility

User projects, workflows, and settings should continue working across minor and
patch releases whenever possible.

Breaking changes to stored data should include migration tooling.

---

# Operating System Support

Support may end for operating systems that:

- No longer receive vendor security updates.
- Prevent ScripteX from maintaining security or stability.

End-of-support announcements should be communicated in advance.

---

# Browser Compatibility

Where web-based components exist, ScripteX targets modern, standards-compliant
browsers.

Legacy browsers may not be supported.

---

# Deprecation Policy

Deprecated features should:

- Be clearly documented.
- Produce warnings where appropriate.
- Remain available for at least one major release unless a security issue
  requires immediate removal.

See:

DEPRECATION_POLICY.md

---

# Long-Term Support (LTS)

LTS releases focus on:

- Stability
- Security
- Reliability
- Critical bug fixes

New experimental features may be reserved for non-LTS releases.

---

# Enterprise Compatibility

Enterprise customers may receive extended compatibility guarantees as defined
in their support agreements.

---

# Contact

Compatibility Questions

compatibility@scriptex.dev

Developers

developers@scriptex.dev

Website

https://scriptex.dev

---

Maintaining compatibility helps ensure a reliable and predictable experience
for every ScripteX user.

© 2026-present ScripteX.