// Writes every client's manifest from source/plugin.json, so the copies never drift.
// `bun scripts/build.ts --check` fails when a generated file is out of date.
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const source = JSON.parse(await readFile(join(root, "source/plugin.json"), "utf8"));
const { name, plugin, marketplace, version, title, description, summary, url, registryName, repository, author, homepage, documentation, icon, keywords, interface: ui, onboardingSkill, review } = source;

const identity = { name: plugin, version, description, author, homepage, keywords, license: "MIT", repository };
const mcp = { mcpServers: { [name]: { type: "http", url } } };
const oauth = new URL(url).origin;
const openaiAuth = {
  type: "oauth",
  authorizationUrl: `${oauth}/oauth/authorize`,
  tokenUrl: `${oauth}/oauth/token`,
  registrationUrl: `${oauth}/oauth/register`,
  client: { mode: "dcr" },
};
// Anthropic's directory takes a folder holding only the plugin's own files, so Claude's plugin lives here.
const claudeDir = `plugins/${plugin}`;

const files: Record<string, unknown> = {
  [`${claudeDir}/.claude-plugin/plugin.json`]: {
    ...identity,
    displayName: ui.displayName,
    icon: ".claude-plugin/icon.png",
    documentationUrl: documentation,
    supportUrl: ui.supportURL,
    privacyPolicyUrl: ui.privacyPolicyURL,
    termsOfServiceUrl: ui.termsOfServiceURL,
  },
  [`${claudeDir}/.mcp.json`]: mcp,
  ".claude-plugin/marketplace.json": {
    name: marketplace,
    owner: { name: author.name, email: author.email, url: author.url },
    description,
    plugins: [{ name: plugin, displayName: ui.displayName, source: `./${claudeDir}`, description, category: "development", tags: keywords }],
  },
  ".codex-plugin/plugin.json": { ...identity, interface: ui, skills: `./${claudeDir}/skills/`, mcpServers: "./.mcp.json" },
  ".cursor-plugin/plugin.json": { ...identity, author: { name: author.name, email: author.email }, displayName: ui.displayName, logo: ui.logo, skills: `./${claudeDir}/skills/`, mcpServers: "./.mcp.json" },
  ".mcp.json": mcp,
  // OpenAI's upload reads sign-in from here and does not discover it from the server's metadata.
  "mcp.json": {
    $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
    mcpServers: { [name]: { type: "streamable-http", url, extensions: { "com.openai": { auth: openaiAuth } } } },
  },
  [`${claudeDir}/plugin.json`]: { $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json", ...identity },
  [`${claudeDir}/mcp.json`]: {
    $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
    mcpServers: { [name]: { type: "streamable-http", url } },
  },
  // Antigravity reads mcp.json only behind its enable-agent-plugins-spec flag; by default it reads this.
  [`${claudeDir}/mcp_config.json`]: { mcpServers: { [name]: { serverUrl: url } } },
  "plugin.json": {
    $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
    ...identity,
    extensions: { "com.openai": { interface: ui, onboardingSkill: onboardingSkill.replace("./", `./${claudeDir}/`), review } },
  },
  // Orca's community catalog lists a repository with this file at its root, the `orca-plugin` topic and a v<version> tag.
  "orca-plugin.json": {
    $schema: "https://raw.githubusercontent.com/stablyai/orca/main/docs/schemas/plugins/orca-plugin.v2.schema.json",
    manifestVersion: 2,
    execution: "declarative",
    id: plugin,
    name: ui.displayName,
    version,
    description,
    author: { name: author.name, url: author.url },
    repository,
    license: "MIT",
    homepage,
    icon: ui.logo.replace(/^\.\//, ""),
    engines: { orca: ">=1.4.276" },
    contributes: { mcpServers: [{ name, url }] },
  },
  "gemini-extension.json": { name: plugin, version, description, contextFileName: "GEMINI.md", mcpServers: { [name]: { httpUrl: url } } },
  "server.json": {
    $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
    name: registryName,
    title,
    description: summary,
    version,
    websiteUrl: homepage,
    repository: { url: repository, source: "github" },
    icons: [{ src: icon, mimeType: "image/png", sizes: ["512x512"] }],
    remotes: [{ type: "streamable-http", url }],
  },
};

const text: Record<string, string> = {
  "GEMINI.md": `# Rush

The \`${name}\` MCP server hands a task to an agent that works in its own cloud
computer and returns the result: a pull request, a report, files or an answer.
Work takes minutes: start it with \`create_session\`, then call
\`wait_for_sessions\` until it settles, and read it with \`get_session\`. The
workflows in \`${claudeDir}/skills/\` show how to combine the tools.
`,
  "llms-install.md": `# Installing Rush

Rush is a hosted remote MCP server; there is nothing to clone, build or run.
Add it to the MCP settings:

\`\`\`json
{"mcpServers":{"${name}":{"type":"streamableHttp","url":"${url}"}}}
\`\`\`

The first tool call opens a browser to sign in to Rush (OAuth 2.1 with dynamic
client registration and PKCE). Do not ask the user for an API key. Verify the
install by calling \`list_models\`.
`,
};

const rendered = new Map<string, string>([
  ...Object.entries(files).map(([path, value]) => [path, JSON.stringify(value, null, 2) + "\n"] as const),
  ...Object.entries(text),
]);

const check = process.argv.includes("--check");
const stale: string[] = [];
const copies: [string, string][] = [["LICENSE", `${claudeDir}/LICENSE`], [ui.logo.replace(/^\.\//, ""), `${claudeDir}/.claude-plugin/icon.png`]];
for (const [from, to] of copies) {
  if (check) {
    const [a, b] = await Promise.all([readFile(join(root, from)), readFile(join(root, to)).catch(() => Buffer.alloc(0))]);
    if (!a.equals(b)) stale.push(to);
  } else {
    await mkdir(dirname(join(root, to)), { recursive: true });
    await copyFile(join(root, from), join(root, to));
  }
}
for (const [path, body] of rendered) {
  const full = join(root, path);
  if (check) {
    const current = await readFile(full, "utf8").catch(() => "");
    if (current !== body) stale.push(path);
  } else {
    await mkdir(dirname(full), { recursive: true });
    await writeFile(full, body);
  }
}
if (stale.length) {
  console.error(`Out of date: ${stale.join(", ")}. Run: bun scripts/build.ts`);
  process.exit(1);
}
