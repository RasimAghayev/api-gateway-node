# Contributing to api-gateway-node

Thank you for your interest in contributing.

## How to Report Bugs

Open an issue using the bug template (.github/ISSUE_TEMPLATE/bug.md) with steps to reproduce, expected vs actual behavior, environment, and redacted evidence. Never include secrets.

## How to Request Features

Open an issue using the feature template with the problem, proposed solution, alternatives, and acceptance criteria.

## How to Submit a Pull Request

- Branch naming: `<type>/<issue>-<slug>` (for example `fix/12-proxy-timeout`), where `<type>` is one of `feat fix chore docs test refactor perf ci build style security sync` (`sync/*` is used by the back-merge automation).
- All feature/issue PRs open into `test`; promotion is `test -> preview -> main`.
- Use Conventional Commits, one logical change per commit.
- Run verification locally before opening a PR (`npm install`, then `npm start` to smoke-test the gateway, plus `npm test` once a test suite exists) and never use `--no-verify`.
- Dependabot targets `preview` (Monday 06:00 UTC).

## Review Process

Maintainers merge after CI is green. No direct pushes to `test`, `preview`, or `main`.

## AI Attribution Rule

No AI co-author trailers or generated-by markers in commits, PR titles, descriptions, or comments.

## License

By contributing, you agree that your contributions are licensed under the MIT License.
