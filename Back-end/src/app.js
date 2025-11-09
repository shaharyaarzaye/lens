import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';

const app = express();

// Middleware
app.use(morgan('dev'));
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Replace with your frontend URL
  credentials: true // Allow credentials (cookies)
}));
app.use(express.json());
app.use(cookieParser());


export default app;