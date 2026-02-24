# GitHub Workflows

## Active Workflows

### `ci.yaml`

Runs on pull requests to `main` and `develop` branches.

**Status:** Currently points to old CI workflow (archived). Needs update or removal.

### `test-generator.yaml`

Tests the template generator CLI.

**Runs on:** PRs, pushes to main/develop, manual dispatch

**Tests:**

- Generates project with all features (`--yes`)
- Generates project with custom selection (interactive)
- Verifies generated project builds successfully

## Archived Workflows

Moved to `archived/` directory:

- `ci-reusable.yaml` — Old CI for monolithic app
- `deploy-production.yaml` — Old deployment workflow
- `deploy-staging.yaml` — Old staging deployment
- `scheduled.yaml` — Old scheduled tasks

These workflows were for the old monolithic structure and are no longer applicable to the generator repository.

## Future Workflows

Consider adding:

- **Publish to NPM** — Auto-publish `create-nestjs-api` on release
- **Lint & Format** — Check code formatting
- **Security Audit** — Scan dependencies
- **Release Automation** — Auto-create releases

## Notes

- The generator repository doesn't run tests like a normal app
- Instead, we test the **generator itself** by running it and verifying the output
- Generated projects can have their own CI/CD workflows
