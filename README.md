# MPDSI
Ministry of Planning Development & Special Initiatives.

A full-stack application with Next.js frontend and Express.js backend.

## Project Structure

```
MPDSI/
├── frontend/          # Next.js 15.5.4 with React 19
├── backend/           # Express.js with MongoDB
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/auriaahmad/MPDSI
cd MPDSI
```

### 2. Backend Setup

```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/mpdsi
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your backend API URL
# NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Running the Application

### Backend

```bash
cd backend

# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend

```bash
cd frontend

# Development mode (with Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm start
```

The frontend will run on `http://localhost:3000`

## Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

**Note:** Make sure MongoDB is running before running backend tests.

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Available Routes

### Frontend
- `/` - Home
- `/contact` - Contact Us
- `/mission` - Mission

### Backend API
- `GET /` - API welcome message
- `GET /api/examples` - Get all examples
- `GET /api/examples/:id` - Get single example
- `POST /api/examples` - Create new example
- `PUT /api/examples/:id` - Update example
- `DELETE /api/examples/:id` - Delete example

## Tech Stack

### Frontend
- Next.js 15.5.4
- React 19
- Tailwind CSS v4
- Turbopack
- Axios
- Zustand
- Jest & React Testing Library

### Backend
- Express.js
- MongoDB & Mongoose
- CORS
- dotenv
- Jest & Supertest

## Docker Deployment

### Prerequisites for Docker

- Docker Engine 20.10 or higher
- Docker Compose V2 (comes with Docker Desktop)

### Quick Start with Docker

1. **Copy Docker environment file:**
```bash
cp .env.docker.example .env
```

2. **Update environment variables in `.env` file:**
```env
MONGO_ROOT_USER=admin
MONGO_ROOT_PASSWORD=your_secure_password
MONGO_DB=mpdsi
BACKEND_PORT=5000
FRONTEND_PORT=3000
```

### Development with Docker

```bash
# Start all services in development mode
docker compose -f docker-compose.dev.yml up

# Start in detached mode (background)
docker compose -f docker-compose.dev.yml up -d

# View logs
docker compose -f docker-compose.dev.yml logs -f

# Stop all services
docker compose -f docker-compose.dev.yml down

# Stop and remove volumes (clean slate)
docker compose -f docker-compose.dev.yml down -v
```

**Development features:**
- Hot reload enabled for both frontend and backend
- Code changes reflected immediately without rebuild
- MongoDB data persisted in named volume

### Production with Docker

```bash
# Build and start all services
docker compose up --build

# Start in detached mode
docker compose up -d

# View logs
docker compose logs -f

# Stop services
docker compose down

# Stop and remove all data
docker compose down -v
```

**Production features:**
- Optimized multi-stage builds
- Non-root user for security
- Health checks for all services
- Automatic restart on failure

### Individual Service Management

```bash
# Build specific service
docker compose build backend

# Start specific service
docker compose up frontend

# Restart a service
docker compose restart backend

# View service logs
docker compose logs -f backend
```

### Docker Commands Reference

```bash
# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# View container logs
docker logs mpdsi-backend

# Execute command in running container
docker exec -it mpdsi-backend sh

# Remove all stopped containers
docker container prune

# Remove unused images
docker image prune

# Remove unused volumes
docker volume prune

# Clean up everything (use with caution)
docker system prune -a
```

### Accessing Services

When running with Docker:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: localhost:27017

### Troubleshooting Docker

**Port already in use:**
```bash
# Stop conflicting services or change ports in .env file
```

**Build cache issues:**
```bash
# Force rebuild without cache
docker compose build --no-cache
```

**Container won't start:**
```bash
# Check logs
docker compose logs [service-name]

# Check container status
docker ps -a
```

## Development

- Backend uses Node.js native `--watch` flag for auto-restart
- Frontend uses Turbopack for fast builds and hot reloading
- Separate test databases for backend testing
- Docker multi-stage builds for optimized images
- Health checks ensure service availability.
