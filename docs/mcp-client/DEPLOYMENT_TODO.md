# Deployment Checklist: MCP Client Chatbot to Stage Server

This checklist outlines the steps for deploying the `mcp-client-chatbot` to the stage environment (`stage.tower360.co`).

**Target Server:** `tower360stage@stage.tower360.co`

## 1. Prepare Local Environment

- [ ] Ensure all final code changes are committed to your Git repository.
- [ ] Pull the latest code from the appropriate branch (e.g., `main` or a `release/stage` branch).
- [ ] Run `pnpm install` (or `npm install`) to ensure all local dependencies are up-to-date.

## 2. Configuration for Stage

- [ ] Create/Finalize the `.env` file for the stage environment. This must include:
    - Database connection details (e.g., `POSTGRES_URL` or individual `PGHOST`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`).
    - API keys for AI models (`OPENAI_API_KEY`, etc.).
    - `USE_FILE_SYSTEM_DB=false` (or ensure it's not set).
    - Any other required environment variables (e.g., `NEXTAUTH_SECRET`, `NEXTAUTH_URL`).
- [ ] Create/Finalize the `.mcp-config.json` file for the stage environment, ensuring all tool server URLs/commands are correct for stage.

## 3. Database Migration (Stage PostgreSQL)

- [ ] Ensure the target PostgreSQL database exists on stage.
- [ ] Apply Drizzle migrations to the stage database. (This might be done locally pointing to the stage DB *temporarily* with the right credentials, or by running the commands on the server if `drizzle-kit` is installed there).
    - Command: `npx drizzle-kit push:pg` (using the stage `.env` variables).

## 4. Build Production Application

- [ ] Run `pnpm build` (or `npm run build`) locally to create the optimized production build in the `.next` directory.

## 5. Prepare Stage Server

- [ ] SSH into `tower360stage@stage.tower360.co`.
- [ ] Choose/Create a deployment directory (e.g., `/home/tower360stage/apps/mcp-client-chatbot`). Let's call this `DEPLOY_DIR`.
- [ ] Ensure Node.js (matching the version used in development, check `package.json` engines field if specified) and `pnpm` are installed on the server.
- [ ] (If applicable) Ensure prerequisites for any `stdio` MCP tools are installed (e.g., Python, Pandoc for `mcp-pandoc`).

## 6. Transfer Files to Stage Server

- [ ] Securely copy the stage `.env` file to `DEPLOY_DIR/.env` on the server (e.g., using `scp` or `rsync`).
- [ ] Copy the stage `.mcp-config.json` to `DEPLOY_DIR/.mcp-config.json`.
- [ ] Copy the following project files/directories to `DEPLOY_DIR`:
    - `.next/`
    - `public/`
    - `package.json`
    - `pnpm-lock.yaml`
- [ ] (If applicable) Copy any co-located MCP server directories (like `mcp-pandoc`) to the server, perhaps alongside `DEPLOY_DIR`.

## 7. Install Dependencies on Stage Server

- [ ] SSH into the server and navigate to `DEPLOY_DIR`.
- [ ] Run `pnpm install --prod` to install only production dependencies based on `pnpm-lock.yaml`.

## 8. Set up MCP Servers (if applicable)

- [ ] For any `stdio` tools copied in step 6 (e.g., `mcp-pandoc`), navigate to their directories and install their dependencies (e.g., `cd ../mcp-pandoc && poetry install --no-dev`).
- [ ] Ensure any remote (`sse`) tool servers are running and accessible from the stage server.

## 9. Start Application with Process Manager

- [ ] Use `pm2` (or `systemd`) to start the Next.js application.
    - Example (`pm2`): `pm2 start pnpm --name mcp-client-chatbot -- run start` (Ensure `package.json` has a `start` script like `"start": "next start"`).
    - Ensure `pm2` is configured to load the `.env` file from `DEPLOY_DIR`.
    - Save the `pm2` process list: `pm2 save`.
    - Set up startup script: `pm2 startup`.

## 10. Configure Reverse Proxy (if needed)

- [ ] If not already configured, set up Nginx/Caddy/Apache to proxy requests to the running application (likely `http://localhost:3000`).
- [ ] Ensure SSL/TLS is configured for HTTPS.

## 11. Testing

- [ ] Access the application via its public stage URL.
- [ ] Perform thorough testing: login (if applicable), chat functionality, project management, database persistence, all MCP tools, UI rendering.
- [ ] Monitor logs: `pm2 logs mcp-client-chatbot`.
