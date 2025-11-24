import express from 'express';
import cors from 'cors';
import exampleRoutes from './routes/example.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to MPDSI API' });
});

app.use('/api/examples', exampleRoutes);

// Error handling middleware
app.use(errorHandler);

export default app;
