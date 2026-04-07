# Genius Mechanics Bot

An advanced engineering, mathematics and physics problem solver that provides step-by-step solutions with LaTeX equations and code verification.

🌐 **Live Site**: https://ankitkumartyagiuset.github.io/genius-mechanics-bot/

## Features

- **8-Step Solution Methodology** — Problem restatement, assumptions, theory, step-by-step solution, diagrams, final answer, code verification, and sanity check
- **LaTeX Equations** — Beautifully rendered mathematical formulas
- **Code Verification** — Python snippets to verify calculations
- **Responsive UI** — Works on desktop and mobile

## Tech Stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- [Supabase](https://supabase.com/) (Edge Functions)
- [OpenAI API](https://platform.openai.com/)

## Getting Started

```sh
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

## Deployment

This project is automatically deployed to **GitHub Pages** on every push to `main`.

The live site is available at:
```
https://ankitkumartyagiuset.github.io/genius-mechanics-bot/
```

## Configuration

The Supabase Edge Function (`supabase/functions/solve-problem/index.ts`) requires an `OPENAI_API_KEY` secret to be set in your Supabase project's Edge Function secrets.
