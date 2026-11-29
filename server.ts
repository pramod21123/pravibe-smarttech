import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import TurndownService from 'turndown';
import { renderPage } from './src/entry-server';
import { SITE, getPageMeta, buildJsonLd, buildLlmsTxt, isKnownPath, normalizePath } from './src/site';
import { AGENT_TOOLS, runAgentTool } from './src/agentTools';

const PORT = 3000; // Hostinger proxies to this port
const isProd = process.env.NODE_ENV === 'production';
const SERVER_VERSION = '1.0.0';
const MCP_PROTOCOL_VERSION = '2025-06-18';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- HTML ----------

function markdownPathFor(p: string): string {
  return p === '/' ? '/index.md' : `${p}.md`;
}

function linkHeader(p: string): string {
  return [
    `<${SITE.url}${markdownPathFor(p)}>; rel="alternate"; type="text/markdown"`,
    `<${SITE.url}/llms.txt>; rel="describedby"; type="text/plain"`,
    `<${SITE.url}/.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`,
  ].join(', ');
}

function fillTemplate(template: string, p: string, appHtml: string, known: boolean): string {
  const meta = getPageMeta(p);
  const url = `${SITE.url}${p === '/' ? '/' : p}`;
  const t = escapeHtml(meta.title);
  const d = escapeHtml(meta.description);
  const jsonLd = JSON.stringify(buildJsonLd(p)).replace(/</g, '\\u003c');

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${d}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${t}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${d}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${t}" />`);

  if (!known) html = html.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');

  const headExtras = [
    `<link rel="alternate" type="text/markdown" href="${markdownPathFor(p)}" />`,
    `<script type="application/ld+json" id="jsonld-schema">${jsonLd}</script>`,
  ].join('\n    ');

  return html
    .replace('</head>', `    ${headExtras}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

// ---------- Markdown ----------

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
turndown.remove(['script', 'style', 'svg', 'button', 'iframe', 'video', 'noscript', 'form'] as any);
// Built-in rules outrank remove(), so drop images and empty in-page anchors explicitly.
turndown.addRule('dropImages', { filter: 'img', replacement: () => '' });

function toMarkdown(p: string): string {
  const meta = getPageMeta(p);
  const html = renderPage(p);
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? html;
  const body = turndown
    .turndown(main)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const url = `${SITE.url}${p === '/' ? '/' : p}`;
  return [
    '---',
    `title: ${JSON.stringify(meta.title)}`,
    `description: ${JSON.stringify(meta.description)}`,
    `url: ${url}`,
    '---',
    '',
    body,
    '',
    '---',
    '',
    `${SITE.name} · ${SITE.telephone} · ${SITE.email} · [WhatsApp](${SITE.whatsapp}) · [Contact](${SITE.url}/contact)`,
    '',
  ].join('\n');
}

function wantsMarkdown(req: Request): boolean {
  const accept = req.headers.accept || '';
  return /text\/markdown/i.test(accept) && !/text\/html/i.test(accept.split(',')[0]);
}

// ---------- MCP (Streamable HTTP, stateless, read-only) ----------

function serverCard() {
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    version: '1.0',
    protocolVersion: MCP_PROTOCOL_VERSION,
    name: 'pravibe-smarttech',
    title: `${SITE.name} site tools`,
    description: `Read-only tools for ${SITE.name}: services, blog posts, case studies and contact details.`,
    serverInfo: { name: 'pravibe-smarttech', title: `${SITE.name} site tools`, version: SERVER_VERSION },
    websiteUrl: `${SITE.url}/`,
    iconUrl: SITE.logo,
    endpoint: `${SITE.url}/mcp`,
    transport: { type: 'streamable-http', endpoint: `${SITE.url}/mcp` },
    remotes: [{ type: 'streamable-http', url: `${SITE.url}/mcp` }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false, schemes: [] },
    tools: AGENT_TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description, inputSchema: t.inputSchema })),
    contact: { email: SITE.email, url: `${SITE.url}/contact` },
  };
}

type RpcMessage = { jsonrpc: '2.0'; id?: string | number | null; method?: string; params?: any };

function handleRpc(msg: RpcMessage): object | null {
  const reply = (result: unknown) => ({ jsonrpc: '2.0', id: msg.id ?? null, result });
  const fail = (code: number, message: string) => ({ jsonrpc: '2.0', id: msg.id ?? null, error: { code, message } });

  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return fail(-32600, 'Invalid Request');
  const isNotification = msg.id === undefined;

  switch (msg.method) {
    case 'initialize':
      return reply({
        protocolVersion: msg.params?.protocolVersion || MCP_PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'pravibe-smarttech', title: `${SITE.name} site tools`, version: SERVER_VERSION },
        instructions: `Read-only information about ${SITE.name}, an AI video and Meta ads agency in Bengaluru. To start a project, use the contact details from get_contact_details.`,
      });
    case 'ping':
      return reply({});
    case 'tools/list':
      return reply({
        tools: AGENT_TOOLS.map((t) => ({
          name: t.name,
          title: t.title,
          description: t.description,
          inputSchema: t.inputSchema,
          annotations: { readOnlyHint: true, openWorldHint: false },
        })),
      });
    case 'tools/call': {
      const name = msg.params?.name;
      if (!AGENT_TOOLS.some((t) => t.name === name)) return fail(-32602, `Unknown tool: ${name}`);
      try {
        return reply({ content: [{ type: 'text', text: runAgentTool(name, msg.params?.arguments || {}) }] });
      } catch (err) {
        return reply({ content: [{ type: 'text', text: (err as Error).message }], isError: true });
      }
    }
    default:
      if (isNotification) return null;
      return fail(-32601, `Method not found: ${msg.method}`);
  }
}

// ---------- App ----------

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // llms.txt
  app.get('/llms.txt', (_req, res) => {
    res.type('text/plain; charset=utf-8').send(buildLlmsTxt());
  });

  // MCP server card + endpoint
  app.get(['/.well-known/mcp/server-card.json', '/.well-known/mcp.json'], (_req, res) => {
    res.set('Access-Control-Allow-Origin', '*').type('application/json').send(JSON.stringify(serverCard(), null, 2));
  });

  app.options('/mcp', (_req, res) => {
    res
      .set({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, GET, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
      })
      .sendStatus(204);
  });

  app.post('/mcp', express.json({ limit: '100kb' }), (req, res) => {
    res.set('Access-Control-Allow-Origin', '*');
    const body = req.body;
    if (Array.isArray(body)) {
      const out = body.map(handleRpc).filter(Boolean);
      return out.length ? res.json(out) : res.sendStatus(202);
    }
    const out = handleRpc(body);
    return out ? res.json(out) : res.sendStatus(202);
  });

  app.all('/mcp', (_req, res) => {
    res.set('Allow', 'POST, OPTIONS').status(405).json({ error: 'Use POST with JSON-RPC 2.0 (MCP Streamable HTTP).' });
  });

  // Markdown versions: /index.md, /services.md, /blog/<id>.md ...
  app.get(/\.md$/, (req, res, next) => {
    const p = normalizePath(req.path === '/index.md' ? '/' : req.path.replace(/\.md$/, ''));
    if (!isKnownPath(p)) return next();
    res.set('Link', linkHeader(p)).type('text/markdown; charset=utf-8').send(toMarkdown(p));
  });

  let vite: any = null;
  const distPath = path.join(process.cwd(), 'dist');
  if (!isProd) {
    const { createServer } = await import('vite');
    vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath, { index: false }));
  }

  const prodTemplate = isProd ? fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8') : '';

  // Every page: server-rendered HTML (or Markdown when asked for), real 404 for unknown paths.
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const p = normalizePath(req.path);
      const known = isKnownPath(p);
      res.set('Vary', 'Accept');

      if (known && wantsMarkdown(req)) {
        return res.set('Link', linkHeader(p)).type('text/markdown; charset=utf-8').send(toMarkdown(p));
      }

      const template = isProd
        ? prodTemplate
        : await vite.transformIndexHtml(req.originalUrl, fs.readFileSync(path.resolve('index.html'), 'utf-8'));

      const html = fillTemplate(template, p, renderPage(req.originalUrl), known);
      if (known) res.set('Link', linkHeader(p));
      res.status(known ? 200 : 404).type('text/html; charset=utf-8').send(html);
    } catch (err) {
      if (vite) vite.ssrFixStacktrace(err as Error);
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
