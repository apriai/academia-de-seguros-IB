# CLOSERDIGITAL.PRO - Florida 2-14 Insurance License Exam Prep

## Overview
A modern, minimalist education platform for studying the Florida 2-14 Insurance License Exam. Features flashcards and quizzes organized by topic categories with progress tracking.

## Tech Stack
- **Frontend**: React + Vite + TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, Wouter routing, TanStack Query
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Language**: Spanish (targeted at Spanish-speaking FL exam takers)

## Project Structure
- `client/src/pages/` - Home, Study (flashcards), Quiz, Progress pages
- `client/src/components/` - Theme provider/toggle, UI components
- `server/` - Express server with API routes, DB storage, seed data
- `shared/schema.ts` - Drizzle schema for categories, flashcards, quiz_attempts, study_progress

## Key Features
- **Password Protection**: Two-level access - user password for general access, admin password for Knowledge Base management
- **Flashcard Study Mode**: Flip cards, mark known/unknown, shuffle, progress tracking
- **Quiz Mode**: Multiple choice with instant feedback, score tracking, confetti + sound on correct answers, flashcard-style question cards
- **Leaderboard/Ranking**: Top 3 scores per category, exciting celebration modal for new records with name entry
- **Progress Dashboard**: Stats overview, quiz history
- **Knowledge Base** (admin only): Upload/download study materials via object storage
- **Documentacion** (all users): Read-only view of study materials (download only, no upload/delete)
- **5 Categories**: Insurance Law, Life Insurance, Annuities, FL Regulations/Ethics, Práctica General del Examen
- **275 Flashcards**: All content from Knowledge Base documents (125 concepts + 150 practice questions) in Spanish

## Authentication
- Session-based auth using express-session with SESSION_SECRET
- Two roles: "user" (general access) and "admin" (full access including Knowledge Base)
- Passwords stored in env vars: USER_PASSWORD, ADMIN_PASSWORD
- All /api/* routes require auth except /api/auth/*
- /api/knowledge-base and /api/uploads require admin role
- Frontend shows login page when not authenticated
- Sidebar hides Knowledge Base link for non-admin users

## API Routes
### Auth (no auth required)
- `POST /api/auth/login` - Login with password, returns role
- `POST /api/auth/logout` - Destroy session
- `GET /api/auth/me` - Get current role

### Protected (requires auth)
- `GET /api/categories` - List all categories
- `GET /api/categories/:id` - Get single category
- `GET /api/categories/:id/flashcards` - Get flashcards by category
- `GET /api/stats` - Get overall stats
- `POST /api/progress` - Track card study progress
- `GET /api/quiz-attempts` - List quiz attempts
- `POST /api/quiz-attempts` - Save quiz result
- `GET /api/leaderboard` - Get top 3 scores for all categories
- `GET /api/leaderboard/:categoryId` - Get top 3 scores for a category
- `POST /api/quiz-attempts/:id/player-name` - Save player name for a quiz attempt

### Admin only
- `GET /api/knowledge-base` - List all knowledge base resources
- `GET /api/knowledge-base/:id` - Get single resource
- `POST /api/knowledge-base` - Create new resource (with object storage path)
- `DELETE /api/knowledge-base/:id` - Delete a resource
- `POST /api/uploads/request-url` - Get presigned URL for file upload (object storage)

## Running
- `npm run dev` starts both frontend and backend on port 5000
- `npm run db:push` pushes schema to database
- Database is seeded automatically on startup if empty
