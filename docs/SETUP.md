# Project Setup Guide

This guide provides instructions for setting up the `mcp-client-chatbot` project and its associated MCP servers for development.

## Prerequisites

Ensure you have the following software installed on your system:

*   **Git**: For cloning the repository.
*   **Node.js**: Latest LTS version recommended. [Download Node.js](https://nodejs.org/)
*   **pnpm**: The package manager used for Node.js projects. Install via npm: `npm install -g pnpm`
*   **Python**: Multiple versions might be needed (3.10 and 3.11 confirmed). Using a version manager like `pyenv` is highly recommended.
    *   [pyenv](https://github.com/pyenv/pyenv) (Recommended for managing Python versions)
    *   [Python Downloads](https://www.python.org/downloads/)
*   **pip**: Python's package installer (usually comes with Python).
*   **uv**: An extremely fast Python package installer and resolver, used by several MCP servers. Install via pip: `pip install uv` or follow instructions [here](https://github.com/astral-sh/uv).
*   **Pandoc**: Required specifically for `mcp-pandoc`. Follow installation instructions for your OS: [Pandoc Installation](https://pandoc.org/installing.html).

## 1. Clone the Repository

```bash
git clone <repository-url> # Replace <repository-url> with the actual URL
cd mcp-client-chatbot
```

## 2. Environment Setup

Copy the example environment file and populate it with your specific configurations and API keys:

```bash
cp .env.example .env
```

Now, edit the `.env` file using a text editor and fill in the required values.

## 3. Install Dependencies

You need to install dependencies for the main application and each individual MCP server.

### a. Main Application (Root Directory)

```bash
# Installs dependencies listed in pnpm-lock.yaml
pnpm install

# Run initial setup scripts (env, db, etc.)
pnpm initial
```

### b. MCP Servers

Navigate into each server directory and install its dependencies.

**Node.js Servers:**

*   **mcp-openapi-server**:
    ```bash
    cd mcp-openapi-server
    pnpm install
    cd ..
    ```
*   **mcp-pptx-server**:
    ```bash
    cd mcp-pptx-server
    pnpm install
    cd ..
    ```

**Python Servers:**

It's recommended to use a virtual environment for each Python server. `pyenv` can help manage specific Python versions if needed.

*   **mcp-elasticsearch-server** (Requires Python 3.10):
    ```bash
    cd mcp-elasticsearch-server
    # Optional: Set Python version if using pyenv
    # pyenv install 3.10.x # Install if needed
    # pyenv local 3.10.x
    
    # Create and activate virtual environment
    python -m venv .venv
    source .venv/bin/activate # On Windows use `.venv\Scripts\activate`
    
    # Install dependencies using uv (preferred due to uv.lock)
    pip install -U pip uv
    uv pip sync pyproject.toml
    
    # Deactivate virtual environment (optional for now)
    # deactivate
    cd ..
    ```
*   **mcp-pandoc** (Requires Python 3.11 and system Pandoc):
    ```bash
    cd mcp-pandoc
    # Optional: Set Python version if using pyenv
    # pyenv install 3.11.x # Install if needed
    # pyenv local 3.11.x

    # Create and activate virtual environment
    python -m venv .venv
    source .venv/bin/activate # On Windows use `.venv\Scripts\activate`

    # Install dependencies using uv (preferred due to uv.lock)
    pip install -U pip uv
    uv pip sync pyproject.toml

    # Deactivate virtual environment (optional for now)
    # deactivate
    cd ..
    ```
*   **mcp-sequential-thinking** (Recommend latest stable Python 3.x):
    ```bash
    cd mcp-sequential-thinking
    # Optional: Set Python version if using pyenv
    # pyenv local <your-python-version>
    
    # Create and activate virtual environment
    python -m venv .venv
    source .venv/bin/activate # On Windows use `.venv\Scripts\activate`
    
    # Install dependencies using uv (preferred due to uv.lock)
    pip install -U pip uv
    uv pip sync pyproject.toml
    
    # Deactivate virtual environment (optional for now)
    # deactivate
    cd ..
    ```
*   **mcp-vegalite-server** (Recommend latest stable Python 3.x):
    ```bash
    cd mcp-vegalite-server
    # Optional: Set Python version if using pyenv
    # pyenv local <your-python-version>
    
    # Create and activate virtual environment
    python -m venv .venv
    source .venv/bin/activate # On Windows use `.venv\Scripts\activate`
    
    # Install dependencies (pyproject.toml exists, assumes pip/uv)
    pip install -U pip uv
    # Assuming uv usage is consistent, otherwise use 'pip install .'
    uv pip sync pyproject.toml 
    
    # Deactivate virtual environment (optional for now)
    # deactivate
    cd ..
    ```

*   **custom-mcp-server**: This directory currently only contains `index.ts`. It might not require separate dependency installation unless integrated differently later.

## 4. Running the Application

Refer to `docs/DEPLOYMENT.md` for detailed instructions on running the main application and servers in development or production mode (e.g., using `pnpm dev` or `pm2` for production).

Remember to activate the respective Python virtual environments before running the Python-based MCP servers.
