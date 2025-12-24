import { z } from 'zod'
import { tool as createTool, jsonSchema } from 'ai'

// Schema definition for the table card tool parameters (Zod version - kept for type inference if needed)
export const tableSchema = z.object({
  title: z.string().optional().describe("Optional title for the table"),
  columns: z.array(z.string()).describe("Column headers for the table"),
  rows: z.array(z.array(z.union([z.string(), z.number()]))).describe("Rows of the table, each row array matches columns")
}).describe("Schema for rendering tabular data in the chat interface as a table");

// Explicit JSON Schema for tableCardTool parameters
const tableCardJsonSchema = jsonSchema({
  type: 'object',
  properties: {
    title: {
      type: 'string',
      description: 'Optional title for the table',
    },
    columns: {
      type: 'array',
      items: { type: 'string' },
      description: 'Column headers for the table',
    },
    rows: {
      type: 'array',
      items: {
        type: 'array',
        items: { 
          // Representing union type explicitly might be needed for some APIs
          // Simplest representation first:
          // type: ['string', 'number'],
          // Further simplification: Assume all cell values are strings for Gemini compatibility test
          type: 'string',
          // Or potentially more complex structure if needed:
          // oneOf: [
          //   { type: 'string' },
          //   { type: 'number' },
          // ],
        },
      },
      description: 'Rows of the table, each row array matches columns (cells expected as strings)',
    },
  },
  required: ['columns', 'rows'],
  description: 'Schema for rendering tabular data in the chat interface as a table',
});

// Tool definition using the Vercel AI SDK 'tool' helper
export const tableCardTool = createTool({
  description: 'Render tabular data in the chat as a visually distinct table. Use for lists or multi-column data presentations.',
  parameters: tableCardJsonSchema,
  // The 'execute' function returns the validated arguments; rendering is handled client-side.
  execute: async (args) => args
});
