// Read-only tools exposed to AI agents, both in the browser (WebMCP)
// and through the site's MCP endpoint (/mcp). Keep them side-effect free.
import { SERVICES, BLOG_ARTICLES, CASE_STUDIES } from './data';
import { SITE, FOUNDER } from './site';

export interface AgentTool {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  run: (args: Record<string, unknown>) => string;
}

const json = (v: unknown) => JSON.stringify(v, null, 2);

export const AGENT_TOOLS: AgentTool[] = [
  {
    name: 'get_founder_profile',
    title: 'Get founder profile',
    description: 'Read the founder profile of Pramod Shetty, founder of Pravibe Smarttech in Bengaluru.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => json({
      name: FOUNDER.name,
      role: FOUNDER.role,
      description: FOUNDER.description,
      company: SITE.name,
      companyUrl: `${SITE.url}/`,
      profileUrl: FOUNDER.url,
      studioLocation: 'Jayanagar, Bengaluru, India',
    }),
  },
  {
    name: 'list_services',
    title: 'List services',
    description: 'List every service Pravibe Smarttech offers, with its id, name, one-line summary and page URL.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () =>
      json(SERVICES.map((s) => ({ id: s.id, name: s.title, summary: s.shortDesc, url: `${SITE.url}/services/${s.id}` }))),
  },
  {
    name: 'get_service',
    title: 'Get service details',
    description: 'Get the full description, features, process steps and ideal client for one service.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', enum: SERVICES.map((s) => s.id), description: 'Service id from list_services' },
      },
      required: ['id'],
      additionalProperties: false,
    },
    run: (args) => {
      const s = SERVICES.find((x) => x.id === args.id);
      if (!s) throw new Error(`Unknown service id "${String(args.id)}". Valid ids: ${SERVICES.map((x) => x.id).join(', ')}`);
      return json({
        id: s.id,
        name: s.title,
        summary: s.shortDesc,
        description: s.longDesc,
        features: s.features,
        process: s.process,
        whoItIsFor: s.whoItIsFor,
        url: `${SITE.url}/services/${s.id}`,
      });
    },
  },
  {
    name: 'list_blog_posts',
    title: 'List blog posts',
    description: 'List Pravibe Insights blog posts, optionally filtered by category (e.g. "Real Estate", "AI Video").',
    inputSchema: {
      type: 'object',
      properties: { category: { type: 'string', description: 'Optional category filter, case-insensitive' } },
      additionalProperties: false,
    },
    run: (args) => {
      const cat = typeof args.category === 'string' ? args.category.toLowerCase() : '';
      return json(
        BLOG_ARTICLES.filter((a) => !cat || a.category.toLowerCase() === cat).map((a) => ({
          title: a.title,
          category: a.category,
          date: a.date,
          summary: a.excerpt,
          url: `${SITE.url}/blog/${a.id}`,
          markdown: `${SITE.url}/blog/${a.id}.md`,
        })),
      );
    },
  },
  {
    name: 'list_case_studies',
    title: 'List case studies',
    description: 'Client results: challenge, approach and outcome for past Pravibe Smarttech projects.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () =>
      json(CASE_STUDIES.map((c) => ({ client: c.client, industry: c.industry, challenge: c.challenge, approach: c.approach, outcome: c.outcome }))),
  },
  {
    name: 'get_contact_details',
    title: 'Get contact details',
    description: 'Phone, email, WhatsApp link, office address and contact page for Pravibe Smarttech.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () =>
      json({
        name: SITE.name,
        founder: SITE.founder,
        founderProfile: FOUNDER.url,
        telephone: SITE.telephone,
        email: SITE.email,
        whatsapp: SITE.whatsapp,
        address: SITE.address,
        contactPage: `${SITE.url}/contact`,
      }),
  },
];

export function runAgentTool(name: string, args: Record<string, unknown> = {}): string {
  const tool = AGENT_TOOLS.find((t) => t.name === name);
  if (!tool) throw new Error(`Unknown tool "${name}"`);
  return tool.run(args);
}
