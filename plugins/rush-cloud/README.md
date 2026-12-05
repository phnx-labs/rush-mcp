# Rush

Hand Rush a task from Claude: an agent does the work in its own cloud computer
and returns a pull request, a report, files or an answer, with a record of
every step. The plugin connects Claude to Rush's hosted MCP server at
`https://api.phoenix.so/mcp` and adds six skills that show Claude how to use
it well.

## Skills

- `get-started`: your first task, from asking to the result, in three turns.
- `hand-off-a-task`: write a task, start it, wait, read the result, continue or stop it.
- `fix-a-bug`: reproduce a bug, fix its cause and open a pull request with a test.
- `review-a-pr`: a review of one pull request, each finding with its file and line.
- `run-in-parallel`: many independent tasks at once, one cloud computer each.
- `save-an-agent`: a reusable agent with standing instructions, or one from Community.

## Install

In Claude Code:

```sh
claude plugin install rush-cloud --marketplace phnx-labs/rush-mcp
```

In claude.ai, add it from the plugin directory.

## Before you start

You need a Rush account. Tasks on code also need the Rush GitHub App on the
repository. The first time Claude calls a Rush tool, your browser opens to sign
in to Rush. Sign-in uses OAuth with dynamic client registration and PKCE, so
there is no API key to copy. Runs use the Claude or ChatGPT account you
connected to Rush, or Rush's own models within the free trial.

## What it sends and where

The plugin runs no code on your machine. Claude calls Rush's tools at
`api.phoenix.so` with the task you give it, and Rush returns each session's
status and result. Signing in opens Rush's sign-in and consent pages on
`api.phoenix.so`, `cloud.getrush.ai` and `id.phoenix.so` in your browser. The
run card that Claude draws opens a link only when you click it: the session in
the console (`cloud.getrush.ai`), its pull request on GitHub, or a download
link for a file it made.

A task reaches only the connections, repository and Project you name. Rush
keeps session histories for 24 months or until you delete them; the
[privacy policy](https://getrush.ai/legal/privacy/) covers what Rush collects,
who it shares it with and how long it keeps it.

## Help

- Documentation: https://getrush.ai/docs/concepts/mcp-server/
- Issues: https://github.com/phnx-labs/rush-mcp/issues
- Email: contact@phoenix.so
- Terms: https://getrush.ai/legal/terms/
