import { z } from 'zod';
import { tool as createTool, jsonSchema } from 'ai';

// Define schemas for specific chart types
const barChartPropsSchema = z.object({
  data: z.array(z.record(z.union([z.string(), z.number()]))).min(1),
  keys: z.array(z.string()).min(1).describe('Array of data keys for the bars (series).'),
  indexBy: z.string().describe('Data key for the x-axis categories.'),
  layout: z.enum(['horizontal', 'vertical']).default('vertical').optional().describe('Layout of the bars.'),
  xAxisLabel: z.string().optional().describe('Label for the X-axis.'),
  yAxisLabel: z.string().optional().describe('Label for the Y-axis.')
});

const lineChartPropsSchema = z.object({
  data: z.array(z.record(z.union([z.string(), z.number()]))).min(1),
  series: z.array(z.object({
    dataKey: z.string().describe('Data key for the line series.'),
    name: z.string().optional().describe('Display name for the line in the legend/tooltip.'),
    stroke: z.string().optional().describe('Color for the line stroke (e.g., "#8884d8").')
  })).min(1).describe('Array defining the lines to plot.'),
  xAxisKey: z.string().describe('Data key for the x-axis values.'),
  xAxisLabel: z.string().optional().describe('Label for the X-axis.'),
  yAxisLabel: z.string().optional().describe('Label for the Y-axis.')
});

const pieChartPropsSchema = z.object({
  data: z.array(z.object({
    name: z.union([z.string(), z.number()]).describe('Name of the slice (category).'), // Allow number for name
    value: z.number().describe('Numerical value for the slice size.'),
    fill: z.string().optional().describe('Optional color for the slice (e.g., "#00C49F").') // Allow optional fill per slice
  })).min(1).describe('Data for the pie chart, each object needs name and value.'),
  dataKey: z.literal('value').describe("Must be 'value' for pie chart data."),
  nameKey: z.literal('name').describe("Must be 'name' for pie chart labels."),
  innerRadius: z.union([z.string(), z.number()]).optional().describe('Inner radius for donut charts (e.g., "60%" or 60).'),
  outerRadius: z.union([z.string(), z.number()]).optional().describe('Outer radius of the pie (e.g., "80%" or 80).')
});

const bubbleChartPropsSchema = z.object({
  data: z.array(z.record(z.union([z.string(), z.number()]))).min(1),
  xAxisKey: z.string().describe('Data key for the x-axis values.'),
  yAxisKey: z.string().describe('Data key for the y-axis values.'),
  zAxisKey: z.string().describe('Data key for the z-axis values (bubble size).'),
  zAxisRange: z.array(z.number()).length(2).optional().describe('Range for bubble size [min, max] (e.g., [100, 1000]).'),
  xAxisLabel: z.string().optional().describe('Label for the X-axis.'),
  yAxisLabel: z.string().optional().describe('Label for the Y-axis.'),
  zAxisLabel: z.string().optional().describe('Label for the Z-axis (bubble size).')
});

// Define schema for stacked bar charts (similar to bar, but with stacked flag)
const stackedBarChartPropsSchema = z.object({
  data: z.array(z.record(z.union([z.string(), z.number()]))).min(1),
  keys: z.array(z.string()).min(1).describe('Array of data keys for the bars to be stacked.'),
  indexBy: z.string().describe('Data key for the x-axis categories.'),
  layout: z.enum(['horizontal', 'vertical']).default('vertical').optional().describe('Layout of the bars.'),
  xAxisLabel: z.string().optional().describe('Label for the X-axis.'),
  yAxisLabel: z.string().optional().describe('Label for the Y-axis.')
});

// Define schema for area charts
const areaChartPropsSchema = z.object({
  data: z.array(z.record(z.union([z.string(), z.number()]))).min(1),
  series: z.array(z.object({
    dataKey: z.string().describe('Data key for the area series.'),
    name: z.string().optional().describe('Display name for the area in the legend/tooltip.'),
    fill: z.string().optional().describe('Color for the area fill (e.g., "#8884d8").'),
    stroke: z.string().optional().describe('Color for the area stroke (e.g., "#8884d8").')
  })).min(1).describe('Array defining the areas to plot.'),
  xAxisKey: z.string().describe('Data key for the x-axis values.'),
  stacked: z.boolean().optional().default(false).describe('Whether the areas should be stacked.'),
  xAxisLabel: z.string().optional().describe('Label for the X-axis.'),
  yAxisLabel: z.string().optional().describe('Label for the Y-axis.')
});

// Main discriminated union schema
const chartSchema = z.intersection(
  z.object({
    title: z.string().optional().describe('Optional title for the chart.'),
    description: z.string().optional().describe('Optional description or context for the chart.')
  }),
  z.discriminatedUnion('chartType', [
    z.object({ chartType: z.literal('bar'), chartProps: barChartPropsSchema }),
    z.object({ chartType: z.literal('stackedBar'), chartProps: stackedBarChartPropsSchema }),
    z.object({ chartType: z.literal('line'), chartProps: lineChartPropsSchema }),
    z.object({ chartType: z.literal('area'), chartProps: areaChartPropsSchema }),
    z.object({ chartType: z.literal('pie'), chartProps: pieChartPropsSchema }),
    z.object({ chartType: z.literal('bubble'), chartProps: bubbleChartPropsSchema }),
  ])
);

// Explicit JSON Schema for chartCardTool parameters
const chartCardJsonSchema = jsonSchema({
  type: "object",
  properties: {
    title: { type: "string", description: "Optional title for the chart." },
    description: { type: "string", description: "Optional description or context for the chart." },
    chartType: {
      type: "string",
      enum: ["bar", "stackedBar", "line", "area", "pie", "bubble"],
      description: "Type of chart to display."
    },
    chartProps: {
      type: "object",
      description: "Properties specific to the selected chart type",
      properties: {} // Add empty properties definition
    }
  },
  required: ["chartType"], // Temporarily remove chartProps from required
  additionalProperties: false
});

// The chart card tool
export const chartCardTool = createTool({
  description: `Display data visually using a chart. Provide the 'chartType' and correctly structured 'chartProps'.
  - bar: Requires chartProps with data, keys (array of strings), indexBy (string). Optional: layout, xAxisLabel, yAxisLabel.
  - stackedBar: Similar to bar chart but with bars stacked on top of each other. Requires same properties as bar chart.
  - line: Requires chartProps with data, series (array of objects with dataKey, optional name/stroke), xAxisKey (string). Optional: xAxisLabel, yAxisLabel.
  - area: Requires chartProps with data, series (array of objects with dataKey, optional name/fill/stroke), xAxisKey (string). Optional: stacked (boolean), xAxisLabel, yAxisLabel.
  - pie: Requires chartProps with data (array of objects with name, value, optional fill), dataKey ('value'), nameKey ('name'). Optional: innerRadius, outerRadius.
  - bubble: Requires chartProps with data, xAxisKey (string), yAxisKey (string), zAxisKey (string). Optional: zAxisRange ([min, max]), xAxisLabel, yAxisLabel, zAxisLabel.`,
  parameters: chartCardJsonSchema, // Use the explicit JSON schema again
  execute: async (args, options) => {
    // The validated args are passed back as-is
    return args;
  }
});

// Type for TypeScript type safety
export type ChartCardResult = z.infer<typeof chartSchema>;
