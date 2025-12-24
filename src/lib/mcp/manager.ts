import { mcpClientsManager } from "@/app/api/mcp/mcp-manager";

export class MCPClientManager {
  private static instance: MCPClientManager;

  private constructor() {}

  static getInstance(): MCPClientManager {
    if (!MCPClientManager.instance) {
      MCPClientManager.instance = new MCPClientManager();
    }
    return MCPClientManager.instance;
  }

  getClient(serverName: string) {
    const clients = mcpClientsManager.getClients();
    const client = clients.find(c => c.serverName === serverName);
    
    if (!client) {
      throw new Error(`MCP server '${serverName}' not found`);
    }

    return client;
  }

  async callTool(serverName: string, toolName: string, args: any) {
    const client = this.getClient(serverName);
    
    // Call the tool using the client
    const result = await client.request({
      method: "tools/call",
      params: {
        name: toolName,
        arguments: args
      }
    });

    return result;
  }
}