"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.slideElementSchema = exports.imageElementSchema = exports.imageElementObjectSchema = exports.chartElementSchema = exports.tableElementSchema = exports.textElementSchema = exports.individualSlideSchema = void 0;
const zod_1 = require("zod");
const zod_to_json_schema_1 = require("zod-to-json-schema");
// ---------------------------
// NEW Element Schemas (Zod)
// ---------------------------
// Common layout options for elements
const elementLayoutSchema = zod_1.z.object({
    x: zod_1.z.string().describe('🚨 REQUIRED: X position from left edge. For charts, use "0.5" (inches). Numbers will be converted to strings.'),
    y: zod_1.z.string().describe('🚨 REQUIRED: Y position from top edge. For charts, use "1.5" (inches). Numbers will be converted to strings.'),
    w: zod_1.z.string().describe('🚨 REQUIRED: Width of element. For charts, use "9" (inches). Numbers will be converted to strings.'),
    h: zod_1.z.string().describe('🚨 REQUIRED: Height of element. For charts, use "4.5" (inches). Numbers will be converted to strings.'),
    options: zod_1.z.record(zod_1.z.any()).optional().describe('Generic PptxGenJS options common to elements')
});
// Define a schema for rich text objects (compatible with PptxGenJS)
const richTextObjectSchema = zod_1.z.object({ text: zod_1.z.string() }).passthrough(); // Allow other options like color, font, etc.
// Define the possible types for a table cell
const tableCellSchema = zod_1.z.union([
    zod_1.z.string(),
    zod_1.z.number(), // Allow numbers directly
    richTextObjectSchema,
]).describe('Content of a table cell (string, number, or rich text object).');
// Define the schema for a table row
const tableRowSchema = zod_1.z.array(tableCellSchema);
// Text Element
const textElementSchema = zod_1.z.object({
    type: zod_1.z.literal('text'), // Discriminator
    text: zod_1.z.string().optional().default('').describe('Text content (simplified to string only for testing).'),
    options: zod_1.z.object({}).passthrough().optional().describe('PptxGenJS options (simplified for testing).'),
    // Layout properties (optional) - Simplified to string for testing
    x: zod_1.z.string().optional().describe('Position from left edge (simplified to string for testing).'),
    y: zod_1.z.string().optional().describe('Position from top edge (simplified to string for testing).'),
    w: zod_1.z.string().optional().describe('Width (simplified to string for testing).'),
    h: zod_1.z.string().optional().describe('Height (simplified to string for testing).'),
});
exports.textElementSchema = textElementSchema;
// Base Table Element Schema
const tableElementSchema = elementLayoutSchema.extend({
    type: zod_1.z.literal('table'),
    // Use tableCellSchema for headers
    headers: zod_1.z.array(tableCellSchema).optional().describe('Optional array of header cells.'),
    // Use tableRowSchema for rows - make optional with default
    rows: zod_1.z.array(tableRowSchema).optional().default([]).describe('Array of table rows. Each row is an array of cells.'),
    options: zod_1.z.record(zod_1.z.any()).optional().describe('PptxGenJS TableProps options')
});
exports.tableElementSchema = tableElementSchema;
// Chart Element
const chartElementSchema = elementLayoutSchema.extend({
    type: zod_1.z.literal('chart'),
    chartType: zod_1.z.enum(['bar', 'line', 'pie', 'area', 'doughnut', 'bubble']).describe('Type of chart: bar (horizontal bars), line (line graph), pie (pie chart), area (area chart), doughnut (donut chart), bubble (bubble chart)'), // Using PptxGenJS chart types directly
    // chartData is now mandatory and expects the PptxGenJS native array-of-series format
    chartData: zod_1.z.array(zod_1.z.object({
        name: zod_1.z.string().optional().describe('Name of the data series (for legend)'),
        labels: zod_1.z.array(zod_1.z.string()).describe('Category labels for this series'),
        values: zod_1.z.array(zod_1.z.number()).describe('Numerical values for this series for each category')
    })).describe('Data for the chart. Must be an array of series objects, where each series has `labels` (array of strings) and `values` (array of numbers). `name` (string) is optional.'),
    // chartProps is removed
    title: zod_1.z.string().optional().describe('Chart title - will be displayed prominently above the chart'),
    options: zod_1.z.record(zod_1.z.any()).optional().describe('🚨 CRITICAL FOR VISUAL QUALITY: Include these options for professional charts:\n- showLegend: Set to true to show the legend\n- legendPos: Position of legend ("t"=top, "b"=bottom, "l"=left, "r"=right). Best: "b"\n- chartColors: Array of hex colors (without #) for data series. Example: ["4472C4", "70AD47", "ED7D31"]\n- showValue: Set to true to show data values on the chart\n- dataLabelFormatCode: Format for data labels (e.g., "#,##0", "0%")\n- catAxisTitle: Title for the category axis\n- valAxisTitle: Title for the value axis')
}).refine((data) => data.chartData !== undefined && data.chartData.length > 0, { message: 'chartData must be provided and contain at least one series' });
exports.chartElementSchema = chartElementSchema;
// Image Element (Example - can be expanded)
const imageElementObjectSchema = elementLayoutSchema.extend({
    type: zod_1.z.literal('image'),
    path: zod_1.z.string().optional().describe('URL or local path to image file.'),
    data: zod_1.z.string().optional().describe('Base64 encoded image data.'), // For base64 strings
    options: zod_1.z.record(zod_1.z.any()).optional().describe('PptxGenJS ImageProps options (merged with layout options)')
});
exports.imageElementObjectSchema = imageElementObjectSchema;
const imageElementSchema = imageElementObjectSchema.refine(// Apply refinement separately
// Apply refinement separately
data => data.path || data.data, { message: 'Either image path or data must be provided' });
exports.imageElementSchema = imageElementSchema;
// Union of all possible slide elements
// For discriminated unions, all schemas must be plain objects with a literal 'type' field
// We need to ensure all schemas have the same structure for the discriminator field
const slideElementSchema = zod_1.z.union([
    textElementSchema,
    tableElementSchema,
    chartElementSchema,
    imageElementSchema, // Use the refined schema here
    // Add other element types here (e.g., shapes)
]).refine((data) => {
    // Ensure 'type' is one of the allowed values
    return ['text', 'table', 'chart', 'image'].includes(data.type);
}, {
    message: "Element must have a valid 'type' property ('text', 'table', 'chart', or 'image')"
});
exports.slideElementSchema = slideElementSchema;
// ---------------------------
// NEW Slide Schema (Zod)
// ---------------------------
exports.individualSlideSchema = zod_1.z.object({
    masterName: zod_1.z.string().optional().describe('Optional: Name of a predefined master slide (e.g., "REPORT_MASTER").'),
    slideTitle: zod_1.z.string().optional().describe('Optional: A main title for the slide. Placement depends on master slide placeholders or default positions.'),
    elements: zod_1.z.array(zod_1.z.union([
        textElementSchema,
        tableElementSchema,
        chartElementSchema,
        imageElementSchema,
    ])).describe('An array of elements (text, table, chart, image) to include on the slide. Each element has a type and specific properties.'),
}).refine(slide => {
    // Check each image element within the elements array
    return slide.elements.every(element => {
        if (element.type === 'image') {
            // Type assertion to access image-specific properties
            const imgElement = element;
            return imgElement.path !== undefined || imgElement.data !== undefined;
        }
        return true; // Pass for non-image elements
    });
}, { message: 'Image elements must have either path or data defined' });
// ---------------------------
// MCP Manifest Export
// ---------------------------
// Convert Zod schema to JSON Schema for the manifest
const individualSlideJsonSchema = (0, zod_to_json_schema_1.zodToJsonSchema)(exports.individualSlideSchema, "individualSlideSchema");
// Manifest Definition
const manifest = {
    mcp_version: '1.0',
    name: 'mcp-pptx-server',
    description: 'Generates PowerPoint (.pptx) presentations with flexible content elements and master slide support.',
    capabilities: {
        tools: {
            'generate_report_presentation': {
                name: 'generate_report_presentation',
                description: `Generates a customizable PowerPoint presentation (.pptx) from structured slide data.
Supports various content elements including text, tables, charts (pie, bar, line, etc.), and images.

🚨 CRITICAL FOR BEAUTIFUL CHARTS - FOLLOW THESE EXACT PATTERNS:

✅ ALWAYS INCLUDE THESE PROPERTIES FOR EVERY CHART:
   "x": 0.5, "y": 1.5, "w": 9, "h": 4.5,
   "options": {
     "showLegend": true,
     "legendPos": "b",
     "chartColors": ["4472C4", "70AD47", "ED7D31", "5B9BD5"],
     "showValue": true,
     "dataLabelFormatCode": "#,##0"
   }

✅ PIE CHART EXAMPLE (COPY THIS PATTERN):
{
  "type": "chart",
  "chartType": "pie",
  "title": "Department Budget Allocation",
  "x": 0.5, "y": 1.5, "w": 9, "h": 4.5,
  "chartData": [
    {"name": "Marketing", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [30, 25, 25, 20]},
    {"name": "Sales", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [25, 30, 30, 15]},
    {"name": "Operations", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [20, 20, 20, 40]},
    {"name": "Development", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [25, 25, 25, 25]}
  ],
  "options": {
    "showLegend": true,
    "legendPos": "b",
    "chartColors": ["4472C4", "70AD47", "ED7D31", "5B9BD5"],
    "showValue": true,
    "dataLabelFormatCode": "0%"
  }
}

✅ BAR CHART EXAMPLE (COPY THIS PATTERN):
{
  "type": "chart",
  "chartType": "bar",
  "title": "Quarterly Performance",
  "x": 0.5, "y": 1.5, "w": 9, "h": 4.5,
  "chartData": [
    {"name": "Actual", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [82, 91, 86, 94]},
    {"name": "Target", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [75, 80, 85, 90]}
  ],
  "options": {
    "showLegend": true,
    "legendPos": "b",
    "chartColors": ["4472C4", "70AD47"],
    "showValue": true,
    "dataLabelFormatCode": "#,##0"
  }
}

🚨 ESSENTIAL INFORMATION:

1. STRUCTURE:
   * Input: Object with 'slides' array and optional 'fileName'
   * Each slide has: 'elements' array, optional 'slideTitle', optional 'masterName'

2. ELEMENT TYPES:
   * TEXT: { "type": "text", "text": "Content", "x": 0.5, "y": 1, "w": 9, "h": 1 }
   * TABLE: { "type": "table", "headers": ["Col1"], "rows": [["Data"]], "x": 0.5, "y": 1, "w": 9, "h": 3 }
   * CHART: See chart examples above (most important for visual quality)
   * IMAGE: { "type": "image", "path": "url" or "data": "base64", "x": 0.5, "y": 1, "w": 5, "h": 3 }

3. POSITIONING:
   * ALWAYS specify x, y, w, h for ALL elements
   * For charts: x: 0.5, y: 1.5, w: 9, h: 4.5
   * For text/tables: Position appropriately with sufficient space

4. STYLING:
   * Use options object for styling (colors, fonts, borders, etc.)
   * For charts: Always include showLegend, legendPos, chartColors, showValue

5. EXAMPLE (Complete Presentation):
{
  "fileName": "QuarterlyReport",
  "slides": [
    {
      "slideTitle": "Performance Overview",
      "masterName": "REPORT_MASTER",
      "elements": [
        {
          "type": "chart",
          "chartType": "pie",
          "title": "Revenue Breakdown",
          "x": 0.5, "y": 1.5, "w": 9, "h": 4.5,
          "chartData": [
            {"name": "Product A", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [45, 40, 35, 30]},
            {"name": "Product B", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [30, 35, 40, 45]},
            {"name": "Product C", "labels": ["Q1", "Q2", "Q3", "Q4"], "values": [25, 25, 25, 30]}
          ],
          "options": {
            "showLegend": true,
            "legendPos": "b",
            "chartColors": ["4472C4", "70AD47", "ED7D31"],
            "showValue": true,
            "dataLabelFormatCode": "0%"
          }
        }
      ]
    }
  ]
}`,
                inputSchema: {
                    type: 'object',
                    properties: {
                        fileName: {
                            type: 'string',
                            description: 'Optional desired filename for the generated pptx (without extension). Defaults if not provided.',
                        },
                        slides: {
                            type: 'array',
                            description: 'An array of slide objects defining the presentation content.',
                            items: individualSlideJsonSchema // Use the generated JSON schema
                        }
                    },
                    required: ['slides'],
                    additionalProperties: false,
                },
                outputSchema: {
                    type: 'object',
                    properties: {
                        // Keeping output schema simple: reference to the generated file
                        resource: {
                            type: 'object',
                            properties: {
                                uri: { type: 'string', description: 'Server-relative URI for the generated file.' },
                                mimeType: { type: 'string', description: 'MIME type of the file.' },
                                text: { type: 'string', description: 'User-friendly link text.' },
                                filename: { type: 'string', description: 'The actual filename.' }
                            },
                            required: ['uri', 'mimeType', 'text', 'filename']
                        }
                    },
                    required: ['resource']
                }
            },
            // Add other tools here if any
        }
    }
};
exports.default = manifest;
