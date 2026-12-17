# Directory listings

The one page that tracks where Rush is listed: every directory, marketplace,
registry and automation platform, what was submitted there, and what each is
waiting on. Update a row when its status changes. Submission fields and review
test cases are in [SUBMISSION.md](SUBMISSION.md).

Last checked: 2026-12-17.

## What we list

| Piece | What it is | Where it lives |
|---|---|---|
| MCP server | `https://api.phoenix.so/mcp`, streamable HTTP, OAuth with dynamic client registration or a Rush API key. 20 tools: `create_session`, `get_session`, `wait_for_sessions`, `list_sessions`, `send_session_message`, `cancel_session`, `list_session_events`, `get_session_changes`, `get_session_artifact`, `list_agents`, `get_agent`, `create_agent`, `update_agent`, `create_project`, `list_projects`, `get_project`, `list_models`, `list_connections`, `connect_account`, `list_repositories` | rush/api; tool list at `https://api.phoenix.so/.well-known/mcp/server-card.json` |
| Plugin | The MCP server plus six skills, packaged for Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot CLI and Antigravity | this repo: `plugins/rush-cloud` (Agent Plugins `plugin.json`, Antigravity `mcp_config.json`), `.claude-plugin`, `.codex-plugin`, `.cursor-plugin`, `gemini-extension.json` |
| Skills | `get-started`, `hand-off-a-task`, `fix-a-bug`, `review-a-pr`, `run-in-parallel`, `save-an-agent` | `plugins/rush-cloud/skills/` |
| Registry entry | `so.phoenix/rush` in the official MCP Registry | `server.json` |
| n8n node | `n8n-nodes-rush` on npm, published from GitHub Actions with provenance | [phnx-labs/n8n-nodes-rush](https://github.com/phnx-labs/n8n-nodes-rush) |
| Zapier app | Built from the MCP server | developer.zapier.com app 252857 |

## At a glance

| Status | Count | Section |
|---|---|---|
| Live | 31 | [Live](#live) |
| Agent apps and automation platforms, in review or waiting | 12 | [Agent apps and automation platforms](#agent-apps-and-automation-platforms) |
| Directory PRs and forms in review | 39 | [In review](#in-review) |
| Started, not finished | 9 | [Started, not finished](#started-not-finished) |
| Not submitted, with the reason | 40 | [Not submitted](#not-submitted) |

## Live

| Directory | Listing | Notes |
|---|---|---|
| Official MCP Registry | [`so.phoenix/rush`](https://registry.modelcontextprotocol.io/v0/servers?search=so.phoenix/rush) | Published from `server.json` with `mcp-publisher login http --domain phoenix.so` (key in the `mcp-registry` secrets bundle; public half at `https://phoenix.so/.well-known/mcp-registry-auth`). Company namespace, product name (owner, 2026-11-12). The old `ai.getrush/rush` 1.0.0 (`api.prix.dev`, API key header) is to be marked deprecated. |
| Gemini CLI extensions gallery | [`rush-cloud` by @phnx-labs/rush-mcp](https://geminicli.com/extensions/#phnx-labsrush-mcp) | Listed 2026-12-09. The gallery crawls tagged public repos with the `gemini-cli-extension` topic daily; it picked Rush up once release [v1.2.0](https://github.com/phnx-labs/rush-mcp/releases/tag/v1.2.0) existed. A new version needs a new tag. |
| Indie Hackers | [indiehackers.com/product/rush](https://www.indiehackers.com/product/rush) | Under the owner's account (themuqsit); confirmed in the browser 2026-12-14. The link to getrush.ai is nofollow. The site answers scripts with 403, so check it in a browser. |
| Peerlist | [peerlist.io/muqsit/project/rush](https://peerlist.io/muqsit/project/rush) | Launched on Launchpad for Week 51 (2026-12-14 to 2026-12-20) from the owner's account, after the owner paid $19 for ID verification. "Visit" is a script button, not a link, so it passes no link value. Featuring on Scroll starts at $29 (owner's call). |
| DevHunt | [devhunt.org/tool/rush](https://devhunt.org/tool/rush) | Submitted by the owner on 2026-12-14 and public, in the free queue for the week of 2031-12-02 (9,497 tools ahead). The link to getrush.ai is nofollow. A followed link and a chosen launch week cost $49 once (owner's call); each post about Rush on X or LinkedIn that tags @devhunt_ moves it at least 1,000 places up. |
| abordage/awesome-mcp | [AI Platforms](https://github.com/abordage/awesome-mcp#ai-platforms) | Merged 2026-12-15 in [PR #432](https://github.com/abordage/awesome-mcp/pull/432), linking phnx-labs/rush-mcp. The README is regenerated from `repositories.yaml` by the list's own workflow. |
| kailiu42/awesome-coding-agents | [CLI Agent Helpers](https://github.com/kailiu42/awesome-coding-agents#cli-agent-helpers) | Merged 2026-12-15 in [PR #165](https://github.com/kailiu42/awesome-coding-agents/pull/165), linking phnx-labs/rush-mcp, tagged `hosted` and `commercial` at the maintainer's request. |
| mcphub.nvim registry | [`rush`](https://ravitemer.github.io/mcp-registry/registry.json) | Merged 2026-12-15 in [ravitemer/mcp-registry#144](https://github.com/ravitemer/mcp-registry/pull/144) as `servers/rush.yaml`, `officialRegistryName: so.phoenix/rush`; in the published registry.json the same day. |
| michielhdoteth/awesome-ai-agent-tools | `plugins/catalog.json`, id `rush-cloud` (Claude Code) | Merged 2026-12-15 in [PR #425](https://github.com/michielhdoteth/awesome-ai-agent-tools/pull/425) after a conflict with another new entry was resolved. |
| G2 | [Rush, by Phoenix Horizon](https://www.g2.com/products/phoenix-horizon-rush/reviews) | Live (categories Agentic AI Software and AI Agent Builders Software, 0 reviews). Claimed 2026-12-15 through Google sign-in (claim request 2055983). Updated 2026-12-16/17 via myG2: Cross-Marketplaces 3/3 completed (Hosted Deployment + Knowledge Base), overview screenshot saved (`id 2055071`), G2 profile at 4/7 (100% of free tier; remaining 3 require Starter). |
| Capterra | [capterra.com/p/10314855/Rush/](https://www.capterra.com/p/10314855/Rush/) | Published via unified myG2 dashboard (5/6 completed: long/short descriptions, target market, and 5 screenshots live; only optional video blank). Checked 2026-12-17. |
| GetApp | [getapp.com/all-software/a/rush-3/](https://www.getapp.com/all-software/a/rush-3/) | Published via unified myG2 dashboard (5/6 completed: descriptions, benefits, tagline, and screenshots live; only optional video blank). Checked 2026-12-17. |
| Software Advice | [softwareadvice.com/product/822391-Rush/](https://www.softwareadvice.com/product/822391-Rush/) | Published via unified myG2 dashboard (2/3 completed: long description live; only optional video blank). Checked 2026-12-17. |
| cursor.directory | [plugin page](https://cursor.directory/plugins/rush-2) (slug `rush` was taken) | Public as of 2026-12-09; cursor.directory now redirects to grok-build.directory. The page lists the MCP server and the six skills. Its MCP submit path (`/mcp/new`) redirects to the plugin form, so there is no separate MCP entry. No logo (the form takes a file only). |
| mcpservers.org | [`phnx-labs/rush-mcp`](https://mcpservers.org/servers/phnx-labs/rush-mcp) and [`getrush-ai-docs-concepts-mcp-server`](https://mcpservers.org/servers/getrush-ai-docs-concepts-mcp-server) | Free listings, links `rel=nofollow`. Premium ($39 one-time, not bought) adds an official badge, search priority, review within 24 hours and a dofollow link. |
| awesome-codex-plugins (HOL) | [README entry](https://github.com/hashgraph-online/awesome-codex-plugins#readme) | Merged 2026-11-12 in [PR #710](https://github.com/hashgraph-online/awesome-codex-plugins/pull/710) after the logo dropped under their 50 KB icon limit (#13). The listing can be claimed at hol.org/guard/plugins with a GitHub sign-in. |
| SkillsMP | [phnx-labs/rush-mcp skills](https://skillsmp.com/creators/phnx-labs/rush-mcp/plugins-rush-cloud-skills-get-started) | Indexes public GitHub on its own; its API listed all six skills on 2026-12-12 with 0 stars, so the 2-star rule no longer applies. |
| HeyClaude (JSONbored/awesome-claude) | [heyclau.de/entry/mcp/rush-mcp](https://heyclau.de/entry/mcp/rush-mcp) | Merged 2026-12-12 in [PR #6116](https://github.com/JSONbored/awesome-claude/pull/6116) after three wording fixes the maintainer asked for. Links to getrush.ai and the MCP docs are followed (`rel=noreferrer`, no nofollow). |
| Piebald-AI/awesome-gemini-cli and awesome-gemini-cli-extensions | README entries | Merged 2026-12-12 ([#531](https://github.com/Piebald-AI/awesome-gemini-cli/pull/531), [#231](https://github.com/Piebald-AI/awesome-gemini-cli-extensions/pull/231)) after the repos were starred. GitHub links are nofollow. |
| agentskill.sh | [@phnx-labs](https://agentskill.sh/@phnx-labs) | Imported 2026-12-12 from the repo URL at agentskill.sh/submit: 6 skills found, 6 imported. It syncs daily. Connecting GitHub there adds a verified badge (not done). |
| getrush.ai (skills CLI) | `npx skills add getrush.ai` | Live 2026-12-12 in rush/web 0.12.294: getrush.ai serves the Agent Skills discovery index at [/.well-known/agent-skills/index.json](https://getrush.ai/.well-known/agent-skills/index.json) (schema 0.2.0) with the six skills here plus the site's own `rush` skill, read from this repo's main at each rush/web release. |
| LobeHub | [phnx-labs-rush-mcp](https://lobehub.com/mcp/phnx-labs-rush-mcp) | Listed 2026-12-09 from the public repo. |
| n8n template library | [Run cloud coding tasks with Rush agents from an n8n form](https://n8n.io/workflows/24696) | Submitted 2026-12-10, approved 2026-12-11. |
| Sagargupta16/awesome-mcp-servers | [PR #1004](https://github.com/Sagargupta16/awesome-mcp-servers/pull/1004) | Merged 2026-12-12 after the star. |
| TensorBlock/awesome-mcp-servers | [PR #9271](https://github.com/TensorBlock/awesome-mcp-servers/pull/9271) | Merged 2026-12-12 into `docs/code-execution.md`; profile https://tensorblock.co/mcp/servers/getrush-ai-docs-concepts-mcp-server-4df8b35b once their deploy runs. |
| acvnace/awesome-vibe-coding-resources | [README entry](https://github.com/acvnace/awesome-vibe-coding-resources#readme) | Merged 2026-12-13 in [PR #442](https://github.com/acvnace/awesome-vibe-coding-resources/pull/442), after the review that led to rush-mcp #42 (skills start Rush only when asked). Links the plugin repo. |
| VoltAgent/official-mcp-servers | [README entry](https://github.com/VoltAgent/official-mcp-servers#readme) | Merged 2026-12-13 in [PR #218](https://github.com/VoltAgent/official-mcp-servers/pull/218) under Emerging and Independent. Links getrush.ai/docs/concepts/mcp-server/. |
| toolsdk-ai/toolsdk-mcp-registry | [`packages/coding-agents/rush.json`](https://github.com/toolsdk-ai/toolsdk-mcp-registry/blob/main/packages/coding-agents/rush.json) | Merged 2026-12-13 in [PR #2050](https://github.com/toolsdk-ai/toolsdk-mcp-registry/pull/2050). Their generated README index did not list Rush yet on 2026-12-13; it regenerates on their side. |
| 5ire (mcpsvr.com) | [nanbingxyz/mcpsvr#187](https://github.com/nanbingxyz/mcpsvr/pull/187) | Merged 2026-12-14: `servers/rush.json` (through `mcp-remote`) in 5ire's server catalog. |
| Claude plugin directory | Rush Agents, live in the Claude plugin directory (claude.ai and Claude Code) | Live 2026-12-14 at 1.2.7. The automatic policy refused 1.2.3 to 1.2.6 for install wording in the README and for `connect_account` taking any server address; rush/api 0.6.568 made it take a catalog server by name. |
| Glama | [`so.phoenix/rush`](https://glama.ai/mcp/connectors/so.phoenix/rush) | Listed from the registry; ownership verified 2026-11-12 through `https://phoenix.so/.well-known/glama.json`. Healthy since 2026-12-14 23:22 UTC with all 20 tools indexed. Its health check signs in with a "Read runs only" API key from a separate, empty Rush account (secrets bundle `rush-glama-test`, PHNX-4762), set under Admin → Test profile. The key can list tools and read runs but cannot start one; it expires 2027-12-14, so renew it before then. |

## Agent apps and automation platforms

| Platform | Submitted | Status, and what it waits on |
|---|---|---|
| Claude connectors directory | claude.ai/directory/manage, MCP connector, 2026-12-06 | In review, no reviewer feedback as of 2026-12-14. |
| OpenAI (ChatGPT apps and Codex plugins) | platform.openai.com/plugins, 2026-12-09 | Rush 1.2.0 in review, with test cases and a demo video ([PR #19](https://github.com/phnx-labs/rush-mcp/pull/19)). OpenAI estimates review completion by 2026-12-24 (read 2026-12-14). |
| Cursor Marketplace | cursor.com/marketplace/publish, 2026-12-08 | No reply as of 2026-12-12; no page at cursor.com/marketplace/rush. Questions go to marketplace-publishing@cursor.com. |
| Grok marketplace (Grok Bot and Cursor) | grok.com/marketplace/submit-a-plugin | Submitted 2026-12-09; not in the plugin marketplace as of 2026-12-12. |
| Meta Muse | platform.muse.ai (Meta account muqsit@getrush.ai), 2026-12-09 | In review since 2026-12-17: all three documents submitted. Technical details 2026-12-16 (MCP host verified by rush/api 0.6.582, OAuth with a Muse-registered client, scopes `runs:read` `runs:write`, two test users validated, each in its own empty org, not Phoenix's); data processing questionnaire 2026-12-16; business verification through Persona 2026-12-17. Meta's guidelines say status lives only in the portal and emails about it get no answer. |
| Zapier | [developer.zapier.com app 252857](https://developer.zapier.com/app/252857/publishing) | Version 1.1.0 submitted for review 2026-12-12 ("Version 1.1.0 went pending") after 3 users had live Classic Zaps. Next Gen (AI-built) Zaps did not count toward the 3. Zapier replies by email within about a week. Still pending 2026-12-14. The free plan was at 827 of 1,000 tasks: "Rush test: Find Sessions" fires on every new session in the org, so it was turned off 2026-12-14 and the other 12 test Zaps stay on. Its STALE_ETAG errors (Dec 12 and 13) were two runs seconds apart both changing the same saved agent, the API refusing the second edit as intended. |
| Composio toolkit | composio.dev/partnerships/toolkit/instant | Applied 2026-12-09 as a Toolkit Partnership (remote MCP, OAuth with dynamic registration, API key). Composio Instant left unticked. Reply promised in 3 to 5 business days, to contact@phoenix.so. |
| n8n verified community node | creators.n8n.io, `n8n-nodes-rush` 0.1.1, demo video 2026-12-14 | Approved 2026-12-14 (email: "approved by the n8n team and is now part of our verified nodes"); n8n publishes it in its node panel next. |
| n8n Tech Partner (in-app MCP registry) | n8n partner form, 2026-12-09 | Application received; n8n said 5 business days. |
| Activepieces piece | [activepieces/activepieces#18232](https://github.com/activepieces/activepieces/pull/18232) | Open; needs the Activepieces CLA signed (owner's call). |
| Gumloop | help-form integration request, 2026-12-09 | No public listing path; ticket filed. |
| Antigravity Marketplace (partners catalog, 117 plugins) | Google's [Antigravity Plugin Interest Form](https://forms.gle/2EX5RFYPoJe1UgxR9), submitted 2026-12-15 ("Your response has been recorded"): Phoenix Horizon, Inc. (Rush), getrush.ai, contact@phoenix.so, docs at the README's Antigravity section, and the three plugin commitments agreed | Google follows up by email if it has questions. Before it lists Rush, `plugin.json` needs `displayName`, a bundled `logo` and `suggestedPrompts` at the top level. The Agent Plugins 1.0.0 schema that awesome-copilot checks does not allow them, and `agy` ignores them under `extensions` or a `com.google.antigravity/` folder. Settle the packaging when Google replies. |

## In review

| Directory | Submitted | Waiting on |
|---|---|---|
| Docker MCP registry | [PR #7006](https://github.com/docker/mcp-registry/pull/7006) | Maintainer review. SV Atlas's PR #5531 has waited since 2026-10-09. |
| mcp.so | [issue #7203](https://github.com/chatmcp/mcpso/issues/7203) (still open, no comments) | Live: [mcp.so/server/rush](https://mcp.so/server/rush) ("Rush MCP Server: Tools, Setup & Config", checked 2026-12-16) lists `https://api.phoenix.so/mcp` and links getrush.ai. |
| treg.to catalog | [superdesigndev/treg#2489](https://github.com/superdesigndev/treg/pull/2489) | Opened 2026-12-09 from phnx-labs/treg `vendor/rush`: start, read and cancel a run on the team's own key. Validator and live verify pass. Open questions for maintainers: per-run price, async shape, org id as a path credential. |
| GitHub MCP Registry (github.com/mcp) | Nominated 2026-12-08 by email to partnerships@github.com, support request 181043 | GitHub replied 2026-12-10: its automation reads the repository from the official registry entry, which had none. `server.json` names it from 1.2.1; publish 1.2.1 to the official registry, then reply on the request so GitHub re-runs the review. |
| Cline MCP marketplace | [cline/mcp-marketplace#4642](https://github.com/cline/mcp-marketplace/issues/4642) | Filed 2026-12-09 with `assets/logo-400.png`. Cline CLI 3.0.76 set the server up from `llms-install.md` (correct `cline_mcp_settings.json`, loaded as `streamableHttp`, waiting on OAuth); the browser sign-in was not done headlessly. |
| OpenCode ecosystem page | [anomalyco/opencode#69559](https://github.com/anomalyco/opencode/pull/69559) | Opened 2026-12-09: one row in the V1 docs Projects table. The current docs have no ecosystem page. Open additions there are often closed by an automated cleanup; the last one merged was 2026-10-05. |
| mcpHQ/awesome-mcp-servers (mcphq.org) | [PR #1520](https://github.com/mcpHQ/awesome-mcp-servers/pull/1520) | Opened 2026-12-12: `data/servers.json`, AI, Agents, and Memory, remote OAuth. |
| yzfly/Awesome-MCP-ZH | [PR #1521](https://github.com/yzfly/Awesome-MCP-ZH/pull/1521) | Opened 2026-12-12: one row in 💻 开发与代码执行, Chinese description, hosted endpoint. (#1520 closed: based on an older README.) |
| jamesmurdza/awesome-ai-devtools | [PR #1679](https://github.com/jamesmurdza/awesome-ai-devtools/pull/1679) | Opened 2026-12-12 in Web-Based Tools → Coding Agents. Slow maintainer: our agents-cli PR #938 has waited since 2026-08-06. |
| taskade/awesome-vibe-coding | [PR #261](https://github.com/taskade/awesome-vibe-coding/pull/261) | Opened 2026-12-12: one row at the bottom of AI Agents & Autonomous Coding, links getrush.ai. |
| spencerpauly/awesome-cursor-skills | [PR #228](https://github.com/spencerpauly/awesome-cursor-skills/pull/228) | Closed unmerged 2026-12-14 14:01 UTC, no comment: the maintainer closed every open PR (#224 to #230) in the same minute. |
| WagnerAgent/awesome-mcp-servers-devops | [PR #197](https://github.com/WagnerAgent/awesome-mcp-servers-devops/pull/197) | Opened 2026-12-14: one row at the bottom of Coding Agents. Its last merge was 2026-11-12. |
| aliammari1/awesome-ai-tools | [Issue #774](https://github.com/aliammari1/awesome-ai-tools/issues/774) | Filed 2026-12-14 through its tool form: ai-agents, paid, links getrush.ai, affiliation disclosed. A maintainer turns it into a PR. |
| sylviangth/awesome-remote-mcp-servers | [PR #796](https://github.com/sylviangth/awesome-remote-mcp-servers/pull/796) | Opened 2026-12-14: an entry at the bottom of Developer Tools. Its last merge was 2026-11-23, and hundreds of PRs are queued. |
| AIAnytime/Awesome-MCP-Servers | [PR #1155](https://github.com/AIAnytime/Awesome-MCP-Servers/pull/1155) | Opened 2026-12-14: `servers/rush.json` plus its README line in Agents, IDEs & developer tools. Merged once it lists the server on mcp.aianytime.net with a nightly status check. |
| ToolPilot | Free listing (backlink) | Submitted 2026-12-15 through their form as contact@phoenix.so, backlink https://getrush.ai/docs/concepts/mcp-server/; thank-you page "Your submission has been received". Free review takes up to 60 days. |
| Dang | Free listing (backlink) | Backlink https://getrush.ai/docs/concepts/mcp-server/ verified; full listing submitted 2026-12-15 (category AI Agents, pricing Free trial). Dang's dashboard: "Rush is scheduled to go live between Jan 11 and Jan 13, 2027." The $49 upgrade to go live sooner was declined (no paid listings). Eligible while the reciprocal link stays live. |
| jqueryscript/awesome-claude-code | [PR #1197](https://github.com/jqueryscript/awesome-claude-code/pull/1197) | Opened 2026-12-14: one line at the end of Claude Plugins. The maintainer adds resources in batches, last on 2026-11-30. |
| MobinX/awesome-mcp-list | [PR #1938](https://github.com/MobinX/awesome-mcp-list/pull/1938) | Opened 2026-12-12. The list asks for the server's source repository; this repo holds the manifests, so it may be closed. |
| YuzeHao2023/Awesome-MCP-Servers | [PR #1317](https://github.com/YuzeHao2023/Awesome-MCP-Servers/pull/1317) | Opened 2026-12-12. Few outside PRs merge there. |
| ai-boost/awesome-harness-engineering | [PR #672](https://github.com/ai-boost/awesome-harness-engineering/pull/672) | Declined 2026-12-12: they list only open-source projects or engineering articles. |
| ai-for-developers/awesome-ai-coding-tools | [PR #1729](https://github.com/ai-for-developers/awesome-ai-coding-tools/pull/1729) | Opened 2026-12-12, Coding Agents. |
| BehiSecc/awesome-claude-skills | [PR #2043](https://github.com/BehiSecc/awesome-claude-skills/pull/2043) | Opened 2026-12-12. |
| karanb192/awesome-claude-skills | [PR #1002](https://github.com/karanb192/awesome-claude-skills/pull/1002) | Opened 2026-12-12. |
| composio-community/awesome-claude-plugins | [PR #1000](https://github.com/composio-community/awesome-claude-plugins/pull/1000) | Opened 2026-12-12. |
| punkpeye/awesome-remote-mcp-servers | [PR #2244](https://github.com/punkpeye/awesome-remote-mcp-servers/pull/2244) | Entry points at the `so.phoenix/rush` Glama connector (2026-12-11). getrush.ai links that connector, and Glama reads Healthy since 2026-12-14 (said so on the PR). Waits on the maintainer. |
| jaw9c/awesome-remote-mcp-servers | [PR #3777](https://github.com/jaw9c/awesome-remote-mcp-servers/pull/3777) | Opened 2026-12-10. |
| tensorchord/Awesome-LLMOps | [PR #1442](https://github.com/tensorchord/Awesome-LLMOps/pull/1442) | Opened 2026-12-12, LLMOps table; DCO passes. |
| e2b-dev/awesome-ai-agents | [PR #2290](https://github.com/e2b-dev/awesome-ai-agents/pull/2290) | CLA signed 2026-12-12; the bot passes. Waiting on the maintainer. |
| pingan8787/awesome-ai-tools | [PR #602](https://github.com/pingan8787/awesome-ai-tools/pull/602) | Opened 2026-12-12, Dev section. |
| yzfly/Awesome-AGI-Agents | [PR #46](https://github.com/yzfly/Awesome-AGI-Agents/pull/46) | Opened 2026-12-12, Agents 开发平台 table. |
| Kilo Code marketplace | [Kilo-Org/kilo-marketplace#1105](https://github.com/Kilo-Org/kilo-marketplace/pull/1105) | Opened 2026-12-12: `mcps/rush/MCP.yaml`, remote OAuth. Their review bot recommends merge. |
| Obot MCP catalog | [obot-platform/mcp-catalog#1775](https://github.com/obot-platform/mcp-catalog/pull/1775) | Opened 2026-12-12: `remotes/rush.yaml` with the 20 tools from the server card. |
| Raycast MCP Registry extension | [raycast/extensions#34965](https://github.com/raycast/extensions/pull/34965) | Opened 2026-12-12: an `OFFICIAL_ENTRIES` row with `remoteUrl: https://api.phoenix.so/mcp` and a CHANGELOG line. Not built locally (no macOS Raycast); their CI builds it. |
| claude-code-templates (aitmpl.com) | [davila7/claude-code-templates#2049](https://github.com/davila7/claude-code-templates/pull/2049) | Opened 2026-12-12: `cli-tool/components/mcps/devtools/rush.json`, remote `http`. |
| mcp.directory | mcp.directory/submit and /submit-skill | Submitted 2026-12-12: the repo as a server, and `hand-off-a-task` as a skill. Review promised within 24 hours, by email to contact@phoenix.so. |
| claude-plugins.dev | [Kamalnrf/claude-plugins#155](https://github.com/Kamalnrf/claude-plugins/issues/155) | Its crawler had not indexed the repo after a month; asked for indexing 2026-12-12. buildwithclaude.com reads similar data, so recheck it after. |
| skills.sh | [search](https://skills.sh/api/search?q=phnx-labs) | Ranks by skills CLI install telemetry; no form. `npx skills add phnx-labs/rush-mcp` was run 2026-12-12 (all six installed). Shows once the install count is picked up. |
| biTQ-m/awesome-antigravity-plugins (214 stars) | [PR #121](https://github.com/biTQ-m/awesome-antigravity-plugins/pull/121) | Opened 2026-12-15, after [#82](https://github.com/phnx-labs/rush-mcp/pull/82) made `agy plugin install` of `plugins/rush-cloud` install the `rush` server with the skills, and documented it. Entry under Cloud, SRE & Personal Agent Assistants, in English and Chinese; the list's `validate.py` passes. The list merges most PRs the same day. |

## Started, not finished

| Directory | State | Next step |
|---|---|---|
| AlternativeTo | Submitted as "Rush Cloud" from the owner's account 2026-12-13; tags (AI agent, AI coding assistant, code review, task automation, recurring tasks) and Commercial pricing ($40 to $300 a month) added 2026-12-14. In the free review queue. | Wait, or the owner pays $25 for priority review. |
| SaaSHub | [saashub.com/rush-cloud](https://www.saashub.com/rush-cloud) submitted from the owner's account; pricing filled and the listing verified 2026-12-14. Pending approval (a week to months). | Wait, or the owner pays for Priority+. |
| Launching Next | Submitted by the owner 2026-12-15 (submission 202537): in the free queue, estimated wait 4 months. | Wait; the fast-track upgrade is optional and the owner's call. |
| FutureTools | Submitted 2026-12-15 through its public form (no account): Generative Code, Paid, contact@phoenix.so. "Matt will review it." | Wait for review. |
| Insidr | Submitted 2026-12-15 through its public form (no account): AI Developer Tools, Paid. Confirmation sent to contact@phoenix.so; no promise of a listing. | Wait for review. |
| The AI Agent Index | Submitted 2026-12-15 as a free listing (no account): AI Coding Agents, autonomous engineer, $40 a month, MCP server. "Submission received"; free listings go live in weekly batches and do not link to the site. The $39 Editorial Review is the owner's call. | Wait for the go-live email to contact@phoenix.so. |
| Best AI Tools (bestaitools.com) | Suggested 2026-12-15 through its public form (no account): "it may take us a few days to review each tool suggestion". | Wait for review. |
| StackShare | Signed in as `MN` on `arc-work`; filled full "List a New Tool" form for Rush Cloud (`getrush.ai`, `/docs/`, descriptions, features, square logo) on 2026-12-16 and 2026-12-17. Every submit failed with StackShare's own backend error: "Our categorization service is temporarily unavailable. Please try again in a few minutes." | Retry once StackShare's categorization service recovers. |
| github/awesome-copilot (41k stars) | [Issue #6968](https://github.com/github/awesome-copilot/issues/6968) was rejected 2026-12-15 for packaging (fixed in #63 and #64). The resubmission, [issue #7188](https://github.com/github/awesome-copilot/issues/7188) with plugin path `plugins/rush-cloud`, was rejected 2026-12-16: each skill operates the paid Rush service, Rush's server instructions already cover the create, wait and read loop, and Copilot has its own cloud agent, so the plugin "doesn't add a distinct Copilot workflow beyond the Rush service". | Closed. A new submission needs a Copilot-specific workflow, then a new issue. |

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
| Jenqyang/Awesome-AI-Agents, slavakurilyak/awesome-ai-agents | Checked 2026-12-12. Jenqyang rejects an open-source wrapper whose value is a hosted service; slavakurilyak needs the product's own public repository, and an integration alone does not qualify. |
| ever-works/awesome-mcp-servers, appcypher/awesome-mcp-servers | Checked 2026-12-12: neither has merged a pull request recently. |
| aloth/awesome-ai-agents, backblaze-labs/awesome-agent-infrastructure, ikaijua/Awesome-AITools | Checked 2026-12-12. aloth takes a product with no 100-star repo only from an established vendor; backblaze-labs needs an adoption signal (100 stars, 1,000 monthly downloads or independent coverage); ikaijua asks for user counts. Retry once one of those is true. |
| GetBindu/awesome-claude-code-and-skills | Checked 2026-12-12: an automated check wants more than 10 stars on the linked repo; rush-mcp has fewer. |
| alexmili/awesome-mcp, jackyst0/awesome-agent-skills | Checked 2026-12-14: an automated check closes a PR whose repo has fewer than 10 stars (alexmili) or 512 stars (jackyst0). |
| zijian-ni/awesome-ai-agents-2026 | Checked 2026-12-14: wants 100 stars or third-party adoption and declines a submission from the sole maintainer of an unknown project; third-party nominations preferred. |
| karanb192/awesome-claude-code-mods | Checked 2026-12-14: catalogues plugins that ship hook modules; Rush ships skills and an MCP server, no hooks. |
| steven2358/awesome-generative-ai | Checked 2026-12-14: pull requests restricted to collaborators since 2026-11-20. |
| mb-mal/awesome-ai-agents-frameworks, Salesably/awesome-ai-agents-for-sales | Checked 2026-12-14: lists agent frameworks and sales agents; Rush is neither. |
| helloianneo/awesome-claude-code-skills | Checked 2026-12-14: one person's curated picks in Chinese, no outside entries merged. |
| dalisoft/awesome-ai-coding | Checked 2026-12-15: Orchestrators needs a repo at least 60 days old with 50 stars (rush-mcp: created 2026-11-04, 0 stars). |
| agamm/awesome-ai-sre | Checked 2026-12-15: wants SRE-specific tools with SOC 2, named customers or a top-3 Product Hunt finish. |
| SaaSworthy | Checked 2026-12-15: the free listing goes through a "Talk to Us" sales form, a message from the owner. |
| Aixploria | Checked 2026-12-15: no free listings, from $79. |
| Startup Stash | Checked 2026-12-15: free listings ended; the cheapest is a $19 editor review, not refunded on a no. Its tool pages link out followed (`rel="noopener external"`). Ahrefs DR 67. |
| AI Agents Directory | [Rush](https://aiagentsdirectory.com/agent/rush) | Live, verified 2026-12-15 (submitted the same day from a Rush account). The page links to getrush.ai with `rel="noopener noreferrer nofollow"`. Free listings need their badge on the homepage or footer: it is in the getrush.ai footer since rush/web 0.12.314. |
| NipunaRanasinghe/awesome-ai-agents | [PR #340](https://github.com/NipunaRanasinghe/awesome-ai-agents/pull/340) closed 2026-12-15: the list takes projects whose agent code lives in the repo, and the agent runs in Rush's cloud. |
| TopAI.tools, Easy With AI, Aitoolnet | Checked 2026-12-15: paid only ($47, $125 and $9.90 one-time). |
| There's An AI For That, Toolify | Checked 2026-12-15: need an account sign-up, and the launch plans are paid. |
| AI Agent Store (aiagentstore.ai) | Checked 2026-12-15: needs an account sign-up. |
| aitoolsdirectory.com | Checked 2026-12-15: lists consumer tools only and discards descriptions written with AI tools. |
| StartupInspire, Startupbase, mcpservers.com | Checked 2026-12-15: need an account (StartupInspire's also has a terms box). |
| KillerStartups | Checked 2026-12-15: submission starts with a newsletter sign-up. |
| AI Valley | Tried 2026-12-15: its public form answers "There was an error trying to send your message" on every submit (its mail is broken). Retry later. |
| kodustech/awesome-ai-code-review | Checked 2026-12-14: no merge since 2026-06-28 and a queue of unmerged tool PRs; run by Kodus, a code-review vendor. |
| rdmgator12/awesome-claude-connectors | Checked 2026-12-14: lists only connectors in Anthropic's official Connectors Directory. Eligible once Rush is in that directory (PHNX-4631). |
| bh-rat/awesome-mcp-enterprise | Checked 2026-12-14: lists infrastructure for building, hosting and securing MCP servers, not MCP servers. |
| tizkovatereza/awesome-ai-sandboxes, webcoyote/awesome-AI-sandbox | Checked 2026-12-14: list sandbox providers; Rush is not sold as one. |
| agent-analytics/awesome-multi-agent-orchestrators | Checked 2026-12-14: new entries need 10 stars on the linked repo. |
| webfuse-com/awesome-claude | Checked 2026-12-14: open-source projects only, last merge 2026-06-12. |

## Checking status

- Registry: `curl -s 'https://registry.modelcontextprotocol.io/v0/servers?search=so.phoenix/rush'`
- Server and sign-in: `curl -s https://api.phoenix.so/.well-known/mcp/server-card.json` and `/.well-known/oauth-authorization-server`
