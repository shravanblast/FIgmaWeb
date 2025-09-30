// backend/server.js
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";

async function main() {
  // Create MCP server
  const server = new Server(
    {
      name: "figma-mcp",
      version: "0.1.0",
    },
    {
      capabilities: {}, // tell client what your server supports
    }
  );

  // Example handler: echo back any request
  server.setRequestHandler("echo", async (req) => {
    return { echoed: req };
  });

  // Start MCP over stdio (works with VS Code extension)
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.log("✅ MCP server started (stdio mode)");
}

main().catch((err) => {
  console.error("MCP server failed:", err);
});
