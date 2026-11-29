// WebMCP: expose read-only site tools to in-browser AI agents.
// https://github.com/webmachinelearning/webmcp
import { AGENT_TOOLS } from './agentTools';

type ToolResult = { content: { type: 'text'; text: string }[]; isError?: boolean };

export function registerWebMcpTools(): void {
  const mc = (navigator as any).modelContext;
  if (!mc) return;

  const tools = AGENT_TOOLS.map((t) => ({
    name: t.name,
    description: t.description,
    inputSchema: t.inputSchema,
    annotations: { readOnlyHint: true, title: t.title },
    async execute(args: Record<string, unknown> = {}): Promise<ToolResult> {
      try {
        return { content: [{ type: 'text', text: t.run(args) }] };
      } catch (err) {
        return { content: [{ type: 'text', text: (err as Error).message }], isError: true };
      }
    },
  }));

  try {
    if (typeof mc.registerTool === 'function') {
      tools.forEach((tool) => mc.registerTool(tool));
    } else if (typeof mc.provideContext === 'function') {
      mc.provideContext({ tools });
    }
  } catch (err) {
    console.warn('WebMCP registration failed', err);
  }
}
