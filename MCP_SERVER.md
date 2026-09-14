# MCP Server (added on top of the portfolio)

This project now includes an MCP server at `/api/mcp`, so AI tools like
Claude can query your projects, services, and contact info live. The
portfolio site itself (`index.html`, `script.js`, `style.css`, `assets/`) is
untouched — this is purely additive.

## What's new
```
api/
  mcp.ts       <- the MCP server (Vercel serverless function)
  data.ts      <- your portfolio content, structured for the server
package.json   <- dependencies for the MCP server
vercel.json    <- function config (30s max duration)
.gitignore
```

## Deploy

1. Install dependencies once locally (optional, lets you test with
   `vercel dev` before pushing):
   ```bash
   npm install
   ```

2. Commit and push as usual:
   ```bash
   git add .
   git commit -m "Add MCP server alongside portfolio"
   git push
   ```

3. Vercel redeploys automatically. Your static site keeps working exactly
   as before at your existing domain. Your new MCP endpoint is live at:
   ```
   https://<your-vercel-domain>/api/mcp
   ```

## Tools exposed
- `get_profile` — summary, stats, contact
- `get_services` — the 6 services you offer
- `get_projects` — all 11 showcased projects, filterable by tag/category
- `get_custom_plugins` — Store Locator + License Manager case studies
- `get_tools_and_stack` — your tech stack list
- `get_contact_info` — email/phone/WhatsApp/LinkedIn/GitHub

## Connecting from Claude
In Claude: **Settings > Connectors > Add custom connector**, paste your
`/api/mcp` URL. Claude can then query your live project data instead of you
pasting your portfolio into every prompt.

## Keeping data current
If you add a new project or change your services, edit `api/data.ts` only —
it's the single source of truth for the MCP server. No need to touch the
static site or `mcp.ts`.

## Notes
- The API route runs in **stateless mode** — a fresh server per request, no
  session state to lose between cold starts. Fine for read-only, low-traffic
  data like this.
- If you ever want a write tool (e.g. `submit_contact_form` that emails
  you), add a new `server.tool(...)` block in `api/mcp.ts` calling an email
  API — validate/sanitize any input since any connected AI client could
  call it.
- Test locally before deploying with `vercel dev` (Vercel CLI), which runs
  `/api` functions on localhost the same way production does, alongside
  your static files.
