# Submission fields

What the directory forms ask for, filled in once so every submission says the
same thing. Listing text comes from `source/plugin.json`. So do OpenAI's test cases and
demo video (`review` there, emitted as `extensions["com.openai"].review` in
the root `plugin.json`, which OpenAI's portal reads from the uploaded ZIP).
Other review material (annotation justifications, release notes) stays here
and is pasted into each portal.

| Field | Value |
|---|---|
| Name | Rush |
| One-liner | Hand a task to a cloud agent |
| Server URL | `https://api.phoenix.so/mcp` (Streamable HTTP) |
| Auth | OAuth 2.1 with dynamic client registration and PKCE S256; no API key |
| Website | https://getrush.ai |
| Documentation | https://getrush.ai/docs/concepts/mcp-server/ |
| Support | https://github.com/phnx-labs/rush-mcp/issues |
| Contact email | contact@phoenix.so |
| Privacy policy | https://getrush.ai/legal/privacy/ |
| Terms of service | https://getrush.ai/legal/terms/ |
| Category | Developer Tools |
| Reads or writes | Both. See the annotation table below. |
| Network destinations | `api.phoenix.so` (MCP and OAuth); sign-in and consent pages on `cloud.getrush.ai` and `id.phoenix.so` |
| Before connecting | A Rush account. Tasks on code need the Rush GitHub App on the repository. |
| Domain verification (OpenAI) | The portal's token, served as plain text at `https://api.phoenix.so/.well-known/openai-apps-challenge` |
| Demo video (OpenAI) | A recording of the five positive cases in ChatGPT and Codex |
| Reviewer account | A dedicated Rush account with sample sessions, a connected test repository and credit; sign-in with no email, SMS or magic-link step. Credentials go in the portal only. |

## Tool annotations

OpenAI and Anthropic both read the server's own values, which must be accurate
on every tool. A tool that starts work able to push code, open a pull request
or act in a connected account is a write with effects the person cannot take
back, so it is not read-only and is destructive; a tool confined to the
person's own Rush org is closed-world.

| Tool | readOnly | destructive | openWorld | Why |
|---|---|---|---|---|
| `create_session` | false | true | true | Starts an agent that can push a branch, open a pull request and act in the connected accounts it is given. |
| `send_session_message` | false | true | true | Continues that agent with new instructions, with the same reach. |
| `cancel_session` | false | true | false | Stops a run and releases its sandbox; unsaved work in it is lost. |
| `update_agent` | false | true | false | Replaces a saved agent's instructions and settings for every later run. |
| `create_agent` | false | false | false | Adds a saved agent in the person's org; nothing existing changes. |
| `create_project` | false | false | false | Adds a Project in the person's org; from a template, its automations start switched off. Nothing existing changes. |
| `connect_account` | false | false | true | Returns a sign-in link for a third-party account; the person opens it. |
| `get_session`, `wait_for_sessions`, `list_sessions`, `list_session_events`, `get_session_changes`, `get_session_artifact`, `list_agents`, `get_agent`, `list_projects`, `get_project`, `list_models`, `list_connections`, `list_repositories` | true | false | false | Read the person's own org; no change anywhere. |

## Release notes

First directory release. Hand a task to an agent that works in its own cloud
computer and returns a pull request, a report, files or an answer; wait for
one or several tasks, read what changed, reply to a running task or stop it,
and save reusable agents with standing instructions.

## Test cases

The five positive and three negative cases OpenAI asks for are `review.test_cases`
in `source/plugin.json`; edit them there and run `bun scripts/build.ts`. They name
the reviewer account's test repository, `phnx-canary/textstats`. Each positive case
passed in a real run through ChatGPT on 2026-12-09, recorded in the demo video at
`review.demo_recording_url`. Those runs used Rush's default model. Cases 1 to 4 now ask for
Haiku 4.5, the cheapest Claude on Rush's models, to keep a reviewer's runs cheap;
case 1 on Haiku 4.5 gave the right answer for $0.07 (default model: $0.18).
