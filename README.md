# GitMoji Pro

AI-powered git commit assistant with gitmoji-first output.

## Features

- Analyze `git diff --staged`
- Generate gitmoji-style commit messages (`✨ feat: ...`)
- Recommend 3-5 alternative emoji/type/subject options
- Interactive selection + optional edit
- Commit directly after confirmation
- Config layering: project `.gitmojirc` overrides global `~/.gitmojirc`

## Install (local dev)

```bash
npm install
npm run build
node dist/index.js --help
```

## Usage

```bash
# Stage your changes first
git add .

# Run assistant
gitmoji-pro

# Show merged config
gitmoji-pro config --show
```

## Config

Create `~/.gitmojirc` (or project `.gitmojirc`):

```json
{
  "provider": "openai",
  "model": "gpt-4o-mini",
  "openaiApiKey": "YOUR_KEY"
}
```

You can also set `OPENAI_API_KEY` via environment variable.

## Roadmap

- `config --set key=value`
- Ollama provider
- Better commit type constraints
- CI release workflow

## License

MIT
