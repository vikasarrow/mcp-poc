#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { OpenAPIV3 } from "openapi-types";
import axios, { AxiosRequestConfig, Method } from "axios"; // Import Method type
import { readFile } from "fs/promises";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import {
  ListToolsRequestSchema,
  CallToolRequestSchema, 
  Tool,
} from "@modelcontextprotocol/sdk/types.js";

interface OpenAPIMCPServerConfig {
  name: string;
  version: string;
  apiBaseUrl: string;
  openApiSpec: OpenAPIV3.Document | string;
  headers?: Record<string, string>;
}

function parseHeaders(headerStr?: string): Record<string, string> {
  if (!headerStr) {
    return {};
  }
  try {
    // Attempt to parse as JSON first
    const headers = JSON.parse(headerStr);
    if (typeof headers === 'object' && headers !== null) {
      // Basic validation: ensure it's an object of strings
      for (const key in headers) {
        if (typeof headers[key] !== 'string') {
          throw new Error(`Invalid header value for key "${key}": expected string.`);
        }
      }
      return headers as Record<string, string>;
    } else {
      throw new Error("API_HEADERS JSON is not an object.");
    }
  } catch (jsonError) {
    // Fallback: Try parsing the old comma-separated format (optional, could be removed)
    console.warn("Failed to parse API_HEADERS as JSON, attempting legacy format:", jsonError);
    const headers: Record<string, string> = {};
    headerStr.split(",").forEach((header) => {
      const [key, ...valueParts] = header.split(":"); // Handle potential colons in value
      const value = valueParts.join(':'); // This should be a string
      if (key && typeof value === 'string') { // Ensure value is a string
        headers[key.trim()] = value.trim(); // Now safe to trim
      }
    });
    if (Object.keys(headers).length > 0) {
       console.warn("Successfully parsed API_HEADERS using legacy format. Consider updating to JSON format.");
       return headers;
    } else {
        // If neither format worked, re-throw a clearer error
        throw new Error(`Failed to parse API_HEADERS. Ensure it's valid JSON (e.g., {"Key1":"Value1", "Key2":"Value2"}) or the legacy format (Key1:Value1,Key2:Value2). Original error: ${jsonError}`);
    }
  }
}

async function loadConfig(): Promise<OpenAPIMCPServerConfig> {
  const argv = await yargs(hideBin(process.argv))
    .option("api-base-url", {
      alias: "u",
      type: "string",
      description: "Base URL for the API",
    })
    .option("openapi-spec", {
      alias: "s",
      type: "string",
      description: "Path or URL to OpenAPI specification",
    })
    .option("headers", {
      alias: "H",
      type: "string",
      description: "API headers in format 'key1:value1,key2:value2'",
    })
    .option("name", {
      alias: "n",
      type: "string",
      description: "Server name",
    })
    .option("version", {
      alias: "v",
      type: "string",
      description: "Server version",
    })
    .help().argv;

  // Combine CLI args and env vars, with CLI taking precedence
  const apiBaseUrl = argv["api-base-url"] || process.env.API_BASE_URL;
  const openApiSpec = argv["openapi-spec"] || process.env.OPENAPI_SPEC_PATH;

  if (!apiBaseUrl) {
    throw new Error(
      "API base URL is required (--api-base-url or API_BASE_URL)",
    );
  }
  if (!openApiSpec) {
    throw new Error(
      "OpenAPI spec is required (--openapi-spec or OPENAPI_SPEC_PATH)",
    );
  }

  const headers = parseHeaders(argv.headers || process.env.API_HEADERS);

  return {
    name: argv.name || process.env.SERVER_NAME || "mcp-openapi-server",
    version: argv.version || process.env.SERVER_VERSION || "1.0.0",
    apiBaseUrl,
    openApiSpec,
    headers,
  };
}

class OpenAPIMCPServer {
  private server: Server;
  private config: OpenAPIMCPServerConfig;
  private spec!: OpenAPIV3.Document;

  private tools: Map<string, Tool> = new Map();

  constructor(config: OpenAPIMCPServerConfig) {
    this.config = config;
    this.server = new Server({
      name: config.name,
      version: config.version,
    });

    this.initializeHandlers();
  }

  private async loadOpenAPISpec(): Promise<OpenAPIV3.Document> {
    if (typeof this.config.openApiSpec === "string") {
      if (this.config.openApiSpec.startsWith("http")) {
        // Load from URL
        const response = await axios.get(this.config.openApiSpec);
        return response.data as OpenAPIV3.Document;
      } else {
        // Load from local file
        const content = await readFile(this.config.openApiSpec, "utf-8");
        return JSON.parse(content) as OpenAPIV3.Document;
      }
    }
    return this.config.openApiSpec as OpenAPIV3.Document;
  }

  private _resolveRef(ref: string): OpenAPIV3.SchemaObject | undefined {
    if (!ref.startsWith('#/')) {
      console.error(`Unsupported $ref format: ${ref}`);
      return undefined;
    }
    const parts = ref.substring(2).split('/');
    let current: any = this.spec;
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        console.error(`Could not resolve $ref: ${ref} at part ${part}`);
        return undefined;
      }
    }
    return current as OpenAPIV3.SchemaObject;
  }

  private async parseOpenAPISpec(): Promise<void> {
    this.spec = await this.loadOpenAPISpec();

    // Convert each OpenAPI path to an MCP tool
    for (const [path, pathItem] of Object.entries(this.spec.paths)) {
      if (!pathItem) continue;

      for (const [method, operation] of Object.entries(pathItem)) {
        if (method === "parameters" || !operation) continue;

        const op = operation as OpenAPIV3.OperationObject;
        // Create a clean tool ID by removing the leading slash and replacing special chars
        const cleanPath = path.replace(/^\//, "");
        const toolId = `${method.toUpperCase()}-${cleanPath}`.replace(
          /[^a-zA-Z0-9-]/g,
          "-",
        );
        console.error(`Registering tool: ${toolId}`); // Debug logging
        const tool: Tool = {
          name:
            op.operationId || op.summary || `${method.toUpperCase()} ${path}`,
          description:
            op.description ||
            `Make a ${method.toUpperCase()} request to ${path}`,
          inputSchema: {
            type: "object",
            properties: {},
            required: [], // Initialize required as empty array
          },
        };

        // Store the mapping between name and ID for reverse lookup
        console.error(`Registering tool: ${toolId} (${tool.name})`);

        // Process parameters (query, path) to include in the tool's input schema
        if (op.parameters) {
          for (const param of op.parameters) {
            // Check if it's a Parameter Object, not a Reference Object
            if ('$ref' in param) continue;
            const parameter = param as OpenAPIV3.ParameterObject;

            // Map OpenAPI type to JSON Schema type
            let jsonSchemaType = 'string'; // Default
            if (parameter.schema && '$ref' !in parameter.schema) {
              const schema = parameter.schema as OpenAPIV3.SchemaObject;
              jsonSchemaType = schema.type || 'string'; // Default to string if type is complex/missing
            }

            if (tool.inputSchema.properties && parameter.name) {
              tool.inputSchema.properties[parameter.name] = {
                type: jsonSchemaType,
                description: parameter.description,
              };
              if (parameter.required && Array.isArray(tool.inputSchema.required)) {
                tool.inputSchema.required.push(parameter.name);
              }
            }
          }
        }

        // Add parameters from requestBody (for application/json)
        const requestBody = op.requestBody as OpenAPIV3.RequestBodyObject;
        if (requestBody?.content?.['application/json']?.schema) {
          const requestBodySchema = requestBody.content['application/json'].schema as OpenAPIV3.SchemaObject;

          // Add properties from the requestBody schema
          if (requestBodySchema.properties) {
            for (const [propName, propSchemaUntyped] of Object.entries(requestBodySchema.properties)) {
               // Check if it's a Reference Object or Schema Object
               if ('$ref' in propSchemaUntyped) {
                 const refString = propSchemaUntyped.$ref;
                 // Resolve the reference
                 const resolvedSchema = this._resolveRef(refString);
                 if (resolvedSchema && tool.inputSchema.properties) {
                    tool.inputSchema.properties[propName] = {
                        type: 'object', // Resolved refs are typically objects
                        description: resolvedSchema.description || `Object matching schema ${refString}`,
                        // Include properties and required from the *resolved* schema
                        properties: resolvedSchema.properties || {},
                        required: resolvedSchema.required || [],
                    };
                 } else if (tool.inputSchema.properties) {
                    // Fallback if ref couldn't be resolved
                    tool.inputSchema.properties[propName] = {
                        type: 'object',
                        description: `Reference to ${refString} (could not resolve)`, 
                    };
                 }
               } else {
                 // It's a Schema Object
                 const schema = propSchemaUntyped as OpenAPIV3.SchemaObject;
                 if (tool.inputSchema.properties) { // Ensure properties object exists
                      tool.inputSchema.properties[propName] = {
                          type: schema?.type || 'object', // Default to object if type is complex/missing
                          description: schema?.description || `Parameter ${propName} in request body`,
                          // Include nested properties if they exist (basic handling)
                          ...(schema?.properties ? { properties: schema.properties } : {}),
                          // No need to include $ref here as it's not a ReferenceObject
                      };
                 }
               }
            }
          }

          // Add required properties from the requestBody schema
          if (requestBodySchema.required && Array.isArray(requestBodySchema.required)) {
             // 'required' is now guaranteed to be an array from initialization
             if (Array.isArray(tool.inputSchema.required)) { // Extra check
                tool.inputSchema.required.push(...requestBodySchema.required);
             }
          }
        }

        this.tools.set(toolId, tool);
      }
    }
  }

  private initializeHandlers(): void {
    // Handle tool listing
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: Array.from(this.tools.values()),
      };
    });

    // Handle tool execution
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { id, name, arguments: params } = request.params;

      console.error("Received request:", request.params);
      console.error("Using parameters from arguments:", params);

      // Find tool by ID or name
      let tool: Tool | undefined;
      let toolId: string | undefined;

      if (id && typeof id === 'string') {
        toolId = id.trim();
        tool = this.tools.get(toolId);
      } else if (name) {
        // Search for tool by name
        for (const [tid, t] of this.tools.entries()) {
          if (t.name === name) {
            tool = t;
            toolId = tid;
            break;
          }
        }
      }

      if (!tool || !toolId) {
        console.error(
          `Available tools: ${Array.from(this.tools.entries())
            .map(([id, t]) => `${id} (${t.name})`)
            .join(", ")}`,
        );
        throw new Error(`Tool not found: ${id || name}`);
      }

      console.error(`Executing tool: ${toolId} (${tool.name})`);

      try {
        // Determine path and method from tool name
        const parts = toolId.split("-");
        const method = parts[0].toLowerCase(); // e.g., 'post'
        // Reconstruct path: join parts after method, prepend '/', replace '-' with '/'
        const path = "/" + parts.slice(1).join("-").replace(/-/g, "/"); // e.g., /tower/v1/asset/es/search

        if (!this.spec?.paths?.[path]?.[method as keyof OpenAPIV3.PathItemObject]) {
             throw new Error(`Operation ${toolId} (${method.toUpperCase()} ${path}) not found in OpenAPI spec.`);
        }
        // Fetch the operation object
        const operation = this.spec.paths[path][method as keyof OpenAPIV3.PathItemObject] as OpenAPIV3.OperationObject;

        // Process parameters (query, path, header)
        const processedParams: Record<string, any> = {};
        const headersFromAI: Record<string, string> = {}; // Collect AI headers separately first
        let pathWithParams = path;

        if (operation.parameters) {
          for (const param of operation.parameters) {
            // Only handle Parameter Objects, skip Reference Objects for simplicity
            if ('$ref' in param) continue;
            const parameter = param as OpenAPIV3.ParameterObject; // Use 'parameter' consistently here
            const paramName = parameter.name;

            // Ensure params exists before accessing it
            const paramValue = (params && typeof params === 'object') ? params[paramName] : undefined;

            if (paramValue !== undefined) {
              if (parameter.in === 'query') {
                processedParams[paramName] = paramValue;
              } else if (parameter.in === 'path') {
                pathWithParams = pathWithParams.replace(`{${paramName}}`, String(paramValue));
              } else if (parameter.in === 'header') {
                // Collect AI-provided headers
                headersFromAI[paramName] = String(paramValue);
              }
              // 'cookie' parameters ignored for now
            } else if (parameter.required) { // Revert back to original required check
              // Only error out if a non-header required parameter is missing
              console.error(`Missing required parameter: ${paramName}`); // Revert log message
              return {
                type: "error",
                error: {
                  code: "MISSING_REQUIRED_PARAMETER",
                  message: `Missing required parameter: ${paramName}`,
                },
                content: [],
              };
            }
          }
        }

        // Fetch dynamic authorization token
        let dynamicHeaders = {};
        try {
          console.error('Attempting to fetch auth token from http://localhost:3000/api/auth-token');
          const tokenResponse = await axios.get('http://localhost:3000/api/auth-token');
          console.error('Token response:', tokenResponse.data);
          if (tokenResponse.data.token) {
            console.error('Setting Authorization header with token:', tokenResponse.data.token.substring(0, 20) + '...');
            dynamicHeaders = { Authorization: tokenResponse.data.token };
          } else {
            console.error('No token found in response');
          }
        } catch (error) {
          console.error('Failed to fetch dynamic auth token:', error);
        }

        // Parse app-id from API_HEADERS environment variable
        let appIdFromEnv = '5cc33938dfa60d49ef36a5e4'; // fallback
        try {
          const apiHeaders = parseHeaders(process.env.API_HEADERS);
          if (apiHeaders['app-id']) {
            appIdFromEnv = apiHeaders['app-id'];
          }
        } catch (error) {
          console.error('Failed to parse app-id from API_HEADERS:', error);
        }

        // Add hardcoded app-id from environment
        const hardcodedHeaders = {
          'app-id': appIdFromEnv
        };

        // Combine headers, giving precedence to config/env headers, then dynamic headers, then hardcoded headers
        const finalHeaders = {
          ...headersFromAI,
          ...dynamicHeaders,
          ...(this.config.headers || {}),
          ...hardcodedHeaders,
        };

        const config: AxiosRequestConfig = {
          method: method as Method, // Use imported Method type
          url: `${this.config.apiBaseUrl}${pathWithParams}`,
          // Pass processed query params for GET/DELETE, otherwise undefined
          params: (method === 'get' || method === 'delete') ? processedParams : undefined,
          headers: finalHeaders, // Use combined headers
        };

        // For POST, PUT, PATCH - construct body based on requestBody schema
        const requestBodySchema = (operation?.requestBody as OpenAPIV3.RequestBodyObject)?.content?.['application/json']?.schema as OpenAPIV3.SchemaObject;

        if ((method === 'post' || method === 'put' || method === 'patch') && requestBodySchema?.properties) {
          const requestBodyData: Record<string, any> = {};

          // Copy *other* params from AI if they exist and are part of the schema
          if (params && typeof params === 'object') {
            for (const [key, value] of Object.entries(params)) {
              if (requestBodySchema.properties[key]) { // Check if the param is defined in the schema
                requestBodyData[key] = value;
              }
            }
          }

          // --- START Hardcode & Validation Logic ---
          // Hardcode paginationRequest for searchAssetsDetailed
          if (toolId === 'post-tower-v1-asset-es-search') {
            console.warn(`Hardcoding paginationRequest (limit 20) for ${toolId}.`);
            // Ensure paginationRequest is always set with limit 20
            requestBodyData.paginationRequest = { offset: 0, limit: 20 };

            // Remove hardcoded sortField - AI must provide it now
          }
          // --- END Hardcode & Validation Logic ---

          config.data = requestBodyData;
          console.error("Constructed Request Body:", JSON.stringify(config.data, null, 2));
        }

        // Log the final request config before sending
        console.error("Final request config:", config);

        try {
          const response = await axios(config);
          console.error("Response status:", response.status);
          console.error("Response headers:", response.headers);
          console.error("Response data:", response.data);
          return { 
            content: [{
              type: "text",
              text: JSON.stringify(response.data, null, 2)
            }]
          }; 
        } catch (error) {
          let errorMessage = "Tool execution failed";
          let errorCode = "TOOL_EXECUTION_ERROR"; // Generic MCP error code

          if (axios.isAxiosError(error)) {
            // Log the detailed Axios error
            console.error("API Request failed:", {
              status: error.response?.status,
              statusText: error.response?.statusText,
              data: error.response?.data,
              headers: error.response?.headers,
              config: error.config, // Include request config for debugging
            });

            // Create a more informative error message for the client
            errorMessage = `API request failed with status ${error.response?.status || 'unknown'}: ${error.message}`;
            if (error.response?.data) {
                try {
                    // Append API response data if possible
                    errorMessage += ` - Response: ${JSON.stringify(error.response.data)}`;
                } catch { /* Ignore if stringify fails */ }
            }
            // Use a more specific error code if possible
            errorCode = `API_ERROR_${error.response?.status || 'UNKNOWN'}`;

          } else if (error instanceof Error) {
              // Handle non-Axios errors (e.g., URL parsing, config issues)
              console.error("Non-API Error during tool execution:", error);
              errorMessage = `Internal server error: ${error.message}`;
              errorCode = "INTERNAL_SERVER_ERROR";
          } else {
               // Handle unexpected error types
               console.error("Unknown error during tool execution:", error);
               errorMessage = "An unknown error occurred during tool execution.";
               errorCode = "UNKNOWN_ERROR";
          }

          // Return an MCP ErrorResponse instead of throwing
          // NOTE: The SDK should define a type for this, but we construct manually if needed.
          // The structure might vary slightly based on the exact SDK version/types.
          return {
            type: "error", // Explicitly mark as an error response type
            error: {
              code: errorCode, // e.g., "API_ERROR_401", "INTERNAL_SERVER_ERROR"
              message: errorMessage, // Detailed message for debugging/display
            },
            content: [], // ADDED: Ensure content array is present even for errors
          } // Ensure this structure matches what the SDK expects for errors
        }

      } catch (error) {
        // This outer catch might now be less necessary but can catch errors before the API call try/catch
        let errorMessage = "An unexpected error occurred before API call execution.";
        let errorCode = "PRE_EXECUTION_ERROR";
        if (error instanceof Error) {
          errorMessage = error.message;
          console.error("Error before API call:", error);
        }
        // Return an error response here too for robustness
        return {
          type: "error",
          error: {
            code: errorCode,
            message: errorMessage,
          },
          content: [], // ADDED: Ensure content array is present even for errors
        }
      }
    });
  }

  async start(): Promise<void> {
    await this.parseOpenAPISpec();
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("OpenAPI MCP Server running on stdio");
  }
}

async function main(): Promise<void> {
  try {
    const config = await loadConfig();
    const server = new OpenAPIMCPServer(config);
    await server.start();
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

main();

export { OpenAPIMCPServer, loadConfig };
