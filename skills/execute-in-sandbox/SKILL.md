---
name: execute-in-sandbox
description: >
  Runs unit tests, builds, or scripts in an isolated read-only Docker sandbox with
  timeouts. Do NOT use for live container inspection or non-Docker hosts.
compatibility: Requires Docker and Python 3 or Node.js
metadata:
  version: 1.1.0
  author: AI Assistant
  tags:
    - testing
    - sandbox
    - security
    - execution
    - docker
  triggers:
    - /run_test <comando> [imagem_docker] [timeout_ms]
    - run tests in sandbox
    - execute in isolated environment
    - test this code safely
  scope: workspace
  tools:
    - terminal
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---

# Goal

Execute commands securely in an isolated Sandbox (Docker) to prevent accidental damage to the host system (e.g. `rm -rf`) due to hallucination, and capture the exact standard output and error to self-correct code.

# Instructions

1. **Verify Environment & Authorization**:
   - Check if Docker is installed and running (`docker --version` and `docker info`). If unavailable, report the limitation clearly and stop; never simulate execution.
   - Check for Python (`python --version`) or Node.js (`node --version`) to run the wrapper script.
   - Confirm with the user before running untrusted or state-changing build/test commands. Note that Docker provides container process isolation with a read-only workspace mount, not protection against malicious container images or host Docker-socket privileges.

2. **Prepare Execution**:
   - Extract the command to run, the Docker image (defaults to `ubuntu:latest` if not specified), and the timeout (defaults to 10000 ms).
   - Ensure you are passing the current workspace directory to the script so it can be mounted as read-only (`ro`).

3. **Execute Wrapper**:
   - Run the appropriate wrapper script relative to this skill's installed directory (`<skill-dir>`):
   - Python: `python "<skill-dir>/scripts/sandbox.py" "<command>" "<docker_image>" "<timeout_ms>"`
   - Node: `node "<skill-dir>/scripts/sandbox.js" "<command>" "<docker_image>" "<timeout_ms>"`

4. **Analyze Output**:
   - Read the exact stdout/stderr returned by the script.
   - If tests fail, use the stderr traceback to autonomously refactor and fix the code before presenting the final result.

# Conventions

- **Read-Only Mount**: The script automatically mounts the workspace directory as `ro` (Read-Only) to maximize safety. No compilation artifacts will be saved back to the host.
- **Segregated Output**: The script will clearly indicate `--- STDOUT ---` and `--- STDERR ---` to help the AI parse the results.

# Constraints

- Do NOT attempt to run interactive commands.
- ALWAYS respect the timeout to prevent infinite loops from hanging the agent's turn.
- The working directory mapped into the container is fixed at `/workspace`.
