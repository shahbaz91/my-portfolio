// api/mcp.ts
//
// SETUP (for the static shahbaz91/my-portfolio repo — no framework needed):
//   1. In your repo root, create an `api/` folder (sibling to index.html).
//   2. Put this file at api/mcp.ts and data.ts at api/data.ts.
//   3. Add a package.json to the repo root if you don't have one yet:
//        npm init -y
//        npm install @modelcontextprotocol/sdk zod @vercel/node
//   4. Commit and push — Vercel auto-detects the /api folder as serverless
//      functions, on top of your existing static site. No other config needed.
//
// RESULT:
//   Your static site keeps working exactly as before at the root domain.
//   Your MCP endpoint is live at:
//     https://<your-vercel-domain>/api/mcp

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import {
  profile,
  services,
  projects,
  alsoWorkedOn,
  customPlugins,
  tools,
} from "./data";

function buildServer() {
  const server = new McpServer({
    name: "shahbaz-portfolio",
    version: "1.0.0",
  });

  server.tool(
    "get_profile",
    "Get Shahbaz Ali's professional summary, stats, and contact info",
    {},
    async () => ({
      content: [{ type: "text", text: JSON.stringify(profile, null, 2) }],
    })
  );

  server.tool(
    "get_services",
    "List the services Shahbaz offers (Shopware dev, migrations, frontend, plugins, checkout, multi-channel)",
    {},
    async () => ({
      content: [{ type: "text", text: JSON.stringify(services, null, 2) }],
    })
  );

  server.tool(
    "get_projects",
    "List Shahbaz's showcased Shopware e-commerce projects, optionally filtered by tag or category",
    {
      filter: z
        .string()
        .optional()
        .describe(
          "Optional keyword to filter projects by tag or category, e.g. 'B2B', 'Automotive', 'Frontend'"
        ),
    },
    async ({ filter }) => {
      const list = filter
        ? projects.filter(
            (p) =>
              p.category.toLowerCase().includes(filter.toLowerCase()) ||
              p.tags.some((t) =>
                t.toLowerCase().includes(filter.toLowerCase())
              )
          )
        : projects;
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ alsoWorkedOn, projects: list }, null, 2),
          },
        ],
      };
    }
  );

  server.tool(
    "get_custom_plugins",
    "Get details on Shahbaz's custom Shopware plugins (Store Locator, License Manager)",
    {},
    async () => ({
      content: [{ type: "text", text: JSON.stringify(customPlugins, null, 2) }],
    })
  );

  server.tool(
    "get_tools_and_stack",
    "List the tools and technologies Shahbaz works with",
    {},
    async () => ({
      content: [{ type: "text", text: JSON.stringify(tools, null, 2) }],
    })
  );

  server.tool(
    "get_contact_info",
    "Get the best way to contact Shahbaz for a project",
    {},
    async () => ({
      content: [{ type: "text", text: JSON.stringify(profile.contact, null, 2) }],
    })
  );

  return server;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Stateless mode: a fresh server + transport per request. This is the
  // simplest, safest pattern for serverless functions — nothing to persist
  // between cold starts, since the underlying data is static and read-only.
  const server = buildServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });

  res.on("close", () => {
    transport.close();
    server.close();
  });

  await server.connect(transport);
  await transport.handleRequest(req as any, res as any, req.body);
}
