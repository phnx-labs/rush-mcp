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
| Meta Muse connectors | [submission](https://platform.muse.ai/submissions/41656c1a-4b03-437f-9c34-60430e0e2a60/confirmation) | Submitted 2026-12-09 from the Meta account on muqsit@getrush.ai: existing MCP `https://api.phoenix.so/mcp`, no payments. Meta reviews function, security and legal, then lists it in Muse's directory. |
| LobeHub MCP marketplace | [Rush for agents](https://lobehub.com/mcp/phnx-labs-rush-mcp) | Listed (indexed from GitHub; shows 1.0.0, unvalidated). Checked 2026-12-09. |
| mcpservers.org (wong2/awesome-mcp-servers) | form | Submitted 2026-12-09 (free tier, remote, OAuth); review within 2 weeks. |
| jaw9c/awesome-remote-mcp-servers | [PR #3777](https://github.com/jaw9c/awesome-remote-mcp-servers/pull/3777) | Opened 2026-12-09. |
| punkpeye/awesome-remote-mcp-servers | [PR #2244](https://github.com/punkpeye/awesome-remote-mcp-servers/pull/2244) | Open since 2026-11-24. |
| Grok marketplace (Grok Bot, Cursor) | form at grok.com/marketplace/submit-a-plugin | Submitted 2026-12-09; page shows "In review". Tested in Grok first: custom connector `rush` connected by OAuth, and a chat ran Rush's list tools ("Rush agents (64 total across two pages)"). |
| n8n Tech Partner (MCP registry, later a verified node) | application form | Submitted 2026-12-09 from muqsit@getrush.ai: "Thanks, we have your application. The partner team reviews it and comes back within 5 business days." Next: 3 to 5 workflow templates on the MCP Client Tool. |
| Gumloop | integration request (help form, New Integration) | Submitted 2026-12-09: "Thank you for submitting a ticket!" Gumloop has no public listing path; users can already add https://api.phoenix.so/mcp as a custom MCP server. |
| n8n template library | creators.n8n.io workflow 24696 ("Run cloud coding tasks with Rush agents from an n8n form") | Submitted 2026-12-10 from creator account `rush` (muqsit@getrush.ai): AI check "Everything OK", now "Under review" by n8n's team. Tested on our n8n Cloud first: Rush session 33c6fef7 completed, \$0.13. Source: `integrations/n8n/hand-a-task-to-rush.json`. |
| Pipedream | [issue #22829](https://github.com/PipedreamHQ/pipedream/issues/22829) | App request filed 2026-12-10; Pipedream adds the app, then we contribute components. |
| Composio toolkit | composio.dev/partnerships/toolkit/instant | Applied 2026-12-09 as a Toolkit Partnership (remote MCP, OAuth with dynamic registration, API key). Composio Instant left unticked. Reply promised in 3 to 5 business days, to contact@phoenix.so. |
| treg.to catalog | [superdesigndev/treg#2489](https://github.com/superdesigndev/treg/pull/2489) | Opened 2026-12-09 from phnx-labs/treg `vendor/rush`: start, read and cancel a run on the team's own key. Validator and live verify pass. Open questions for maintainers: per-run price, async shape, org id as a path credential. |
| cursor.directory | [plugin page](https://cursor.directory/plugins/rush-2) (slug `rush` was taken) | Their security agent's scan; hidden until it finishes. No logo uploaded (the form takes a file only). |

## Started, not finished

| Directory | State | Next step |
|---|---|---|
| Glama | Lists [`so.phoenix/rush`](https://glama.ai/mcp/connectors/so.phoenix/rush) from the registry. Ownership verified 2026-11-12 through `https://phoenix.so/.well-known/glama.json` (getrush.ai Google account). Unhealthy: its health check calls `/mcp` with no credentials and gets 401 `AUTH_FAILED`. | Add a test profile under Admin → Test profile. It needs a standing Rush credential (OAuth sign-in or an API key header); the owner picks which account. |
| awesome-remote-mcp-servers | Not filed. | Needs a Healthy Glama listing (the Glama row above). |
| github/awesome-copilot (41k stars) | Install-tested with Copilot CLI 1.0.80 (`Installed 6 skills`). | File the external-plugin issue form. |

## Not submitted

| Directory | Why |
|---|---|
| Smithery | Taken over by Arcade; accounts and publishing shut down 2026-10-31, and it now lists a curated set of verified servers (smithery.ai/future). |
| PulseMCP | Not taking submissions (page updated 2026-09-03); it ingests the official registry. |
| claudemarketplaces.com | No submission: it crawls public repos. |
| SkillsMP, hesreallyhim/awesome-claude-code | Need 2+ stars, or 100 stars or 14 days of commits. |

## Checking status

- Registry: `curl -s 'https://registry.modelcontextprotocol.io/v0/servers?search=so.phoenix/rush'`
- Server and sign-in: `curl -s https://api.phoenix.so/.well-known/mcp/server-card.json` and `/.well-known/oauth-authorization-server`
