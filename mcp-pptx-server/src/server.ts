import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import PptxGenJS from 'pptxgenjs';
import * as path from 'path';
import * as os from 'os';
import * as fs from 'fs/promises';

import {
  individualSlideSchema,
  textElementSchema,
  tableElementSchema,
  chartElementSchema,
  imageElementSchema,
} from './manifest';

console.error('[INFO] Starting MCP PPTX Server...');

// Define path to public files directory relative to the *main application root*
const PUBLIC_FILES_DIR = path.join(__dirname, '..', '..', 'public', 'files');

// --- Master Slide Definitions (moved back from manifest) ---
// Define the structure for the REPORT_MASTER slide
const defineReportMaster = (pptx: PptxGenJS) => {
  console.error("Defining master slide: REPORT_MASTER");
  pptx.defineSlideMaster({
    title: "REPORT_MASTER",
    background: { color: "F5F5F5" }, // Light grey background
    objects: [
      // Placeholder text for where a company logo might go
      { text: { text: "[Company Logo]", options: { x: 0.2, y: 0.1, w: 1.5, h: 0.4, color: "A0A0A0", italic: true, fontSize: 10 } } },
      // Footer text
      { text: { text: "Generated Report - Confidential", options: { x: 0, y: "95%", w: "100%", h: 0.25, align: "center", color: "808080", fontSize: 10 } } }
    ],
    slideNumber: { x: "95%", y: "95%", fontSize: 10, color: "808080" } // Bottom right
  });
};

// Registry for available master slide definition functions
const masterSlideDefinitions: { [key: string]: (pptx: PptxGenJS) => void } = {
  "REPORT_MASTER": defineReportMaster,
  // Add more master slide definitions here in the future
  // "ANOTHER_MASTER": defineAnotherMaster,
};

// Create an MCP server instance
const server = new McpServer({
  name: "pptx-generator-server", // Updated name
  version: "0.1.0" // Updated version
});

// --- Zod Schemas (Simplified for Server-Side Logic) ---
// Assume input is validated against the detailed manifest schema by the caller/SDK
// These schemas are mainly for basic structure checking and type hints within the server code

const masterSlideObjectSchema = z.object({}).passthrough(); // Allow any object properties
const masterSlideDefinitionSchema = z.object({
  title: z.string(),
  background: z.object({}).passthrough().optional(),
  objects: z.array(masterSlideObjectSchema).optional(),
  slideNumber: z.object({}).passthrough().optional(),
}).passthrough(); // Allow other pptxgenjs properties

// Updated generate_report_presentation input schema
const generateReportInputSchema = z.object({
  fileName: z.string().optional(),
  slides: z.array(individualSlideSchema),
});

server.tool(
  "generate_report_presentation",
  "Generates a PowerPoint presentation based on structured slide data. See the detailed documentation for format requirements.",
  generateReportInputSchema.shape, // Use the updated schema shape
  async (inputUnsafe: any) => { // Use 'any' for input type due to complexity

    // Validate input with Zod before proceeding
    const validationResult = generateReportInputSchema.safeParse(inputUnsafe);
    if (!validationResult.success) {
      console.error('[ERROR] Invalid input schema:', validationResult.error.errors);
      return {
        content: [{ type: "text", text: `Invalid input: ${validationResult.error.message}` }]
      };
    }
    const input = validationResult.data; // Use validated data

    console.error('[INFO] generate_report_presentation called with valid input.'); // Avoid logging potentially large input

    try {
      // Ensure the public files directory exists
      await fs.mkdir(PUBLIC_FILES_DIR, { recursive: true });
      console.error(`[INFO] Ensured public files directory exists: ${PUBLIC_FILES_DIR}`);

      const pptx = new PptxGenJS();

      // --- Master Slide Handling ---
      const definedMasters = new Set<string>(); // Keep track of masters already defined in this instance

      // Define necessary master slides before creating content slides
      input.slides.forEach(slide => {
        if (slide.masterName && masterSlideDefinitions[slide.masterName] && !definedMasters.has(slide.masterName)) {
          masterSlideDefinitions[slide.masterName](pptx); // Call the definition function
          definedMasters.add(slide.masterName);
        }
      });
      // --- End Master Slide Handling ---

      // Add Slides based on input
      console.error(`Processing ${input.slides.length} slides...`);
      input.slides.forEach((slide, index) => {
        // Determine master options for this slide
        let masterOptions: PptxGenJS.AddSlideProps | undefined = undefined;
        let logMasterName = 'None';
        if (slide.masterName && masterSlideDefinitions[slide.masterName]) {
          // Use the valid master name provided in the input
          masterOptions = { masterName: slide.masterName };
          logMasterName = slide.masterName;
        } else if (slide.masterName) {
          // Log a warning if an invalid master name was provided
          console.error(`Slide ${index + 1}: Invalid or undefined masterName '${slide.masterName}' provided. Adding slide without a master.`);
        }
        // If masterOptions remains undefined, the slide is added without a master

        console.error(`Adding slide ${index + 1}... Master: ${logMasterName}`);
        const currentSlide = pptx.addSlide(masterOptions);

        // Iterate through elements and add them
        // Add safety check although Zod validation should prevent this
        if (!slide.elements) {
          console.error(`Slide ${index + 1}: Skipping slide as 'elements' array is missing.`);
          return; // Use return to skip this iteration of slides.forEach
        }
        slide.elements.forEach((element, elIndex) => {
          console.error(`Slide ${index + 1}, Element ${elIndex + 1}: Type ${element.type}`);

          // Base options from layout properties (x, y, w, h)
          // Filter out undefined values before spreading
          const layoutOpts = Object.entries({
            x: element.x,
            y: element.y,
            w: element.w,
            h: element.h
          }).reduce((acc, [key, value]) => {
            if (value !== undefined) {
              acc[key] = value;
            }
            return acc;
          }, {} as any);

          // Combine layout and specific options, prioritizing specific element options
          const specificOpts = typeof element.options === 'object' && element.options !== null ? element.options : {};
          let finalOpts = { ...layoutOpts, ...specificOpts };

          // Ensure default positioning and dimensions if not provided
          if (finalOpts.x === undefined) finalOpts.x = 0.5; // Default x position
          if (finalOpts.y === undefined) finalOpts.y = 1.0; // Default y position
          if (finalOpts.w === undefined) finalOpts.w = 9.0; // Default width
          if (finalOpts.h === undefined) finalOpts.h = 1.0; // Default height

          switch (element.type) {
            case 'text': {
              console.error('Processing text element');
              const textElement = element as z.infer<typeof textElementSchema>;

              if (typeof textElement.text === 'string') {
                // Handle simple string text
                currentSlide.addText(textElement.text, finalOpts);
              } else if (Array.isArray(textElement.text) && (textElement.text as any[]).every((item: any) => typeof item === 'object' && item !== null && 'text' in item)) {
                // Handle array of rich text objects
                currentSlide.addText(textElement.text, finalOpts);
              } else {
                // Log error if text is neither a string nor the expected array structure
                console.error('Invalid text element structure:', textElement.text);
              }
              break;
            }
            case 'table': {
              console.error('Processing table element');
              const tableElement = element as z.infer<typeof tableElementSchema>;
              
              // Ensure rows is an array of arrays and convert to PptxGenJS TableRow format
              let rawTableData: any[] = [];
              if (Array.isArray(tableElement.rows)) {
                rawTableData = tableElement.rows;
              } else {
                console.error('Table rows is not an array, using empty array instead');
              }
              
              // Make sure each row is an array
              rawTableData = rawTableData.map(row => {
                if (Array.isArray(row)) {
                  return row;
                } else if (typeof row === 'object' && row !== null) {
                  // Try to convert object to array if possible
                  return Object.values(row);
                } else {
                  // Fallback to single item array
                  return [row];
                }
              });
              
              // Convert raw data to PptxGenJS TableRow[] format
              let tableData: PptxGenJS.TableRow[] = rawTableData.map(row => {
                return row.map((cell: any) => {
                  if (typeof cell === 'object' && cell !== null && 'text' in cell) {
                    // It's already a TableCell-like object
                    return cell as PptxGenJS.TableCell;
                  } else {
                    // Convert primitive to TableCell
                    return { text: String(cell) } as PptxGenJS.TableCell;
                  }
                });
              });
              
              const tableOptions = { ...finalOpts, ...(tableElement.options || {}) };
              
              // If headers are provided, add them as the first row with styling
              if (tableElement.headers && tableElement.headers.length > 0) {
                // Add headers as first row with styling
                const headerRow: PptxGenJS.TableRow = tableElement.headers.map(header => {
                  if (typeof header === 'object' && header !== null && 'text' in header) {
                    const options = header.options || {};
                    return { text: header.text, options: { ...options, bold: true } } as PptxGenJS.TableCell;
                  }
                  return { text: String(header), options: { bold: true } } as PptxGenJS.TableCell;
                });
                tableData.unshift(headerRow);
              }
              
              // Debug log the table data
              console.error('Table data structure:', tableData.length, 'rows');
              
              // Ensure we're passing an array to addTable
              if (!Array.isArray(tableData) || tableData.length === 0) {
                console.error('No valid table data, creating empty table');
                tableData = [[{ text: 'No data' }] as PptxGenJS.TableRow];
              }
              
              // Now tableData should be properly formatted for PptxGenJS
              currentSlide.addTable(tableData, tableOptions);
              break;
            }
            case 'chart': {
              console.error('Processing chart element');
              const chartElement = element as z.infer<typeof chartElementSchema>;
              let chartDataArray: any[] = []; // Use any[] for broader compatibility
              const chartOptionsFromElement = chartElement.options || {};
              const chartTitle = chartElement.title || '';

              // Combine base layout options with chart-specific options
              const finalChartOpts: PptxGenJS.IChartOpts = {
                ...finalOpts, // Base layout options (x, y, w, h)
                ...(chartOptionsFromElement as PptxGenJS.IChartOpts), // Chart visual options
              };

              // Add title to options if provided
              if (chartTitle) {
                finalChartOpts.title = chartTitle;
                finalChartOpts.showTitle = true;
              }

              // Directly use chartData as it's now expected to be in PptxGenJS format
              // The manifest.ts schema (chartElementSchema) now enforces that
              // chartElement.chartData is an array of series objects.
              if (chartElement.chartData && chartElement.chartData.length > 0) {
                // Filter out any series that might be malformed, though Zod should catch this
                chartDataArray = chartElement.chartData.filter(series => 
                  series && 
                  Array.isArray(series.labels) && 
                  Array.isArray(series.values)
                  // series.name is optional
                ) as any[]; // Cast is safe due to schema enforcement
              } else {
                // Fallback if chartData is empty or somehow invalid despite Zod
                // This case should ideally not be reached if Zod validation is correct.
                console.error('Chart element provided with empty or invalid chartData. Using default placeholder.');
                chartDataArray = [{
                  name: 'No Data Provided',
                  labels: ['N/A'],
                  values: [0]
                }];
              }
              
              // Log the data and options before passing to PptxGenJS
              console.log('Chart Data Being Passed (chartDataArray):', JSON.stringify(chartDataArray, null, 2));
              console.log('Chart Options Being Passed (finalChartOpts):', JSON.stringify(finalChartOpts, null, 2));

              // Pass the chart type string directly (validated by Zod schema)
              currentSlide.addChart(chartElement.chartType, chartDataArray, finalChartOpts);
              break;
            }
            case 'image': {
              console.error('Processing image element');
              const imageElement = element as z.infer<typeof imageElementSchema>;
              // Combine layout options and specific image options
              const finalImageOpts = { ...finalOpts, ...(imageElement.options || {}) };

              // PptxGenJS uses 'path' for local files and 'data' for base64 strings
              if (imageElement.path) {
                finalImageOpts.path = imageElement.path;
              } else if (imageElement.data) {
                finalImageOpts.data = imageElement.data; // Assumes data is base64 string
              } else {
                console.error('Image element must have either path or data property.');
                break;
              }
              currentSlide.addImage(finalImageOpts);
              break;
            }
            default: {
              // Optional: Handle unknown element types if necessary
              const exhaustiveCheck: never = element;
            }
          }
        }); // End elements.forEach

        // REMOVED OLD switch (slide.slideType.toUpperCase()) block
      }); // End slides.forEach

      // Generate a filename, ensuring it ends with .pptx correctly
      const filename = input.fileName
        ? (input.fileName.toLowerCase().endsWith('.pptx') ? input.fileName : `${input.fileName}.pptx`)
        : `mcp-presentation-${Date.now()}.pptx`;
      const filePath = path.join(PUBLIC_FILES_DIR, filename);
      console.error(`[INFO] Saving presentation to: ${filePath}`);

      // Save the presentation
      await pptx.writeFile({ fileName: filePath });

      console.error(`[INFO] Presentation saved successfully: ${filePath}`);

      // Calculate relative URL path for client access
      // IMPORTANT: Assumes the '/files' route is served statically from PUBLIC_FILES_DIR
      const relativeUrlPath = `/files/${path.basename(filePath)}`; // Use basename to be safe

      // Return structured file output using MCP standard 'resource' type
      return {
        content: [
          {
            type: "resource",
            resource: {
              uri: relativeUrlPath,
              filename: path.basename(filePath),
              mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
              text: `Presentation '${path.basename(filePath)}' generated successfully. Click to download.`
            }
          }
        ]
      };
    } catch (err: any) {
      console.error('[ERROR] Failed to generate presentation:', err);
      return {
        content: [
          {
            type: "text",
            text: `Error generating presentation: ${err.message || 'Unknown error'}`
          }
        ]
      };
    }
  }
);

// --- Server Connection --- (No changes needed below) ---

// Create a standard I/O transport
const transport = new StdioServerTransport();

// Connect the server to the transport
console.error('[INFO] Connecting server to StdioTransport...');
server.connect(transport)
  .then(() => {
    console.error('[INFO] MCP PPTX Server connected and listening on stdin/stdout.');
  })
  .catch((error) => {
    console.error('[ERROR] Failed to connect server:', error);
    process.exit(1);
  });

// Optional: Handle process exit signals gracefully
process.on('SIGINT', () => {
  console.error('\n[INFO] Received SIGINT. Shutting down...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.error('\n[INFO] Received SIGTERM. Shutting down...');
  process.exit(0);
});
