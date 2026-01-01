import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import Authrouter from './routes/auth.route.js';
import Orgrouter from './routes/org.route.js';
import referralRouter from './routes/referral.route.js';

const app = express();

// CORS Middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || ['http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
}));

// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser(process.env.COOKIE_SECRET));

// Routes
app.use('/api/auth', Authrouter);
app.use('/api', Orgrouter);
app.use('/api', referralRouter);

// Health check
app.get('/', (req, res) => {
    res.send('Server is running');
});

// Start Server
export const RunServer = async () => {
    const PORT = process.env.PORT || 6066;

    try {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};