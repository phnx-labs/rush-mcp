# Directory listings

Where the Rush MCP server (`https://api.phoenix.so/mcp`) and this plugin are
listed, and what each is waiting on. Update a row when its status changes.
Submission fields and review test cases are in [SUBMISSION.md](SUBMISSION.md).

Last checked: 2026-12-12.

## Live

| Directory | Listing | Notes |
|---|---|---|
| Official MCP Registry | [`so.phoenix/rush`](https://registry.modelcontextprotocol.io/v0/servers?search=so.phoenix/rush) | Published from `server.json` with `mcp-publisher login http --domain phoenix.so` (key in the `mcp-registry` secrets bundle; public half at `https://phoenix.so/.well-known/mcp-registry-auth`). Company namespace, product name (owner, 2026-11-12). The old `ai.getrush/rush` 1.0.0 (`api.prix.dev`, API key header) is to be marked deprecated. |
| Gemini CLI extensions gallery | [`rush-cloud` by @phnx-labs/rush-mcp](https://geminicli.com/extensions/#phnx-labsrush-mcp) | Listed 2026-12-09. The gallery crawls tagged public repos with the `gemini-cli-extension` topic daily; it picked Rush up once release [v1.2.0](https://github.com/phnx-labs/rush-mcp/releases/tag/v1.2.0) existed. A new version needs a new tag. |
| cursor.directory | [plugin page](https://cursor.directory/plugins/rush-2) (slug `rush` was taken) | Public as of 2026-12-09; cursor.directory now redirects to grok-build.directory. The page lists the MCP server and the six skills. Its MCP submit path (`/mcp/new`) redirects to the plugin form, so there is no separate MCP entry. No logo (the form takes a file only). |
| mcpservers.org | [`phnx-labs/rush-mcp`](https://mcpservers.org/servers/phnx-labs/rush-mcp) and [`getrush-ai-docs-concepts-mcp-server`](https://mcpservers.org/servers/getrush-ai-docs-concepts-mcp-server) | Free listings, links `rel=nofollow`. Premium ($39 one-time, not bought) adds an official badge, search priority, review within 24 hours and a dofollow link. |
| awesome-codex-plugins (HOL) | [README entry](https://github.com/hashgraph-online/awesome-codex-plugins#readme) | Merged 2026-11-12 in [PR #710](https://github.com/hashgraph-online/awesome-codex-plugins/pull/710) after the logo dropped under their 50 KB icon limit (#13). The listing can be claimed at hol.org/guard/plugins with a GitHub sign-in. |
| SkillsMP | [phnx-labs/rush-mcp skills](https://skillsmp.com/creators/phnx-labs/rush-mcp/plugins-rush-cloud-skills-get-started) | Indexes public GitHub on its own; its API listed all six skills on 2026-12-12 with 0 stars, so the 2-star rule no longer applies. |
| agentskill.sh | [@phnx-labs](https://agentskill.sh/@phnx-labs) | Imported 2026-12-12 from the repo URL at agentskill.sh/submit: 6 skills found, 6 imported. It syncs daily. Connecting GitHub there adds a verified badge (not done). |

## Ready to submit (the repo is public, issues on, as of 2026-11-11)

| Directory | Where | Waiting on |
|---|---|---|
| Claude connectors directory | claude.ai/directory/manage, "MCP connector" | A reviewer account with finished tasks and credit. |
| Claude plugin directory | claude.ai/directory/manage, "Plugin bundle" | This repo public. |
| OpenAI (ChatGPT apps and Codex plugins) | platform.openai.com, apps submission | Verified OpenAI org, the challenge token served at `https://api.phoenix.so/.well-known/openai-apps-challenge`, a demo video, a reviewer account with no email or SMS code. |

## In review

| Directory | Submitted | Waiting on |
|---|---|---|
| Cursor Marketplace | cursor.com/marketplace/publish, 2026-12-08 | No reply as of 2026-12-12; no page at cursor.com/marketplace/rush. Questions go to marketplace-publishing@cursor.com. |
| Docker MCP registry | [PR #7006](https://github.com/docker/mcp-registry/pull/7006) | Maintainer review. SV Atlas's PR #5531 has waited since 2026-10-09. |
| mcp.so | [issue #7203](https://github.com/chatmcp/mcpso/issues/7203) | Maintainer response. |
| Composio toolkit | composio.dev/partnerships/toolkit/instant | Applied 2026-12-09 as a Toolkit Partnership (remote MCP, OAuth with dynamic registration, API key). Composio Instant left unticked. Reply promised in 3 to 5 business days, to contact@phoenix.so. |
| treg.to catalog | [superdesigndev/treg#2489](https://github.com/superdesigndev/treg/pull/2489) | Opened 2026-12-09 from phnx-labs/treg `vendor/rush`: start, read and cancel a run on the team's own key. Validator and live verify pass. Open questions for maintainers: per-run price, async shape, org id as a path credential. |
| GitHub MCP Registry (github.com/mcp) | Nominated 2026-12-08 by email to partnerships@github.com, support request 181043 | GitHub replied 2026-12-10: its automation reads the repository from the official registry entry, which had none. `server.json` names it from 1.2.1; publish 1.2.1 to the official registry, then reply on the request so GitHub re-runs the review. |
| Cline MCP marketplace | [cline/mcp-marketplace#4642](https://github.com/cline/mcp-marketplace/issues/4642) | Filed 2026-12-09 with `assets/logo-400.png`. Cline CLI 3.0.76 set the server up from `llms-install.md` (correct `cline_mcp_settings.json`, loaded as `streamableHttp`, waiting on OAuth); the browser sign-in was not done headlessly. |
| OpenCode ecosystem page | [anomalyco/opencode#69559](https://github.com/anomalyco/opencode/pull/69559) | Opened 2026-12-09: one row in the V1 docs Projects table. The current docs have no ecosystem page. Open additions there are often closed by an automated cleanup; the last one merged was 2026-10-05. |
| Zapier | [developer.zapier.com app 252857](https://developer.zapier.com/app/252857/publishing) | Version 1.1.0 submitted for review 2026-12-12 ("Version 1.1.0 went pending") after 3 users had live Classic Zaps. Next Gen (AI-built) Zaps did not count toward the 3. Zapier replies by email within about a week. |
| Sagargupta16/awesome-mcp-servers | [PR #1004](https://github.com/Sagargupta16/awesome-mcp-servers/pull/1004) | **Listed.** Merged 2026-12-12 after the star. |
| toolsdk-ai/toolsdk-mcp-registry | [PR #2050](https://github.com/toolsdk-ai/toolsdk-mcp-registry/pull/2050) | Opened 2026-12-12 after the star: `packages/coding-agents/rush.json`, remote OAuth. Schema check passes. |
| TensorBlock/awesome-mcp-servers | [PR #9271](https://github.com/TensorBlock/awesome-mcp-servers/pull/9271) | **Listed.** Merged 2026-12-12 into `docs/code-execution.md`; profile https://tensorblock.co/mcp/servers/getrush-ai-docs-concepts-mcp-server-4df8b35b once their deploy runs. |
| MobinX/awesome-mcp-list | [PR #1938](https://github.com/MobinX/awesome-mcp-list/pull/1938) | Opened 2026-12-12. The list asks for the server's source repository; this repo holds the manifests, so it may be closed. |
| YuzeHao2023/Awesome-MCP-Servers | [PR #1317](https://github.com/YuzeHao2023/Awesome-MCP-Servers/pull/1317) | Opened 2026-12-12. Few outside PRs merge there. |
| ai-boost/awesome-harness-engineering | [PR #672](https://github.com/ai-boost/awesome-harness-engineering/pull/672) | Opened 2026-12-12. |
| ai-for-developers/awesome-ai-coding-tools | [PR #1729](https://github.com/ai-for-developers/awesome-ai-coding-tools/pull/1729) | Opened 2026-12-12, Coding Agents. |
| BehiSecc/awesome-claude-skills | [PR #2043](https://github.com/BehiSecc/awesome-claude-skills/pull/2043) | Opened 2026-12-12. |
| karanb192/awesome-claude-skills | [PR #1002](https://github.com/karanb192/awesome-claude-skills/pull/1002) | Opened 2026-12-12. |
| composio-community/awesome-claude-plugins | [PR #1000](https://github.com/composio-community/awesome-claude-plugins/pull/1000) | Opened 2026-12-12. |
| Piebald-AI/awesome-gemini-cli-extensions | [PR #231](https://github.com/Piebald-AI/awesome-gemini-cli-extensions/pull/231) | Opened 2026-12-12. Repo starred 2026-12-12; waiting on the maintainer. |
| Piebald-AI/awesome-gemini-cli | [PR #531](https://github.com/Piebald-AI/awesome-gemini-cli/pull/531) | Opened 2026-12-12. Repo starred 2026-12-12; waiting on the maintainer. |
| acvnace/awesome-vibe-coding-resources | [PR #442](https://github.com/acvnace/awesome-vibe-coding-resources/pull/442) | Opened 2026-12-12. Repo starred 2026-12-12; waiting on the maintainer. |
| punkpeye/awesome-remote-mcp-servers | [PR #2244](https://github.com/punkpeye/awesome-remote-mcp-servers/pull/2244) | Entry points at the `so.phoenix/rush` Glama connector (2026-12-11). Merges once getrush.ai links that connector (phnx-labs/agents#7484). |
| jaw9c/awesome-remote-mcp-servers | [PR #3777](https://github.com/jaw9c/awesome-remote-mcp-servers/pull/3777) | Opened 2026-12-10. |
| Grok marketplace (Grok Bot and Cursor) | grok.com/marketplace/submit-a-plugin | Submitted 2026-12-09; not in the plugin marketplace as of 2026-12-12. |
| tensorchord/Awesome-LLMOps | [PR #1442](https://github.com/tensorchord/Awesome-LLMOps/pull/1442) | Opened 2026-12-12, LLMOps table; DCO passes. |
| VoltAgent/official-mcp-servers | [PR #218](https://github.com/VoltAgent/official-mcp-servers/pull/218) | Opened 2026-12-12, Emerging and Independent. |
| e2b-dev/awesome-ai-agents | [PR #2290](https://github.com/e2b-dev/awesome-ai-agents/pull/2290) | Opened 2026-12-12, replaces the retired-app PR #433. Needs the e2b CLA signed (e2b.dev/docs/cla), then a `@cla-bot check` comment. |
| pingan8787/awesome-ai-tools | [PR #602](https://github.com/pingan8787/awesome-ai-tools/pull/602) | Opened 2026-12-12, Dev section. |
| yzfly/Awesome-AGI-Agents | [PR #46](https://github.com/yzfly/Awesome-AGI-Agents/pull/46) | Opened 2026-12-12, Agents 开发平台 table. |
| JSONbored/awesome-claude (HeyClaude) | [PR #6116](https://github.com/JSONbored/awesome-claude/pull/6116) | Opened 2026-12-12, `content/mcp/rush-mcp.mdx`. |
| Kilo Code marketplace | [Kilo-Org/kilo-marketplace#1105](https://github.com/Kilo-Org/kilo-marketplace/pull/1105) | Opened 2026-12-12: `mcps/rush/MCP.yaml`, remote OAuth. Their review bot recommends merge. |
| 5ire (mcpsvr.com) | [nanbingxyz/mcpsvr#187](https://github.com/nanbingxyz/mcpsvr/pull/187) | Opened 2026-12-12: `servers/rush.json` through `mcp-remote`. |
| mcphub.nvim registry | [ravitemer/mcp-registry#135](https://github.com/ravitemer/mcp-registry/pull/135) | Opened 2026-12-12: `servers/rush.yaml`. |
| Obot MCP catalog | [obot-platform/mcp-catalog#1775](https://github.com/obot-platform/mcp-catalog/pull/1775) | Opened 2026-12-12: `remotes/rush.yaml` with the 20 tools from the server card. |
| Raycast MCP Registry extension | [raycast/extensions#34965](https://github.com/raycast/extensions/pull/34965) | Opened 2026-12-12: an `OFFICIAL_ENTRIES` row with `remoteUrl: https://api.phoenix.so/mcp` and a CHANGELOG line. Not built locally (no macOS Raycast); their CI builds it. |
| claude-code-templates (aitmpl.com) | [davila7/claude-code-templates#2049](https://github.com/davila7/claude-code-templates/pull/2049) | Opened 2026-12-12: `cli-tool/components/mcps/devtools/rush.json`, remote `http`. |
| mcp.directory | mcp.directory/submit and /submit-skill | Submitted 2026-12-12: the repo as a server, and `hand-off-a-task` as a skill. Review promised within 24 hours, by email to contact@phoenix.so. |
| claude-plugins.dev | [Kamalnrf/claude-plugins#155](https://github.com/Kamalnrf/claude-plugins/issues/155) | Its crawler had not indexed the repo after a month; asked for indexing 2026-12-12. buildwithclaude.com reads similar data, so recheck it after. |
| skills.sh | [search](https://skills.sh/api/search?q=phnx-labs) | Ranks by skills CLI install telemetry; no form. `npx skills add phnx-labs/rush-mcp` was run 2026-12-12 (all six installed). Shows once the install count is picked up. |

## Started, not finished

| Directory | State | Next step |
|---|---|---|
| Glama | Lists [`so.phoenix/rush`](https://glama.ai/mcp/connectors/so.phoenix/rush) from the registry. Ownership verified 2026-11-12 through `https://phoenix.so/.well-known/glama.json` (getrush.ai Google account). Unhealthy: its health check calls `/mcp` with no credentials and gets 401 `AUTH_FAILED`. | Add a test profile under Admin → Test profile. It needs a standing Rush credential (OAuth sign-in or an API key header); the owner picks which account. |
| awesome-remote-mcp-servers | Not filed. | Its CONTRIBUTING needs a Glama connector badge, an endpoint that answers `initialize`, a page on our own website linking to the Glama connector (a README does not count) and a star on the repo from the PR's account. Fix the Glama row first, then add the link on getrush.ai. punkpeye/awesome-mcp-servers sends remote-only servers here. |
| github/awesome-copilot (41k stars) | Filed as [issue #6968](https://github.com/github/awesome-copilot/issues/6968); automated intake passed, labelled ready-for-review. | Maintainer review. |

## Not submitted

| Directory | Why |
|---|---|
| Goose extensions directory | Closed to new entries: authors publish to the official MCP Registry, where Rush already is. |
| Smithery | Taken over by Arcade; accounts and publishing shut down 2026-10-31, and it now lists a curated set of verified servers (smithery.ai/future). |
| PulseMCP | Not taking submissions (page updated 2026-09-03); it ingests the official registry. |
| claudemarketplaces.com | No submission: it crawls public repos (not found there 2026-12-12). A hand review costs $9, no refunds; owner's call. |
| MCP Market (mcpmarket.com) | Paid only, checked 2026-12-09: $29 one-time for a GitHub repo, $69 one-time for a remote MCP; the form has no free option. Not listed. |
| punkpeye/awesome-mcp-servers | Its CONTRIBUTING scopes it to servers you install and run yourself and sends remote-only servers to awesome-remote-mcp-servers (above). |
| T3 Code | No directory. MCP servers are added by hand in Settings → Tools or `~/.t3/userdata/settings.json`, or copied from the agents' own configs ([docs/user/tools.md](https://github.com/pingdotgg/t3code/blob/main/docs/user/tools.md)). |
| hesreallyhim/awesome-claude-code | Eligible since this repo is over 14 days old with recent commits, but its CONTRIBUTING requires recommendations "created by human beings": the owner files its issue form. |
| Tessl Registry, Skills Directory (skillsdirectory.com), LobeHub Skills | Each needs an account sign-up that accepts its terms (owner's call). Tessl runs evals and shows a quality score. |
| heilcheng/awesome-agent-skills, VoltAgent/awesome-agent-skills | heilcheng needs 20+ stars and a repo older than 14 days; VoltAgent takes no brand-new skills. Revisit once skills.sh shows installs. |

## Checking status

- Registry: `curl -s 'https://registry.modelcontextprotocol.io/v0/servers?search=so.phoenix/rush'`
- Server and sign-in: `curl -s https://api.phoenix.so/.well-known/mcp/server-card.json` and `/.well-known/oauth-authorization-server`
