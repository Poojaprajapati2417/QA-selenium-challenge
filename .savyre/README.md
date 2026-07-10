# Savyre assessment metadata

This folder holds metadata for Savyre QA Selenium assessment task branches.

## Branch naming

```text
feature/qa-selenium/{slug}/v{N}
```

Examples: `feature/qa-selenium/login-flow/v1`, `feature/qa-selenium/add-item-flow/v1`.

## `bug-info.json` contract

On each assessment task branch, `.savyre/bug-info.json` **must** include all of these string keys:

| Key | Purpose |
|-----|---------|
| `description` | Candidate-facing description of the missing automation work |
| `expectedOutcome` | What “done” looks like (tests pass for the flow) |
| `hint` | Optional guidance without spoiling the full solution |
| `difficulty` | `Entry`, `Mid`, or `Senior` |
| `competency` | Always `"QA Automation"` |
| `bugFilePath` | Primary spec path the candidate edits (e.g. `tests/login.spec.js`) |
| `solution` | Short prose solution summary |
| `solutionCode` | Valid-looking selenium-webdriver + Mocha snippet (80+ chars) |
| `seleniumTests` | Must include the words `fail` and `pass` |
| `seleniumTestSnippets` | Must reference an existing `.spec.` path |

Candidate-facing fields (`description`, `expectedOutcome`) should avoid internal-only file names except generic wording.

## Local workflow for candidates

1. `npm install`
2. Terminal A: `npm run dev:e2e`
3. Terminal B: `npm run test:e2e`
4. Add/fix Selenium specs until the suite passes
