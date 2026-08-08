# Bonvoice Website

Marketing website for [Bonvoice](https://bonvoice.com) — India's unified communication and cloud telephony platform.

Built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Development

```bash
# Install dependencies
npm ci

# Start development server (http://localhost:3000)
npm run dev

# Lint
npm run lint

# Type check
npm run typecheck

# Production build
npm run build
```

## Project Structure

- `src/app/` — Next.js App Router pages and API routes
- `src/components/` — React components
- `src/app/api/contact/` — Contact form API endpoint
- `scripts/cloud-agent-install.sh` — Cloud Agent environment install script

## Cloud Agent Environment

This repository includes `.cursor/environment.json` for Cursor Cloud Agents. The install script runs `npm ci` and the dev server starts automatically on port 3000.
