import { tool as createTool, jsonSchema } from 'ai';

// Define the JSON schema for the get_index tool parameters
const getIndexJsonSchema = jsonSchema({
  type: "object" as const,
  properties: {
    index: {
      type: "string" as const,
      description: "The name of the index, index alias, or data stream to retrieve information for. Use comma-separated values or wildcard expressions for multiple indices."
    }
  },
  required: ["index"]
});

// Define the get_index tool for the client-side AI SDK
export const elasticsearchGetIndexTool = createTool({
  description: "Retrieve information about one or more indices.",
  parameters: getIndexJsonSchema,
  // No execute function here - handled by backend MCP
});

// Define the JSON schema for the delete_by_query tool parameters
const deleteByQueryJsonSchema = jsonSchema({
  type: "object" as const,
  properties: {
    index: {
      type: "string" as const,
      description: "The name of the index or indices to delete documents from."
    },
    body: {
      type: "object" as const,
      properties: {}, // Define as generic object
      additionalProperties: true, // Allow any properties within the body
      description: "The query (using Elasticsearch Query DSL) to identify documents to delete."
    }
  },
  required: ["index"] // Omit 'body' from required array
});

// Define the delete_by_query tool for the client-side AI SDK
export const elasticsearchDeleteByQueryTool = createTool({
  description: "Deletes documents matching the provided query.",
  parameters: deleteByQueryJsonSchema,
  // No execute function here - handled by backend MCP
});

// Define the JSON schema for the put_alias tool parameters
const putAliasJsonSchema = jsonSchema({
  type: "object" as const,
  properties: {
    index: {
      type: "string" as const,
      description: "The name of the index or indices the alias should point to."
    },
    name: {
      type: "string" as const,
      description: "The name of the alias."
    },
    body: {
      type: "object" as const,
      properties: {}, // Define as generic object
      additionalProperties: true, // Allow any properties within the body
      description: "Optional alias settings (e.g., filter, routing)."
    }
  },
  required: ["index", "name"] // Omit 'body' from required array
});

// Define the put_alias tool for the client-side AI SDK
export const elasticsearchPutAliasTool = createTool({
  description: "Create or update an alias for a specific index.",
  parameters: putAliasJsonSchema,
  // No execute function here - handled by backend MCP
});

// Define the JSON schema for the delete_alias tool parameters
const deleteAliasJsonSchema = jsonSchema({
  type: "object" as const,
  properties: {
    index: {
      type: "string" as const,
      description: "The name of the index or indices to remove the alias from."
    },
    name: {
      type: "string" as const,
      description: "The name of the alias to delete."
    }
  },
  required: ["index", "name"]
});

// Define the delete_alias tool for the client-side AI SDK
export const elasticsearchDeleteAliasTool = createTool({
  description: "Delete an alias for a specific index.",
  parameters: deleteAliasJsonSchema,
  // No execute function here - handled by backend MCP
});

// Define the JSON schema for the general_api_request tool parameters
const generalApiRequestJsonSchema = jsonSchema({
  type: "object" as const,
  properties: {
    method: {
      type: "string" as const,
      description: "The HTTP method (e.g., GET, POST, PUT, DELETE)."
    },
    path: {
      type: "string" as const,
      description: "The API endpoint path (e.g., /_search, /_cat/indices)."
    },
    params: {
      type: "object" as const,
      properties: {}, // Define as generic object
      additionalProperties: true, // Allow any properties
      description: "Optional URL query parameters."
    },
    body: {
      type: "object" as const,
      properties: {}, // Define as generic object
      additionalProperties: true, // Allow any properties
      description: "Optional request body (for POST, PUT)."
    }
  },
  required: ["method", "path"] // Omit 'params' and 'body' from required array
});

// Define the general_api_request tool for the client-side AI SDK
export const elasticsearchGeneralApiRequestTool = createTool({
  description: "Perform a general HTTP API request to Elasticsearch/OpenSearch. Use this for any API that does not have a dedicated tool.",
  parameters: generalApiRequestJsonSchema,
  // No execute function here - handled by backend MCP
});

// Add other Elasticsearch tool definitions below...
