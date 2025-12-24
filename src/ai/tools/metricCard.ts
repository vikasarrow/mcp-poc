import { z } from 'zod'
import { tool as createTool } from 'ai'

// Schema definition for the metric card tool parameters
export const metricSchema = z.object({
  title:  z.string().describe("The title or label for the metric (e.g., 'Total Assets', 'Lettable Area')"),
  value:  z.number().describe("The numerical value of the metric"),
  unit:   z.string().optional().describe("The unit of measurement for the value (e.g., 'm²', 'units', '%')"),
  trend:  z.enum(['up', 'down']).optional().describe("Optional indicator if the metric is trending up or down compared to a previous period")
}).describe("Schema for displaying a single Key Performance Indicator (KPI) as a visual card in the chat.");

// Tool definition using the Vercel AI SDK 'tool' helper
export const metricCardTool = createTool({
  description: 'Display a single Key Performance Indicator (KPI) as a visually distinct metric card in the chat interface. This tool REPLACES plain text representation of numeric values - DO NOT output the same value as text after using this tool. Use this for ALL numeric metrics, counts, or KPIs.',
  parameters:  metricSchema,
  // The 'execute' function for generative UI tools often just returns the validated arguments.
  // The actual rendering happens on the client-side based on the tool name and these arguments.
  execute:     async (args) => args
});
