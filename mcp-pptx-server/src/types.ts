// Using 'PptxGenJS' types if available, otherwise defining placeholders
// import PptxGenJS from 'pptxgenjs'; // Use this if types are correctly installed/exported
// type ChartType = PptxGenJS.ChartType; // Example
// type TableCell = PptxGenJS.TableCell; // Example
// type TableRow = PptxGenJS.TableRow; // Example

// --- Input Types ---

// Base type for all slide payloads
interface BaseSlideData {
	title?: string; // Optional title for most slide types
}

// Specific data structures for each slide type

export interface TitleSlideData extends BaseSlideData {
	title: string; // Title is required for TitleSlide
	subtitle?: string;
	// image?: { path: string; options?: PptxGenJS.ImageProps }; // Example for later
}

export interface TextSlideData extends BaseSlideData {
	content: string;
}

export interface TableSlideData extends BaseSlideData {
	headers: string[];
	rows: (string | number | boolean)[][]; // Disallow null in cells
	options?: Record<string, any>; // Allow any pptxgenjs options for now
}

export interface ChartDataset {
	name: string;
	values: number[];
	// color?: string; // Example for later
}

export interface ChartData extends BaseSlideData {
	labels: string[];
	datasets: ChartDataset[];
	options?: Record<string, any>; // Allow any pptxgenjs options for now
}

// Union type for allowed slide types defined in manifest
export type SlideType =
	| 'TITLE_SLIDE'
	| 'TEXT_SLIDE'
	| 'TABLE_SLIDE'
	| 'CHART_BAR'
	| 'CHART_LINE'
	| 'CHART_PIE'
	| 'CHART_AREA';
	// Add other slide types here as they are added to manifest

// Discriminated union for Slide objects based on slideType
export type Slide =
	| { slideType: 'TITLE_SLIDE'; data: TitleSlideData }
	| { slideType: 'TEXT_SLIDE'; data: TextSlideData }
	| { slideType: 'TABLE_SLIDE'; data: TableSlideData }
	| { slideType: 'CHART_BAR'; data: ChartData }
	| { slideType: 'CHART_LINE'; data: ChartData }
	| { slideType: 'CHART_PIE'; data: ChartData }
	| { slideType: 'CHART_AREA'; data: ChartData };
	// Add other slide unions here

// Input for the main tool function
export interface GenerateReportInput {
	fileName?: string;
	slides: Slide[];
	// Add global options like templateName later if needed
}

// --- Output Types ---

export interface GenerateReportOutputSuccess {
	status: 'success';
	message: string;
	fileContentBase64: string;
	// filePath?: string; // Optional alternative
}

export interface GenerateReportOutputError {
	status: 'error';
	message: string; // Error description
}

// Union type for the tool's output
export type GenerateReportOutput = GenerateReportOutputSuccess | GenerateReportOutputError;

// --- MCP Core Types (Placeholders - replace if you have a central library) ---

export interface McpToolParameter {
	type: string;
	description?: string;
	enum?: string[];
	const?: string | number | boolean;
	items?: McpToolParameter | { oneOf: McpToolParameter[] };
	properties?: Record<string, McpToolParameter>;
	required?: string[];
	additionalProperties?: boolean;
}

export interface McpToolDefinition {
	tool_name: string;
	description: string;
	input_schema: McpToolParameter;
	output_schema: McpToolParameter;
}

export interface McpManifest {
	mcp_version: string;
	name: string;
	description: string;
	// Add other standard MCP manifest fields if known
	capabilities: {
		tools?: McpToolDefinition[];
		methods?: any; // Define if needed
	};
}

// --- JSON-RPC 2.0 Types ---

export interface JsonRpcRequest {
	jsonrpc: '2.0';
	id: number | string | null;
	method: string; // e.g., 'initialize', 'invoke'
	params?: any; // Structure depends on the method
}

export interface JsonRpcError {
	code: number;
	message: string;
	data?: any;
}

export interface JsonRpcResponse {
	jsonrpc: '2.0';
	id: number | string | null;
	result?: any; // Mutually exclusive with error
	error?: JsonRpcError; // Mutually exclusive with result
}

// --- Tool Specific Input/Output Types ---

// Specific input type for the 'generate_report_presentation' tool
