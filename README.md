# NivasBook - Housing Society Management System

NivasBook is a modern housing society management application featuring a complete web dashboard for residents, admins, and security guards.

## Project Structure
- `client/`: React + Vite + Tailwind CSS frontend app.
- `server/`: Node.js + Express + PostgreSQL (Prisma ORM) backend REST API & WebSocket server.
- `schema.sql`: Full PostgreSQL schema definitions.

## Getting Started

### Backend Setup (`server`)
1. `cd server`
2. `npm install`
3. Configure `.env` with your PostgreSQL database URI.
4. Run migrations: `npx prisma migrate dev`
5. Start server: `npm run dev` (Runs on port 5000)

### Frontend Setup (`client`)
1. `cd client`
2. `npm install`
3. Start frontend: `npm run dev` (Runs on port 3000)

## Features Included
- **Auth & Role Management**: JWT authentication for Admins, Residents, and Security Guards.
- **Visitor Pass System**: Pre-approve visitors with 6-digit entry codes & track gate logs.
- **Maintenance Billing**: Issue & view monthly invoices, track payment status.
- **Helpdesk Ticketing**: Log complaints and track SLA resolution status.
- **Notices**: Broadcast society announcements.
