# Security policy

This repository is a list, not a product with releases. Only the `main` branch is maintained.

## What to report

- An API key, token or other secret committed to the repository or its history.
- A weakness in the GitHub workflows. Some of them run with repository secrets.
- A script in `scripts/` that runs code or reads files from untrusted input, such as a pull request.
- Instructions in the agent skill (`free-llm-apis/`) that could make an agent leak a key or run something unsafe.
- A link in the README or a `go.manifest.build` redirect that leads to a malicious site.
- A listed provider that now serves malware or phishing.

A vulnerability in a provider's own API belongs to that provider. Report it to them.

## How to report

Do not open a public issue. Report it privately, in one of two ways:

- On GitHub: [Report a vulnerability](https://github.com/mnfst/awesome-free-llm-apis/security/advisories/new).
- By email: sebastien@manifest.build.

Say what you found, where, and how to reproduce it. Only test with keys and accounts that are yours.

We confirm the problem, fix it, and tell you when the fix is on `main`.
