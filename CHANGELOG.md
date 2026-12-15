# Changelog

## Unreleased

- The root `plugin.json` points `onboardingSkill` at `./plugins/rush-cloud/skills/get-started/SKILL.md`, where the skill is; it named `./skills/get-started/SKILL.md`, which does not exist at the root. The README adds GitHub Copilot CLI: `copilot plugin install rush-cloud@phoenix` from this marketplace installs the six skills and the `rush` server, where installing the repository root gave Copilot the server and no skills. Raised when github/awesome-copilot rejected issue #6968.

## 1.2.7 (2026-12-14)

- The Claude plugin's README drops its "Add it" section and no longer reads as a setup step for the GitHub App. Anthropic's directory policy refused 1.2.6 for "Files with commands or web addresses: README.md (install)", though no file had that word.

## 1.2.6 (2026-12-14)

- Rush's MCP server no longer takes a server address in `connect_account` (rush/api 0.6.568): an MCP server is connected by its catalog name, and one outside the catalog is added in the console. `hand-off-a-task` says so. Anthropic's directory policy refused 1.2.5 for "One tool reaches any server by address".

## 1.2.5 (2026-12-14)

- The Claude plugin's README no longer says "download", and its skills no longer name a slash command or a shell command. Anthropic's directory policy refused 1.2.4 again for "Commands in the plugin's text" in README.md.

## 1.2.4 (2026-12-14)

- The Claude plugin's README says to add Rush Agents from the Claude plugin directory and no longer shows an install command, and `get-started` no longer says "install". Anthropic's directory policy refused 1.2.3 for a shell command in the README.

## 1.2.3 (2026-12-13)

- Version 1.2.3. `fix-a-bug`, `review-a-pr`, `hand-off-a-task` and `run-in-parallel` start a cloud session only when the person asks for Rush or a cloud agent; a bug fix or review request that does not name Rush no longer matches their descriptions. When Rush was not named, each skill asks once per task (once for a batch) "Run this on Rush's cloud?" before `create_session`, and on a no does the work without Rush; an answer to `get-started`'s question counts as asking. `save-an-agent` now matches only repeat work someone wants Rush to take. Raised in review of the acvnace/awesome-vibe-coding-resources listing (PR #442). Every review test case in `source/plugin.json` already names Rush.
- Version 1.2.2. The plugin's display name is "Rush Agents" in every manifest (`interface.displayName` in `source/plugin.json`). Anthropic's directory refused "Rush" as too close to the mcprush listing, and "Rush Agents" is the name the GitHub App already uses. The plugin id `rush-cloud`, the MCP server name `rush` and every install command are unchanged.
- Version 1.2.1. `server.json` names the repository (`{"url": "https://github.com/phnx-labs/rush-mcp", "source": "github"}`): GitHub's MCP Registry reads it from the official registry entry and stopped its review without it (request 181043). `scripts/build.ts` writes it from `source/plugin.json`.
- Claude's plugin lives in `plugins/rush-cloud/`: its manifest, icon, `.mcp.json`, README, license and the six skills. Anthropic's directory takes a folder that holds only the plugin's own files. `claude plugin install rush-cloud@phoenix` is unchanged; a local checkout loads with `claude --plugin-dir plugins/rush-cloud` instead of `--plugin-dir .`. Codex and Cursor read the same skills from there.
- Cursor manifest `.cursor-plugin/plugin.json`, generated from `source/plugin.json` with the logo, skills and server, so a Cursor Marketplace listing shows the Rush logo. It passes Cursor's published schema (`cursor/plugins` `schemas/plugin.schema.json`), which allows only `name` and `email` in `author`.
- `shortDescription` is "Hand a task to a cloud agent": OpenAI caps it at 30 characters. The long description no longer mentions a free trial, which OpenAI's plugin guidelines do not allow in listing copy.
- `SUBMISSION.md` gives every test case the description, prompt, tools and expected behavior OpenAI's review form requires, and adds the annotation justifications, release notes, the reviewer account and domain-verification rows, and the sign-in hosts (`cloud.getrush.ai`, `id.phoenix.so`) it had left out.

- The install id is `rush-cloud@phoenix` (plugin `rush-cloud` from the `phoenix` marketplace) instead of `rush@rush`, which read as the same word twice. The skills are now `rush-cloud:<skill>`, and Claude Code names the plugin's tools `mcp__plugin_rush-cloud_rush__*`. The MCP server keeps the name `rush`, so `codex mcp login rush` and a server added on its own (`claude mcp add rush`, Cursor, VS Code) are unchanged. To move off the old name: Claude Code, `claude plugin uninstall rush@rush` and `claude plugin marketplace remove rush`, then install `rush-cloud@phoenix`; Codex, `codex plugin remove rush@rush`, then `codex plugin add rush-cloud@phoenix`; Gemini CLI, `gemini extensions uninstall rush`, then install it again from this repo.

- The Claude plugin manifest carries the fields Anthropic's directory reads: `displayName`, `icon`, `documentationUrl`, `supportUrl`, `privacyPolicyUrl` and `termsOfServiceUrl`. The marketplace entry has `displayName`, `category` and `tags`, and its owner an email and URL.
- Logos and the registry icon are the gold Phoenix (`rush/BRAND.md` → Logos); the registry icon URL had gone 404 when getrush.ai retired the bird.
- README: Claude Code's one-command install, and Codex's plugin install with its skills.
- `save-an-agent`: GitHub is reached through `list_repositories`, not `list_connections`; a test run told a person they had no GitHub connection.
- CI runs `bun scripts/build.ts --check` and `claude plugin validate --strict` on every pull request.

- Code tasks say "do not merge" unless the person asked for a merge; a test run's agent merged its own fix because its environment had a merge rule.
- Skills ask for a UUID written inline, so no client prompts for a shell command.
- `LISTINGS.md` tracks each directory; `SUBMISSION.md` holds the listing fields and the review test cases.

## 1.2.0 (2026-11-05)

- New skills: `fix-a-bug`, `run-in-parallel` and `save-an-agent`.
- Skills explain each refusal a person can fix (trial used, repository not reachable, account not connected) with the console page that fixes it, and pass `connect_account` its required `type`.
- `hand-off-a-task` finds work started in an earlier conversation with `list_sessions`.
- `mcp.json` for Cursor and other Agent Plugins clients.
- Support moves to this repository's issues; the contact email is contact@phoenix.so.

## 1.1.0 (2026-11-03)

- The MCP registry entry (`server.json`) points at `https://api.phoenix.so/mcp` and signs in with OAuth; it no longer asks for an API key header.
- The registry entry carries the 512px Rush icon.

## 1.0.0 (2026-11-03)

- Plugin for Claude Code, Codex and Gemini CLI that connects to the hosted Rush MCP server at `https://api.phoenix.so/mcp`.
- Skills: `get-started` (a first task, from asking to the result), `hand-off-a-task` (start, wait, read, continue or stop a task) and `review-a-pr` (a review of one pull request).
- `scripts/build.ts` writes every client's manifest from `source/plugin.json`; `--check` fails when one is out of date.
