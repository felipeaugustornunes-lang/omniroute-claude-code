---
name: omniroute
description: Route a task or prompt through a configured OmniRoute provider
allowed-tools: Read, Grep, Glob, Bash
---

# OmniRoute

Use the user's request to determine the routing target and provider configuration.

When invoked with `/omniroute <prompt>`:

1. Inspect the repository and local OmniRoute configuration.
2. Use the configured provider/model when it is explicitly available.
3. Keep the final response concise and state the selected route.
4. Never expose API keys or credentials.

Supported placeholder configuration:

- `OMNIROUTE_PROVIDER`
- `OMNIROUTE_MODEL`
- `OMNIROUTE_API_BASE`
- `OMNIROUTE_API_KEY`

If no provider is configured, explain that `/omniroute` needs configuration and provide the exact environment variable names without making network calls.
