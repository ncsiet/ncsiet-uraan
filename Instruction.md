## Project Overview

MPDSI (Ministry of Planning Development & Special Initiatives) is a full-stack application with:
- **Frontend**: Next.js 15.5.4 with React 19, Tailwind CSS v4, and Turbopack
- **Backend**: Express.js with MongoDB/Mongoose

This is a monorepo structure with separate `frontend/` and `backend/` directories at the root level.

### Performance Requirements

**The system must be designed to handle 3000 simultaneous users.**

When implementing features, consider:
- Database query optimization and indexing
- Caching strategies (Redis, in-memory caching)
- API response pagination and limiting
- Connection pooling for database connections
- Load balancing considerations
- Efficient state management on the frontend
- Code splitting and lazy loading for frontend components
- CDN usage for static assets
- Rate limiting and throttling for API endpoints

## Architecture

### Frontend Structure
```
frontend/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # Reusable React components
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Helper functions
│   ├── services/        # API calls and external services
│   ├── context/         # React Context providers
│   ├── lib/             # Third-party library configurations
│   └── styles/          # Global styles and theme
└── public/
    └── assets/          # Static files (images, icons)
```

### Backend Structure
```
backend/
├── src/
│   ├── config/          # Configuration (database connection)
│   ├── controllers/     # Request handlers
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API route definitions
│   └── server.js        # Express server entry point
└── .env                 # Environment variables
```

### Backend Architecture
- Uses ES modules (`"type": "module"`)
- MongoDB connection is centralized in `src/config/db.js`
- RESTful API pattern with routes, controllers, and models separated
- CORS enabled for cross-origin requests
- Error handling middleware at the application level

## Development Commands

### Frontend
```bash
cd frontend
npm run dev        # Start dev server with Turbopack
npm run build      # Production build with Turbopack
npm start          # Start production server
npm run lint       # Run ESLint
```

### Backend
```bash
cd backend
npm install        # Install dependencies first
npm run dev        # Start with Node.js watch mode (auto-restart)
npm start          # Start production server
```
# NOTE: Make sure do not hardcode env variables in both FE and BE code files

## Environment Configuration

### Backend (.env)
Required environment variables in `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mpdsi
```

Update `MONGODB_URI` to point to your MongoDB instance (local or MongoDB Atlas).

## API Structure

Backend API follows RESTful conventions:
- Base URL: `http://localhost:5000`
- Example resource endpoints: `/api/examples`
- Standard HTTP methods: GET, POST, PUT, DELETE

All API routes are prefixed with `/api/` and defined in `backend/src/routes/`.

## Code Guidelines

### Separation of Concerns
- Follow single responsibility principle for all components and modules
- Keep components focused on one specific task or feature
- Extract business logic into custom hooks (`src/hooks/`)
- Move API calls to service files (`src/services/`)
- Utilize utility functions for shared logic (`src/utils/`)

### Component Size
- Target component length: ~200-250 lines of code
- This is a soft guideline, not a hard constraint
- If a component exceeds this range, consider:
  - Breaking it into smaller sub-components
  - Extracting logic into custom hooks
  - Moving helper functions to utils
  - Creating a component composition pattern

## Important Notes

- Frontend uses Next.js App Router (not Pages Router)
- Backend uses native Node.js `--watch` flag instead of nodemon
- Both projects use modern JavaScript (ES modules)
- Frontend uses Turbopack for faster builds and hot reloading