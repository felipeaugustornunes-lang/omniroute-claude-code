# OmniRoute Claude Code Plugin

OmniRoute is a Claude Code plugin that provides an `/omniroute` command for provider/model routing.

## Installation

From Claude Code:

```text
/plugin marketplace add felipeaugustornunes-lang/omniroute-claude-code
/plugin install omniroute
```

Or clone and load it locally during development:

```bash
git clone https://github.com/felipeaugustornunes-lang/omniroute-claude-code.git
claude --plugin-dir ./omniroute-claude-code
```

## Usage

```text
/omniroute analyze this repository
/omniroute model=fast summarize the current changes
/omniroute provider=openrouter model=anthropic/claude-sonnet review this API
```

## Configuration

Set provider configuration through environment variables:

```bash
export OMNIROUTE_PROVIDER=openrouter
export OMNIROUTE_MODEL=anthropic/claude-sonnet
export OMNIROUTE_API_BASE=https://openrouter.ai/api/v1
export OMNIROUTE_API_KEY=your-key
```

> Never commit API keys or write them into repository files.

## Security

The initial plugin intentionally does not execute external API calls or modify credentials. A provider adapter must be reviewed and explicitly enabled before sending prompts outside Claude Code.

## License

MIT
