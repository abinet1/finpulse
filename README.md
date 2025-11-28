# FinPulse 💰
FinPulse is a full-stack, cross-platform expense-tracking application designed to automatically detect, parse, and categorize financial transactions directly from SMS messages. Built as a monorepo, it ensures a unified codebase, consistent development workflow, and shared utilities across frontend, backend, and mobile clients.

## Features

- 📱 Parse bank SMS/notifications automatically
- 🏷️ AI-powered transaction categorization
- 📊 Spending analytics and trends
- 💵 Multi-currency support (AED, USD, ETB)
- 🎯 Budget tracking and alerts

## Tech Stack

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, TanStack Query

**Backend:** Django 5, Django REST Framework, PostgreSQL, Celery, Redis

**Infrastructure:** Docker, GitHub Actions, AWS

## Project Structure
```
finpulse/
├── apps/
│   ├── frontend/     # React application
│   └── backend/      # Django API
├── packages/
│   └── shared-types/ # Shared TypeScript types
├── docs/             # Documentation
└── scripts/          # Utility scripts
```

## Quick Start
```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/finpulse.git
cd finpulse

# Start all services
docker-compose up

# Frontend: http://localhost:5173
# Backend:  http://localhost:8000
# API Docs: http://localhost:8000/api/docs
```

## License

MIT