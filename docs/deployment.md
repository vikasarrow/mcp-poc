# MCP Client Chatbot Deployment Guide

This guide outlines the steps to build and deploy the `mcp-client-chatbot` Next.js application using `pm2`, including the setup for MCP PPTX server and MCP Sequential Thinking server.

## Prerequisites

Ensure you have the following installed on your deployment server:

*   **Node.js:** (Check `.nvmrc` or `package.json` engines section for recommended version)
*   **pnpm:** The package manager used by this project.
*   **pm2:** A production process manager for Node.js applications (`npm install -g pm2` or `pnpm add -g pm2`).
*   **Git:** For cloning the repository.
*   **Python 3.10+:** Required for the MCP Sequential Thinking server.

## 1. Clone the Repository

```bash
# Clone the repository
git clone https://github.com/cgoinglove/mcp-client-chatbot.git
cd mcp-client-chatbot
```

## 2. Environment Setup

*   **Create `.env.local`:** Copy the example environment file and populate it with your configurations (API keys, database URLs, MCP server details, etc.).

    ```bash
    cp .env.example .env.local
    # Edit .env.local with your values
    nano .env.local 
    ```

*   **Set NODE_ENV:** Set the `NODE_ENV` environment variable to either `development` or `production` depending on your deployment type.

## 2.1 Next.js Configuration for Demo and Production

**⚠️ IMPORTANT:** For demo and production environments, the Next.js development indicators (the "N" button in bottom-left corner) should be disabled to provide a clean user experience.

This is automatically handled by the `next.config.ts` configuration:

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  devIndicators: process.env.NEXT_PUBLIC_DEMO_MODE === 'true' ? false : undefined,
  // ... other config
};
```

**Environment Variables:**
- Set `NEXT_PUBLIC_DEMO_MODE=true` in your `.env.local` for demo environments
- For production builds, the dev indicators are automatically disabled by Next.js
- For development, leave `NEXT_PUBLIC_DEMO_MODE=false` or unset to keep dev tools available

**Why this matters:** The Next.js dev indicators can interfere with demo presentations and production user experience. This configuration ensures they only appear during active development.

## 3. Install Dependencies

Install the necessary project dependencies using `pnpm`.

```bash
pnpm install
```

## 4. Setup MCP Servers

### 4.0 CRITICAL: Adding New Git-based MCP Servers

**⚠️ IMPORTANT:** When adding any new MCP server that was cloned from a Git repository, you MUST follow these steps to ensure the files are properly tracked in the main repository:

```bash
# After cloning any new MCP server repository:
cd new-mcp-server-directory

# 1. Disable git to allow direct commits
mv .git .git_disabled

# 2. Go back to main repository root
cd ~/mcp-client-chatbot

# 3. CRITICAL: Remove cached directory entry from git
git rm -r --cached new-mcp-server-directory

# 4. Add all files to main repository tracking
git add new-mcp-server-directory/

# 5. Commit the files
git commit -m "Add new-mcp-server files to git tracking"

# 6. Push to remote
git push origin main
```

**Why this is necessary:** When you disable git (`.git` → `.git_disabled`), the directory may still be tracked as a git submodule, causing the actual files to not be committed to the main repository. This results in empty directories on deployment servers.

### 4.1 Setup MCP PPTX Server

```bash
# Create the files directory if it doesn't exist
mkdir -p public/files

# Build the PPTX server
cd mcp-pptx-server
pnpm build
cd ..
```

### 4.2 Setup MCP Data Exploration Server

```bash
# Navigate to the data exploration directory
cd mcp-server-data-exploration

# Install uv if not already installed
curl -LsSf https://astral.sh/uv/install.sh | sh
# Or on macOS with Homebrew: brew install uv

# Sync dependencies and create virtual environment
uv sync

# Return to the main directory
cd ..
```

### 4.3 Setup MCP Sequential Thinking Server

```bash
# Navigate to the sequential thinking directory
cd mcp-sequential-thinking

# Create and activate a Python virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -e .

# Deactivate the virtual environment
deactivate

# Return to the main directory
cd ..
```

## 5. Deployment Options

### 5.1 Development Mode Deployment

Use this for testing and development environments.

```bash
# Set development environment
export NODE_ENV=development

# Start the main application in dev mode
pm2 start pnpm --name mcp-client-chatbot -- run dev

# Start the PPTX MCP server
pm2 start pnpm --name mcp-pptx-server -- --filter mcp-pptx-server run start

# Start the Data Exploration MCP server
pm2 start --name mcp-data-exploration --interpreter ~/mcp-client-chatbot/mcp-server-data-exploration/.venv/bin/python3 --cwd ~/mcp-client-chatbot/mcp-server-data-exploration -- -m mcp_server_ds

# Start the Sequential Thinking MCP server
pm2 start --name mcp-sequential-thinking --interpreter ~/mcp-client-chatbot/mcp-sequential-thinking/.venv/bin/python3 ~/mcp-client-chatbot/mcp-sequential-thinking/run_server.py
```

### 5.2 Production Mode Deployment

Use this for production environments.

```bash
# Set production environment
export NODE_ENV=production

# Build the application
pnpm build

# Start the main application in production mode
pm2 start pnpm --name mcp-client-chatbot -- start

# Start the PPTX MCP server
pm2 start pnpm --name mcp-pptx-server -- --filter mcp-pptx-server run start

# Start the Data Exploration MCP server
pm2 start --name mcp-data-exploration --interpreter ~/mcp-client-chatbot/mcp-server-data-exploration/.venv/bin/python3 --cwd ~/mcp-client-chatbot/mcp-server-data-exploration -- -m mcp_server_ds

# Start the Sequential Thinking MCP server
pm2 start --name mcp-sequential-thinking --interpreter ~/mcp-client-chatbot/mcp-sequential-thinking/.venv/bin/python3 ~/mcp-client-chatbot/mcp-sequential-thinking/run_server.py
```

## 6. Managing the Application with PM2

Here are some common `pm2` commands:

*   **List processes:** `pm2 list`
*   **View logs:** `pm2 logs mcp-client-chatbot` (or any other process name)
*   **Monitor:** `pm2 monit`
*   **Restart:** `pm2 restart mcp-client-chatbot`
*   **Stop:** `pm2 stop mcp-client-chatbot`
*   **Delete:** `pm2 delete mcp-client-chatbot`
*   **Save process list for reboot:** `pm2 save` (Requires setup like `pm2 startup`)

## 7. Troubleshooting

### Port Already in Use

If you encounter an error like `EADDRINUSE: address already in use :::3000`, another process is using port 3000. You can:

```bash
# Find the process using port 3000
sudo lsof -i :3000

# Kill the process (replace PID with the actual process ID)
sudo kill -9 PID

# Or start the application on a different port
pm2 start pnpm --name mcp-client-chatbot -- start -- -p 3001  # For production
pm2 start pnpm --name mcp-client-chatbot -- run dev -- -p 3001  # For development
```

### Python Module Not Found

If you see errors like `ModuleNotFoundError: No module named 'portalocker'` for the Sequential Thinking server:

```bash
# Activate the virtual environment
cd ~/mcp-client-chatbot/mcp-sequential-thinking
source .venv/bin/activate

# Install the missing package
pip install portalocker

# Reinstall the package in development mode
pip install -e .

# Deactivate and restart the server
deactivate
pm2 restart mcp-sequential-thinking
```

### Data Exploration Server Issues

If you encounter issues with the Data Exploration MCP server:

```bash
# Check if uv is installed
uv --version

# If not installed, install uv
curl -LsSf https://astral.sh/uv/install.sh | sh

# Resync dependencies
cd ~/mcp-client-chatbot/mcp-server-data-exploration
uv sync

# Restart the server
pm2 restart mcp-data-exploration

# Check logs for errors
pm2 logs mcp-data-exploration
```

## 8. Accessing the Application

Once started, the application should be accessible via the configured host and port:

* Development mode: http://your-server:3000
* Production mode: http://your-server:3000 (or your configured port)

You might need a reverse proxy (like Nginx or Caddy) to handle SSL and expose it on standard ports (80/443).
