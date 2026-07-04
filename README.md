# Dynamic UI Chat Demo

This project is a **demonstration of dynamic UI** (also called *generative UI*): a chat interface where the assistant does not only reply with text — it can **shape the interface itself** based on what the conversation needs.

## What "dynamic UI" means here

In a traditional chat app, the UI is fixed: a message list and a text input. Every turn looks the same.

In this demo, the LLM acts as a **state machine** and returns structured JSON. The React client reads a `type` field at runtime and **switches what it renders**:

| Response type | What the user sees |
| --- | --- |
| **Simple message** | A normal assistant bubble |
| **Form request** | The assistant's question in the message list, plus a **form generated on the fly** in the input area (field types, labels, and options are invented by the model) |
| **Render** | Rich Tailwind HTML the model generates on the fly (sanitized and styled with the app's design tokens) |
| **Widget** | A registered React component (e.g. flight details card) rendered with props the model supplies as JSON |

The frontend does not hard-code forms or content layouts for a specific domain. The model decides what UI is needed; the client interprets and renders it. That separation — **structured output from the model, dynamic rendering in the client** — is the core idea this demo is meant to illustrate.

## How it works (briefly)

1. The user sends a message.
2. The LLM responds with a typed JSON payload (validated with Zod).
3. Depending on the type, the app shows text, replaces the composer with a dynamic form, renders a registered widget, or renders free Tailwind HTML inline.
4. Form submissions are recorded in conversation history and sent back to the model as context for the next turn.

For the full architecture — schemas, state flow, component routing, and planned features — see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Getting started

**Requirements:** Node.js, pnpm

```bash
pnpm install
cp .env.example .env
# Add your OpenAI API key to .env
pnpm dev
```

Environment variables:

| Variable | Description |
| --- | --- |
| `VITE_OPENAI_API_KEY` | OpenAI API key (demo runs in the browser; use a backend proxy in production) |
| `VITE_OPENAI_MODEL` | Model name (default: `gpt-4o-mini`) |

## Tech stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Zod, OpenAI Structured Outputs
