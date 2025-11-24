# MPDSI Backend

Minimalist Express backend with MongoDB.

## Setup

1. Install dependencies:
```bash
cd backend
npm install
```

2. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mpdsi
```

3. Make sure MongoDB is running locally or update `MONGODB_URI` with your MongoDB connection string.

4. Start the server:
```bash
npm run dev
```

## API Endpoints

### Example Resource

- `GET /api/examples` - Get all examples
- `GET /api/examples/:id` - Get single example
- `POST /api/examples` - Create new example
- `PUT /api/examples/:id` - Update example
- `DELETE /api/examples/:id` - Delete example

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── controllers/
│   │   └── exampleController.js
│   ├── models/
│   │   └── Example.js
│   ├── routes/
│   │   └── example.js
│   └── server.js          # Entry point
├── .env
├── .gitignore
└── package.json
```
