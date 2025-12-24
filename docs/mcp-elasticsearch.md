# Elasticsearch/OpenSearch MCP Server

This document describes the Elasticsearch/OpenSearch Message Computation Platform (MCP) server, which allows the chatbot to interact with an Elasticsearch or OpenSearch cluster.

## Overview

The server acts as a bridge between the chatbot client and an Elasticsearch/OpenSearch instance. It exposes specific search and cluster management functionalities as tools that the AI can invoke.

## Configuration

Configuration is managed through the central `.mcp-config.json` file and environment variables.

### `.mcp-config.json`

The server is registered under the `elasticsearch` key in the `servers` section:

```json
{
  "servers": {
    "elasticsearch": {
      "command": [
        "python",
        "mcp-elasticsearch-server/src/server.py",
        "opensearch"
      ],
      "healthCheck": {
        "type": "tcp",
        "port": 65111 // Example port, adjust if needed
      }
    }
    // ... other servers
  }
}
```

*Note: Ensure the specified command and arguments (`opensearch` in this case) are correct.*

### Environment Variables

The server requires the following environment variables to connect to the OpenSearch instance:

- `OPENSEARCH_HOSTS`: The URL(s) of the OpenSearch host(s). Example: `"http://stage.tower360.co:9200/"`
- `OPENSEARCH_USE_SSL`: Set to `"false"` if connecting via HTTP, `"true"` for HTTPS.

## Running the Server

The server is typically started automatically by the main MCP client process based on the configuration in `.mcp-config.json`. The command specified (`python mcp-elasticsearch-server/src/server.py opensearch`) will be executed.

## Available Tools

The server provides the following tools to the AI:

- `list_indices`: Lists available indices in the cluster.
- `get_index`: Retrieves details about a specific index.
- `search_documents`: Performs searches within specified indices.
- `get_cluster_health`: Checks the health status of the cluster.

User-friendly names and icons for these tools are configured in `src/components/message-parts.tsx`.

## Integration

- **Prompts (`src/lib/ai/prompts.ts`)**: The system prompts have been updated to guide the AI on how to use these tools effectively. This includes instructions to target the latest versioned indices and always filter by `clientId` where applicable.
- **UI (`src/components/message-parts.tsx`)**: Tool invocation messages in the chat interface display user-friendly names and icons for better readability.
