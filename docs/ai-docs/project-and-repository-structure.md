# Inso AI Project and Repository Structure

**Last Updated:** January 15, 2025

This document provides a comprehensive overview of the Inso AI monorepo structure, including all MCP servers, the main chatbot application, and their relationships.

## Overview

Inso AI is organized as a monorepo (`t360-ai`) containing multiple independent projects that work together to provide a comprehensive AI assistant platform for real estate professionals.

## Git Repository Structure

### Main Repository: `t360-ai`
- **Local Path:** `/Users/inso/io/t360-ai`
- **Remote:** `origin` → `https://bitbucket.org/tower360/t360_ai.git`

### MCP Client Chatbot Repository
- **Local Path:** `/Users/inso/io/t360-ai/mcp-client-chatbot`
- **Remote Origins:**
  - `origin`: Original source (`https://github.com/cgoinglove/mcp-client-chatbot.git`)
  - `agent-origin`: **PRIMARY** - Fork for development (`https://github.com/sameerpallav/mcp-agent.git`)
- **Important:** Always push to `agent-origin`, not `origin`

### MCP Slide Generator Repository
- **Local Path:** `/Users/inso/io/t360-ai/mcp-slide-generator`
- **Status:** Separate git repository (not a submodule)
- **Note:** Has its own git history and remotes

## Directory Structure

```
/Users/inso/io/t360-ai/                    # Main monorepo root
├── mcp-client-chatbot/                     # Main Next.js chatbot application
├── mcp-slide-generator/                    # AI-powered slide generation MCP server with integrated design guide
├── mcp-sequential-thinking/                # Sequential reasoning MCP server
├── mcp-git-ingest/                        # Git repository analysis MCP server
├── mcp-html-to-pptxgenjs/                 # HTML to PowerPoint conversion server
├── Office-PowerPoint-MCP-Server/           # Legacy PowerPoint server
├── CLAUDE.md                               # AI assistant instructions
├── docs/                                   # Monorepo-level documentation
└── [various debug and test files]

```

## Key Components

### 1. MCP Client Chatbot (`mcp-client-chatbot/`)

**Purpose:** Main web application providing the chat interface and orchestrating all MCP servers.

**Technology:** Next.js 14, TypeScript, Tailwind CSS, Prisma ORM

**Key Features:**
- Multi-provider AI support (OpenAI, Anthropic, Google AI, Ollama)
- MCP server management and tool execution
- Presentation viewer with slide scaling
- Database integration (PostgreSQL/SQLite)
- Tower360 authentication

**Structure:**
```
mcp-client-chatbot/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── chat/          # Main chat endpoint
│   │   │   ├── mcp-tool/      # MCP tool execution
│   │   │   └── slides/        # Slide management API
│   │   └── (routes)/          # Page components
│   ├── components/            # React components
│   │   ├── presentation-viewer.tsx  # Slide presentation viewer
│   │   ├── simple-slide-preview.tsx # Slide thumbnail preview
│   │   └── [UI components]
│   ├── lib/
│   │   ├── ai/               # AI provider integrations
│   │   │   ├── mcp/          # MCP client management
│   │   │   └── prompts.ts    # System prompts (P1, P2, P3)
│   │   ├── slides/           # Slide handling logic
│   │   └── utils/            # Utility functions
│   └── types/                # TypeScript definitions
├── prisma/                   # Database schema
├── public/files/             # Generated files storage
├── mcp-servers.json          # MCP server configurations
└── .env                      # Environment variables
```

**MCP Servers Configuration (`mcp-servers.json`):**
```json
{
  "mcpServers": {
    "sequential-thinking": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sequential-thinking"]
    },
    "slide-generator": {
      "command": "node",
      "args": ["../mcp-slide-generator/dist/server.js"]
    }
  }
}
```

### 2. MCP Slide Generator (`mcp-slide-generator/`)

**Purpose:** AI-powered slide generation using autonomous agents and design consistency.

**Technology:** TypeScript, Vercel AI SDK, Prisma ORM, PostgreSQL

**Key Features:**
- Autonomous AI agent for slide design
- PostgreSQL database for persistence
- Design guide integration
- HTML to PowerPoint export
- Presentation isolation

**Structure:**
```
mcp-slide-generator/
├── src/
│   ├── server.ts              # MCP server implementation
│   ├── autonomous-slide-agent.ts  # AI slide generation agent
│   ├── services/              # Database services
│   │   ├── presentation-service.ts
│   │   ├── slide-service.ts
│   │   └── design-guide-service.ts
│   ├── lib/
│   │   └── ai/mcp/           # MCP client for internal tools
│   └── generated/prisma/      # Prisma client
├── prisma/
│   └── schema.prisma         # Database schema
├── dist/                     # Compiled JavaScript
└── .env                      # Environment variables
```

**MCP Tools Exposed:**
1. `init_presentation` - Create new presentation, get ID
2. `generate_slide_ai` - Generate slides with AI (requires presentationId)
3. `export_deck` - Export slides to PowerPoint
4. `create_design_guide` - Create design guide for presentation (internal)
5. `get_design_guide` - Retrieve design guide (internal)

**Note:** The design guide functionality is integrated within the MCP Slide Generator to maintain design consistency across slides in a presentation.

### 3. MCP Sequential Thinking (`mcp-sequential-thinking/`)

**Purpose:** Provides step-by-step reasoning capabilities for complex tasks.

**Technology:** Python

**Integration:** Used by the slide generator for planning slide layouts.

### 5. Other MCP Servers

- **mcp-git-ingest**: Analyzes git repositories
- **mcp-html-to-pptxgenjs**: Legacy PowerPoint conversion
- **Office-PowerPoint-MCP-Server**: Legacy PowerPoint generation

## Data Flow

```
User Request → Chatbot UI → AI Provider → MCP Tool Calls
                                ↓
                        MCP Slide Generator
                                ↓
                    ┌───────────┴────────────┐
                    ↓                        ↓
            Sequential Thinking      Internal Design Guide
                    ↓                        ↓
                    └───────────┬────────────┘
                                ↓
                        Generated Slide HTML
                                ↓
                        PostgreSQL Storage
                                ↓
                        Presentation Viewer
```

## Database Architecture

**PostgreSQL Schema (shared between chatbot and slide generator):**

```prisma
model Presentation {
  id          String   @id @default(uuid())
  title       String
  description String?
  designGuide Json?
  userId      String?
  clientId    String?
  slides      Slide[]
}

model Slide {
  id             String   @id @default(uuid())
  presentationId String
  slideOrder     Int
  htmlContent    String
  markdownSource String?
  metadata       Json
  presentation   Presentation @relation(...)
}
```

## Development Workflow

### Starting the Application

```bash
# In mcp-client-chatbot directory
pnpm dev  # Starts Next.js and all configured MCP servers
```

### Building MCP Servers

```bash
# In each MCP server directory
pnpm build  # Compiles TypeScript to JavaScript
```

### Git Workflow

#### Pushing Changes to MCP Client Chatbot
```bash
cd mcp-client-chatbot
git add .
git commit -m "Your commit message"
git push agent-origin main  # ALWAYS use agent-origin, not origin
```

#### Working with MCP Slide Generator
```bash
cd mcp-slide-generator
git add .
git commit -m "Your commit message"
git push origin main  # Push to its own remote
```

#### Main Repository
```bash
cd /Users/inso/io/t360-ai
git add .
git commit -m "Update subprojects"
git push origin main
```

### Environment Variables

**Required in `mcp-client-chatbot/.env`:**
```env
DATABASE_URL=postgresql://...
ANTHROPIC_API_KEY=...
OPENAI_API_KEY=...
```

**Required in `mcp-slide-generator/.env`:**
```env
DATABASE_URL=postgresql://...  # Same as chatbot
ANTHROPIC_API_KEY=...
```

## Key Differences from Previous Structure

1. **No Git Submodules**: All projects are independent directories in the monorepo
2. **Shared PostgreSQL**: Chatbot and slide generator share the same database
3. **MCP Server Architecture**: Each specialized function is a separate MCP server
4. **Production-Ready**: PostgreSQL instead of in-memory storage
5. **AI-Powered**: Autonomous slide generation with design consistency

## Recent Architectural Improvements

1. **MCP Design Guide Integration** (Completed):
   - Removed separate `/mcp-design-guide/` directory
   - Integrated design guide as MCP tools within slide generator
   - `create_design_guide` and `get_design_guide` are now internal tools
   - Design guides stored as markdown in presentation's `designGuide` field
   - Automatic design guide generation on `init_presentation`
   - Design guide applied to all slides for consistency

## Deployment Considerations

- Each MCP server can be deployed independently
- The chatbot starts all MCP servers via `mcp-servers.json`
- Database migrations must be coordinated between services
- Environment variables must be properly configured for each service

## Security

- Client ID filtering for multi-tenant isolation
- Authentication through Inso/Tower360 system
- Secure API key management via environment variables
- Database access controlled via connection strings