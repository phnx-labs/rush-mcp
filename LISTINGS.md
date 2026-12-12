# Directory listings

Where the Rush MCP server (`https://api.phoenix.so/mcp`) and this plugin are
listed, and what each is waiting on. Update a row when its status changes.
Submission fields and review test cases are in [SUBMISSION.md](SUBMISSION.md).

Last checked: 2026-12-09.

## Live

| Directory | Listing | Notes |
|---|---|---|
| Official MCP Registry | [`so.phoenix/rush`](https://registry.modelcontextprotocol.io/v0/servers?search=so.phoenix/rush) | Published from `server.json` with `mcp-publisher login http --domain phoenix.so` (key in the `mcp-registry` secrets bundle; public half at `https://phoenix.so/.well-known/mcp-registry-auth`). Company namespace, product name (owner, 2026-11-12). The old `ai.getrush/rush` 1.0.0 (`api.prix.dev`, API key header) is to be marked deprecated. |
| Gemini CLI extensions gallery | [`rush-cloud` by @phnx-labs/rush-mcp](https://geminicli.com/extensions/#phnx-labsrush-mcp) | Listed 2026-12-09. The gallery crawls tagged public repos with the `gemini-cli-extension` topic daily; it picked Rush up once release [v1.2.0](https://github.com/phnx-labs/rush-mcp/releases/tag/v1.2.0) existed. A new version needs a new tag. |
| cursor.directory | [plugin page](https://cursor.directory/plugins/rush-2) (slug `rush` was taken) | Public as of 2026-12-09; cursor.directory now redirects to grok-build.directory. The page lists the MCP server and the six skills. Its MCP submit path (`/mcp/new`) redirects to the plugin form, so there is no separate MCP entry. No logo (the form takes a file only). |
| mcpservers.org | [`phnx-labs/rush-mcp`](https://mcpservers.org/servers/phnx-labs/rush-mcp) and [`getrush-ai-docs-concepts-mcp-server`](https://mcpservers.org/servers/getrush-ai-docs-concepts-mcp-server) | Free listings, links `rel=nofollow`. Premium ($39 one-time, not bought) adds an official badge, search priority, review within 24 hours and a dofollow link. |
| awesome-codex-plugins (HOL) | [README entry](https://github.com/hashgraph-online/awesome-codex-plugins#readme) | Merged 2026-11-12 in [PR #710](https://github.com/hashgraph-online/awesome-codex-plugins/pull/710) after the logo dropped under their 50 KB icon limit (#13). The listing can be claimed at hol.org/guard/plugins with a GitHub sign-in. |

## Ready to submit (the repo is public, issues on, as of 2026-11-11)

| Directory | Where | Waiting on |
|---|---|---|
| Claude connectors directory | claude.ai/directory/manage, "MCP connector" | A reviewer account with finished tasks and credit. |
| Claude plugin directory | claude.ai/directory/manage, "Plugin bundle" | This repo public. |
| OpenAI (ChatGPT apps and Codex plugins) | platform.openai.com, apps submission | Verified OpenAI org, the challenge token served at `https://api.phoenix.so/.well-known/openai-apps-challenge`, a demo video, a reviewer account with no email or SMS code. |
| Cursor Marketplace | cursor.com/marketplace/publish | This repo public. |

## In review (submitted 2026-11-12)

| Directory | Submitted | Waiting on |
|---|---|---|
| Docker MCP registry | [PR #7006](https://github.com/docker/mcp-registry/pull/7006) | Maintainer review. SV Atlas's PR #5531 has waited since 2026-10-09. |
| mcp.so | [issue #7203](https://github.com/chatmcp/mcpso/issues/7203) | Maintainer response. |
| Composio toolkit | composio.dev/partnerships/toolkit/instant | Applied 2026-12-09 as a Toolkit Partnership (remote MCP, OAuth with dynamic registration, API key). Composio Instant left unticked. Reply promised in 3 to 5 business days, to contact@phoenix.so. |
| treg.to catalog | [superdesigndev/treg#2489](https://github.com/superdesigndev/treg/pull/2489) | Opened 2026-12-09 from phnx-labs/treg `vendor/rush`: start, read and cancel a run on the team's own key. Validator and live verify pass. Open questions for maintainers: per-run price, async shape, org id as a path credential. |
| GitHub MCP Registry (github.com/mcp) | Nominated 2026-12-08 by email to partnerships@github.com, support request 181043 | GitHub replied 2026-12-10: its automation reads the repository from the official registry entry, which had none. `server.json` names it from 1.2.1; publish 1.2.1 to the official registry, then reply on the request so GitHub re-runs the review. |
| Cline MCP marketplace | [cline/mcp-marketplace#4642](https://github.com/cline/mcp-marketplace/issues/4642) | Filed 2026-12-09 with `assets/logo-400.png`. Cline CLI 3.0.76 set the server up from `llms-install.md` (correct `cline_mcp_settings.json`, loaded as `streamableHttp`, waiting on OAuth); the browser sign-in was not done headlessly. |
| OpenCode ecosystem page | [anomalyco/opencode#69559](https://github.com/anomalyco/opencode/pull/69559) | Opened 2026-12-09: one row in the V1 docs Projects table. The current docs have no ecosystem page. Open additions there are often closed by an automated cleanup; the last one merged was 2026-10-05. |

## Started, not finished

| Directory | State | Next step |
|---|---|---|
| Glama | Lists [`so.phoenix/rush`](https://glama.ai/mcp/connectors/so.phoenix/rush) from the registry. Ownership verified 2026-11-12 through `https://phoenix.so/.well-known/glama.json` (getrush.ai Google account). Unhealthy: its health check calls `/mcp` with no credentials and gets 401 `AUTH_FAILED`. | Add a test profile under Admin → Test profile. It needs a standing Rush credential (OAuth sign-in or an API key header); the owner picks which account. |
| awesome-remote-mcp-servers | Not filed. | Its CONTRIBUTING needs a Glama connector badge, an endpoint that answers `initialize`, a page on our own website linking to the Glama connector (a README does not count) and a star on the repo from the PR's account. Fix the Glama row first, then add the link on getrush.ai. punkpeye/awesome-mcp-servers sends remote-only servers here. |
| github/awesome-copilot (41k stars) | Install-tested with Copilot CLI 1.0.80 (`Installed 6 skills`). | File the external-plugin issue form. |

## Not submitted

| Directory | Why |
|---|---|
| Smithery | Taken over by Arcade; accounts and publishing shut down 2026-10-31, and it now lists a curated set of verified servers (smithery.ai/future). |
| PulseMCP | Not taking submissions (page updated 2026-09-03); it ingests the official registry. |
| claudemarketplaces.com | No submission: it crawls public repos. |
| MCP Market (mcpmarket.com) | Paid only, checked 2026-12-09: $29 one-time for a GitHub repo, $69 one-time for a remote MCP; the form has no free option. Not listed. |
| punkpeye/awesome-mcp-servers | Its CONTRIBUTING scopes it to servers you install and run yourself and sends remote-only servers to awesome-remote-mcp-servers (above). |
| T3 Code | No directory. MCP servers are added by hand in Settings → Tools or `~/.t3/userdata/settings.json`, or copied from the agents' own configs ([docs/user/tools.md](https://github.com/pingdotgg/t3code/blob/main/docs/user/tools.md)). |
| SkillsMP, hesreallyhim/awesome-claude-code | Need 2+ stars, or 100 stars or 14 days of commits. |

## Checking status

- Registry: `curl -s 'https://registry.modelcontextprotocol.io/v0/servers?search=so.phoenix/rush'`
- Server and sign-in: `curl -s https://api.phoenix.so/.well-known/mcp/server-card.json` and `/.well-known/oauth-authorization-server`
