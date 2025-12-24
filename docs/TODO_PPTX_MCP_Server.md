# TODO List: Build `pptxgenjs` MCP Server

This file outlines the steps required to create and integrate an MCP server that uses `pptxgenjs` to generate PowerPoint presentations for the `mcp-client-chatbot`.

## Phase 1: Project Setup & Basic Structure

-   [x] **Create Server Directory:**
    -   Create `mcp-pptx-server` directory at `/Users/inso/io/t360-ai/mcp-client-chatbot/mcp-pptx-server`.
-   [x] **Initialize Node.js Project:**
    -   `cd mcp-pptx-server`
    -   Run `pnpm init` (Switched from npm).
-   [x] **Install Dependencies:**
    -   Run `pnpm add pptxgenjs`.
    -   Run `pnpm add -D typescript @types/node`.
-   [x] **Configure TypeScript:**
    -   Create `tsconfig.json` with appropriate settings (target, module, outDir, rootDir, strict).
-   [x] **Create Source Directory:**
    -   Create `mcp-pptx-server/src/`.

## Phase 2: Define the MCP Interface

-   [x] **Design the Manifest (`src/manifest.ts`):**
    -   Define server metadata (`mcp_version`, `name`, `description`).
    -   Define the `generate_report_presentation` tool capability.
    -   Define **fixed** `input_schema` for the tool (detailing expected structure for `fileName`, `titleSlide`, and `slides` array with common `slideType` enums like `title_slide`, `kpi_summary`, `table`, `chart_bar`, `chart_line`, `text_summary`, etc., and their corresponding `data` structures).
    -   Define **fixed** `output_schema` (including `status`, `message`, and a way to return the file like `filePath` or `fileContentBase64`).
-   [x] **Define Input/Output Types (`src/types.ts`):**
    -   Create TypeScript interfaces mirroring the JSON schemas in `manifest.ts` (e.g., `GenerateReportInput`, `SlidePayload`, `GenerateReportOutput`).

## Phase 3: Implement the Core Logic

-   [x] **Implement Tool Logic (`src/tools/generatePresentation.ts`):**
    -   Create the function that takes input conforming to `GenerateReportInput`.
    -   Use `pptxgenjs` methods (`new PptxGenJS()`, `addSlide()`, `addText()`, `addTable()`, `addChart()`, etc.) based on the `slideType` and `data` from the input.
    -   Handle file generation (e.g., `pptx.writeFile()` to a temporary location or `pptx.write('base64')`).
    -   Basic error handling.
    -   Return data conforming to `GenerateReportOutput`.
-   [x] **Implement Basic Server (`src/server.ts`):**
    -   Create HTTP server (`http.createServer`).
    -   Handle `GET /manifest` route to return the JSON manifest.
    -   Handle `POST /invoke` route (basic structure, call the tool logic function).
    -   Handle basic CORS (Allow necessary origins/methods).
-   [x] **Add Input Validation (`src/server.ts`):**
    -   Install `ajv`.
    -   In the `/invoke` handler, before calling the tool logic, validate the incoming `input` payload against the `input_schema` defined in the manifest for the requested tool.
    -   Return appropriate error responses if validation fails.
-   [x] **Implement MCP Server (`src/server.ts` or `src/index.ts`):**
    -   Set up `stdio` listeners (`process.stdin`, `process.stdout`).
    -   Implement MCP handshake (respond with manifest).
    -   Implement MCP invoke (parse request, validate, call tool, format response).

## Phase 4: Build & Integration

-   [x] **Compile TypeScript:**
    -   Add a `build` script to `package.json` (`tsc`).
    -   Update `main` field in `package.json` to point to compiled output (e.g., `dist/server.js`).
    -   Run the build script.
    -   Fix any TypeScript compilation errors (e.g., TS2352 by using `as unknown as Type`).
-   [x] **Configure MCP Client:**
    -   Add the new server definition to `.mcp-config.json`.
        -   Specify the `name`, `description`, `command` (e.g., `node ./mcp-pptx-server/dist/server.js`).
-   [ ] **Configure Chatbot (`.mcp-config.json`):**
    -   Add a new entry for `mcp-pptx-server`.
    -   Specify the `command` to launch the compiled server (e.g., `["node", "/path/to/mcp-pptx-server/dist/server.js"]`).
    -   Specify the `protocol` as `stdio`.
-   [ ] **Test:**
    -   Restart the chatbot application.
    -   Formulate a request that requires generating a simple presentation (e.g., "Create a pptx with a title slide saying 'Test Report'").
    -   Verify the tool is called, executes successfully, and returns the expected result (e.g., a file path or base64 content).
    -   Test with different slide types as they are implemented.

## Phase 5: Refinements (Optional / Future)

-   [ ] Implement more complex chart types and options.
-   [ ] Add support for slide masters or templates.
-   [ ] Improve error handling and reporting.
-   [ ] Consider switching to HTTP/SSE protocol if needed.
-   [ ] Add more granular tools (e.g., `add_chart_slide`) if the all-in-one tool proves insufficient.
-   [ ] Implement file handling (saving to persistent storage, returning URLs).
