# Security Policy

<p align="center">

<img src="./assets/branding/logo.svg" width="120" alt="ScripteX Logo">

# ScripteX Security Policy

Secure by Design • Privacy First • Least Privilege

</p>

---

# Overview

Security is a core principle of ScripteX.

Every component—including the Desktop application, CLI, SDK, Plugin Runtime,
Marketplace, Cloud Services, APIs, and Admin Platform—is designed with security
as a primary requirement rather than an afterthought.

This document explains how security issues should be reported, how they are
handled, and the security expectations for contributors.

---

# Supported Versions

Only supported releases receive security updates.

| Version | Supported |
|---------|-----------|
| Latest Stable | ✅ |
| Latest LTS | ✅ |
| Beta | Best effort |
| Nightly | ❌ |
| End-of-Life Releases | ❌ |

---

# Reporting Vulnerabilities

Please **DO NOT** open public GitHub Issues for security vulnerabilities.

Instead, contact us privately.

Email

security@scriptex.dev

PGP Key

Coming Soon

Response Time

Within 72 hours.

Critical issues are prioritized immediately.

---

# Responsible Disclosure

We ask security researchers to:

- Report vulnerabilities privately.
- Allow reasonable time for investigation.
- Avoid public disclosure before a fix is available.
- Avoid accessing user data unnecessarily.
- Avoid disrupting production systems.

We are committed to working respectfully with security researchers.

---

# Scope

This policy applies to:

- Desktop Application
- CLI
- SDK
- Plugin SDK
- Plugin Runtime
- Marketplace
- Cloud Services
- APIs
- Authentication
- Billing
- Official Plugins
- Official Documentation

---

# Security Principles

ScripteX follows these principles:

- Least Privilege
- Defense in Depth
- Secure by Default
- Principle of Explicit Permissions
- Fail Securely
- Encryption Wherever Possible
- Secure Dependency Management
- Continuous Security Monitoring
- Privacy by Design

---

# Plugin Security

Official plugins must:

- Declare permissions.
- Validate all input.
- Respect sandbox restrictions.
- Never access unauthorized resources.
- Never collect unnecessary user data.
- Never execute arbitrary remote code.
- Handle failures safely.
- Support secure updates.

Plugins violating Marketplace policies may be removed immediately.

---

# Secrets

Secrets must never:

- Be committed to Git.
- Be logged.
- Be hardcoded.
- Be exposed in crash reports.
- Be embedded into binaries.

Secrets should instead use the official ScripteX Secrets API.

---

# Dependency Security

All dependencies should:

- Come from trusted sources.
- Be regularly updated.
- Pass automated license checks.
- Pass vulnerability scanning.
- Avoid unnecessary transitive dependencies.

---

# Code Review

Every significant change should receive review before merging.

Reviewers should verify:

- Security
- Correctness
- Performance
- Architecture
- Documentation
- Tests

---

# Secure Development

Developers should:

- Validate all external input.
- Sanitize user-controlled data.
- Use parameterized database queries.
- Handle errors safely.
- Avoid leaking sensitive information.
- Use explicit typing.
- Minimize attack surfaces.

---

# Cryptography

Where cryptography is required, use modern, well-maintained libraries.

Avoid implementing custom cryptographic algorithms.

---

# Authentication

Authentication systems should support:

- OAuth
- OpenID Connect
- Passkeys (future)
- Multi-Factor Authentication
- Secure Session Management

---

# Authorization

Access should always be explicitly verified.

Never rely solely on client-side authorization.

---

# Vulnerability Response Process

1. Report received.
2. Initial assessment.
3. Confirmation.
4. Internal investigation.
5. Fix developed.
6. Security review.
7. Release prepared.
8. Advisory published.
9. Credits issued (where appropriate).

---

# Security Updates

Security fixes may be released independently of feature updates.

Critical vulnerabilities may trigger emergency releases.

---

# Bug Bounty

A public bug bounty program may be introduced in the future.

If launched, rules and rewards will be published separately.

---

# Hall of Fame

Researchers who responsibly disclose significant vulnerabilities may be listed
here with their permission.

Coming Soon.

---

# Contact

Security Team

security@scriptex.dev

Legal

legal@scriptex.dev

Website

https://scriptex.dev

---

Thank you for helping keep the ScripteX ecosystem safe.

© 2026-present ScripteX.
All Rights Reserved.