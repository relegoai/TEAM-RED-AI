# TEAM-RED-AI Frontend

Modern cybersecurity interface built with Next.js 16 and React 19.

## Tech Stack

- **Framework**: Next.js 16.0.3 (App Router)
- **UI**: React 19, Tailwind CSS v4
- **Styling**: Custom cyber-themed design system

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
frontend/
├── app/                  # Next.js App Router pages
│   ├── api/              # API routes (proxy to backend)
│   ├── conversations/    # Conversation history page
│   └── docs/             # Documentation page
├── components/           # React components
│   ├── chat-interface.tsx
│   ├── sidebar.tsx
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and API client
└── types/                # TypeScript definitions
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Build

```bash
npm run build
npm start
```
