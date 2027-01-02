# Project board

[**Source code**](https://github.com/Majkey25/ProjectBoard) · [**Live app**](https://project-board.majkeylab.workers.dev) · [**Interactive tour**](https://majkey25.github.io/project-board-showcase/)

Project Board is an open-source release tracker for private boards. Each card
shows the target, test and production versions alongside the workflow stage.
A team can test 1.4 while 1.3 runs in production.

<!-- Status -->
[![Live check](https://github.com/Majkey25/project-board-showcase/actions/workflows/live-check.yml/badge.svg)](https://github.com/Majkey25/project-board-showcase/actions/workflows/live-check.yml)
[![Live app](https://img.shields.io/website?url=https%3A%2F%2Fproject-board.majkeylab.workers.dev%2F&label=live%20app&up_message=online&down_message=offline)](https://project-board.majkeylab.workers.dev)
[![Project page](https://img.shields.io/website?url=https%3A%2F%2Fmajkey25.github.io%2Fproject-board-showcase%2F&label=project%20page&up_message=online&down_message=offline)](https://majkey25.github.io/project-board-showcase/)
[![App license: MIT](https://img.shields.io/badge/app_license-MIT-246750.svg)](https://github.com/Majkey25/ProjectBoard/blob/main/LICENSE)

<!-- Stack -->
[![Solid 2](https://img.shields.io/badge/Solid-2-2C4F7C?logo=solid&logoColor=white)](https://www.solidjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Node](https://img.shields.io/badge/node-%E2%89%A5%2024.14-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com)
[![Cloudflare D1](https://img.shields.io/badge/Cloudflare-D1%20(SQLite)-F38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/d1/)

<!-- Quality and tools -->
[![Vitest](https://img.shields.io/badge/tested%20with-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Playwright](https://img.shields.io/badge/e2e-Playwright-2EAD33)](https://playwright.dev)
[![ESLint](https://img.shields.io/badge/lint-ESLint-4B32C3?logo=eslint&logoColor=white)](https://eslint.org)
[![gitleaks](https://img.shields.io/badge/secrets-gitleaks-blue?logo=git&logoColor=white)](https://github.com/gitleaks/gitleaks)
[![npm audit](https://img.shields.io/badge/deps-npm%20audit-CB3837?logo=npm&logoColor=white)](https://docs.npmjs.com/cli/commands/npm-audit)
[![Dependabot](https://img.shields.io/badge/Dependabot-enabled-025E8C?logo=dependabot&logoColor=white)](https://docs.github.com/code-security/dependabot)

<!-- Product -->
[![Design: Material 3](https://img.shields.io/badge/design-Material%203-6750A4?logo=materialdesign&logoColor=white)](https://m3.material.io)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white)](https://web.dev/explore/progressive-web-apps)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20CS-246750)](#what-it-does)
[![Agent API](https://img.shields.io/badge/agent%20API-OpenAPI%203.1-6BA539?logo=openapiinitiative&logoColor=white)](#what-it-does)
[![Encryption](https://img.shields.io/badge/content-AES--256--GCM-2E7D32)](#security-and-privacy)

This repository contains the project page and screenshots. To try the app
without signing in, [run the local demo](https://github.com/Majkey25/ProjectBoard#preview-with-synthetic-data).

![One board in fourteen looks: seven themes, each in light and dark, sliced into strips](assets/themes-spectrum.webp)

*One board, fourteen looks: seven themes, each in light and dark. All screenshots
show a synthetic demo board with invented people and repositories.*

## What it does

**Boards and projects**
- Private boards with editable workflow columns, each mapped to a stage such as
  planning, development, testing, production or done.
- Projects carry a summary, description, next step, owner, due date, blocking
  reason, target, test and production versions, a checklist, notes, a 1–5 star
  priority, custom fields, tiers and ratings, plus a full change history.
- A project overview built for scanning: status, next step, the key facts,
  checklist progress and what is open on GitHub, at a glance.
- **Update status**, separate from editing: column, next step, priority,
  blocking, assignee, due date and versions in one place, with suggestions from
  open pull requests. Only the fields you change are saved.
- Drag and drop, keyboard moves, search and filters by person, priority, tier
  and blocked state. Conflict-safe saving when two people edit at once.

**Working together**
- Owner, administrator, editor and viewer roles. Administrators can do
  everything except delete the board or change who owns it.
- Invite people by GitHub username or with invitation links that can expire,
  have a use limit and be revoked. Ownership can be transferred.
- Custom notifications: choose exactly which events notify you (added, edited,
  moved, reached Done, blocked, assigned to you, due date changed, …).
- Quick actions apply several changes at once, including a new next step, and
  **automations** run one whenever a project enters a chosen column.
- Export and import of board data as JSON.

**GitHub, agents and AI**
- Link repositories to projects and see their pull requests, issues and
  branches. Each person sees only what their own GitHub account can see.
- Link a specific issue or pull request by URL. It appears on the project card
  by default; **Appearance → Linked GitHub work** can show separate movable
  cards or both. Separate placement survives reload and never changes GitHub state.
- A permitted personal token can read company repositories without installing
  this App on those repositories. Company token approval, SSO and access policies
  still apply; basic issue linking does not request GitHub Projects permissions.
- **Project Guard** audits the issues and pull requests you can access against
  rules you set, and prepares changes you review before anything is applied.
- **Agent access:** scoped, expiring API tokens with a documented API
  (OpenAPI 3.1, `llms.txt` and a board context with project summaries), so AI
  agents and scripts can read or update a board without ever exceeding the
  permissions of the person who created them.
- **AI assistance** with your own OpenAI or Azure OpenAI key. You choose what
  context is sent; nothing is sent by just opening a board.

**Experience**
- Seven themes, each with a light and a dark palette: Original, Minimal,
  Material, Gradient, Midnight, Matrix and your own custom colours. Every
  palette keeps text at 4.5:1 contrast or better.
- English and Czech. Hints explain every control and can be switched off.
- Works on phones and installs as an app from the browser.

## Reading a card during a release

Suppose production is on 1.3 and the team wants to ship 1.4. Move the card into testing when the work is ready to verify. Change the test version once the test environment actually runs 1.4.

```mermaid
flowchart TD
    Card["One project card"] --> Phase["Workflow column"]
    Phase --> Testing["Testing"]
    Card --> Versions["Version fields"]
    Versions --> Goal["Target 1.4"]
    Versions --> Test["Test 1.4"]
    Versions --> Live["Production 1.3"]
```

| Event | Change on the card |
| --- | --- |
| QA finds a regression | Move back to development and record the next step |
| A corrected build reaches test | Update the test version |
| The release reaches users | Update production after verifying what shipped |

The values above are an example. This repository contains the [public showcase](index.html). Changes to the example have no effect on a private board.

## Screenshots

| | |
| --- | --- |
| ![The board](assets/theme-original-light.webp) | ![The board in the dark scheme](assets/theme-original-dark.webp) |
| **Board**: workflow columns, priority stars and overdue dates | The same board in the **dark** scheme |
| ![Update status](assets/shot-status-light.webp) | ![Project overview](assets/shot-overview-light.webp) |
| **Update status**, with suggestions from pull requests | **Project overview**: next step, facts, versions and checklist |
| ![Editing a project](assets/shot-edit-light.webp) | ![GitHub pull requests and issues](assets/shot-github-light.webp) |
| **Editing**: what you set once | **GitHub**: pull requests and issues, per person |
| ![Automations](assets/shot-automations-light.webp) | ![Custom fields](assets/shot-customize-light.webp) |
| **Quick actions and automations** | **Custom fields**, tiers and ratings |
| ![Custom notifications](assets/shot-notifications-light.webp) | ![Project Guard](assets/shot-guard-light.webp) |
| **Custom notifications** | **Project Guard** scope and rules, each explained |
| ![Agent access](assets/shot-agents-light.webp) | ![AI assistance](assets/shot-assistant-light.webp) |
| **Agent access**: scoped, expiring tokens | **AI assistance** with your own model |
| ![Manage access](assets/shot-access-light.webp) | ![Appearance](assets/shot-appearance-light.webp) |
| **Roles and sharing** | **Appearance**: themes with previews |
| ![Branches](assets/shot-branches-light.webp) | ![Your account](assets/shot-account-light.webp) |
| **Branches** and their protection | **Preferences** and your own GitHub token |
| ![Linked work on project cards and separate issue cards](assets/shot-linked-work-light.png) | ![Linked work in dark mode](assets/shot-linked-work-dark.png) |
| **Linked work**: previews and independent issue cards together | The same synthetic example in **dark** mode |

<p align="center"><img src="assets/shot-mobile-light.webp" alt="The board on a phone" width="320"></p>

## How it is built

- **Frontend:** Solid 2, TypeScript (strict) and Vite, following Material
  Design 3 tokens, with a service worker for installation.
- **Backend:** a Cloudflare Worker with a JSON API and Cloudflare D1 (SQLite).
- **Sign-in:** a GitHub App (OAuth with PKCE); optional personal tokens for
  wider GitHub access, used only for the person who saved them.

## Quality checks

The [application workflow](https://github.com/Majkey25/ProjectBoard/actions/workflows/ci.yml) runs these checks.

| Check | Tool |
| --- | --- |
| Scan commit history for secrets | gitleaks |
| Lint | ESLint with typescript-eslint |
| Types | strict TypeScript, web app and Worker |
| Backend tests | Vitest in workerd with D1 and a mock GitHub |
| Encrypted backup, SQLite restore and content migration | Node test runner |
| Production build | Vite |
| Browser end-to-end tests | Playwright |
| Dependencies | npm audit (high severity) |

This repository runs its own public [**Live check**](.github/workflows/live-check.yml)
every day and on every change: the live app answers and reports ready, keeps
its security headers, refuses anonymous access to boards, and this page and
every image it shows are published.

### Check it yourself

```sh
curl -s https://project-board.majkeylab.workers.dev/api/health
# {"ok":true}

curl -sI https://project-board.majkeylab.workers.dev/ | grep -iE "content-security-policy|strict-transport-security"

curl -s -o /dev/null -w "%{http_code}\n" https://project-board.majkeylab.workers.dev/api/boards
# 401: boards are private without sign-in
```

## Security and privacy

- [App privacy, terms and operator contact](https://project-board.majkeylab.workers.dev/privacy).
- [Website privacy](https://majkey25.github.io/project-board-showcase/#privacy) covers GitHub Pages hosting. The showcase loads its images locally and sets no analytics or advertising cookies.
- [Icon licences](third-party-notices.txt) cover the Lucide and Feather-derived icons used by the showcase.
- Board content is encrypted at rest with AES-256-GCM. The keys live outside
  the database, so a leaked database dump does not reveal board content. This
  is server-side encryption, not end-to-end encryption.
- GitHub tokens are encrypted and never sent back to the browser. Every GitHub
  read uses the visitor's own access, so sharing a board never shares anyone's
  GitHub permissions.
- Strict Content Security Policy, HSTS, same-origin checks, rate limits and
  database-level guards against stale or unencrypted writes.
- Agent tokens are stored only as hashes, limited to one board and to an
  explicit list of operations, and every agent change is recorded.
- Project Guard results and proposals are personal and never shared.

## Status

A working pilot. The live app is open for sign-in with GitHub; boards are
private to their members. It is provided as is, under the terms of use shown
in the app.

## License

The [MIT license](https://github.com/Majkey25/ProjectBoard/blob/main/LICENSE) covers the application. This site and its screenshots have [separate terms](LICENSE).

---

Made by [Matěj Teplý](https://github.com/Majkey25).
