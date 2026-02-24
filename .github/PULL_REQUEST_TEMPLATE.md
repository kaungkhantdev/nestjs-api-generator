## Description

<!-- Provide a brief description of your changes -->

## Type of Change

<!-- Mark the relevant option with an "x" -->

- [ ] 🐛 Bug fix (non-breaking change that fixes an issue)
- [ ] ✨ New feature (non-breaking change that adds functionality)
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] 📝 Documentation update
- [ ] 🎨 Code style update (formatting, renaming)
- [ ] ♻️ Code refactoring (no functional changes)
- [ ] ⚡ Performance improvement
- [ ] ✅ Test update
- [ ] 🔧 Build/CI configuration change
- [ ] 🧹 Chore (dependency updates, etc.)

## Related Issues

<!-- Link related issues here using keywords like "Closes", "Fixes", "Resolves" -->
<!-- Example: Closes #123, Fixes #456 -->

Closes #

## Changes Made

<!-- List the main changes you made -->

-
-
-

## Motivation and Context

<!-- Why is this change required? What problem does it solve? -->

## Screenshots (if applicable)

<!-- Add screenshots here if your changes affect the UI or output -->

## Testing Checklist

<!-- Mark completed items with an "x" -->

### Pre-submission

- [ ] My code follows the project's code style
- [ ] I have performed a self-review of my code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings

### Feature Validation (if applicable)

- [ ] Validated with `npm run validate`
- [ ] Feature tests pass: `npm run test:feature <feature-name>`
- [ ] Tested with common combinations
- [ ] Updated feature documentation

### Testing

- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally
- [ ] Any dependent changes have been merged and published

### CI/CD

- [ ] All CI checks pass
- [ ] No merge conflicts

## Additional Notes

<!-- Add any additional information that reviewers should know -->

## Checklist for Reviewers

<!-- For maintainers reviewing this PR -->

- [ ] Code quality is acceptable
- [ ] Tests are sufficient
- [ ] Documentation is updated
- [ ] Breaking changes are clearly documented
- [ ] Commit messages follow conventional commits
- [ ] PR title follows conventional commits format

---

## Conventional Commit Format

Your PR title should follow this format:

```
<type>(<scope>): <subject>
```

**Examples:**

- `feat(auth): Add JWT refresh token support`
- `fix(generator): Handle missing deps.json gracefully`
- `docs(features): Update feature development guide`
- `chore(deps): Update dependencies`

**Types:** feat, fix, docs, style, refactor, perf, test, chore, ci, build, revert

**Scopes:** generator, features, auth, prisma, users, s3, swagger, base-setup, docs, ci, deps, scripts
