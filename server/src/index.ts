import express, { Express, Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import path from 'path';
import connectDB from './config/db';

// ✅ Load .env file safely (with explicit path)
dotenv.config({ path: path.resolve(__dirname, '../../server/.env') });

// ✅ Check if MONGO_URI exists
if (!process.env.MONGO_URI) {
    console.error('❌ Error: MONGO_URI not found in .env file');
    process.exit(1);
}

const app: Express = express();
const PORT = process.env.PORT || 5000;

// ✅ Security & Performance Middleware
app.use(cors());
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Rate Limiting (protect API endpoints)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per 15 mins
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);

// ✅ Import Routes
import authRoutes from './routes/authRoutes';
import chemicalRoutes from './routes/chemicalRoutes';
import scanRoutes from './routes/scanRoutes';
import communityRoutes from './routes/communityRoutes';
import contactRoutes from './routes/contactRoutes';

// ✅ Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/chemicals', chemicalRoutes);
app.use('/api/scan', scanRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/contact', contactRoutes);

// ✅ Serve Frontend in Production
// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
    const clientDistPath = path.join(__dirname, '../../client/dist');
    app.use(express.static(clientDistPath));

    // ✅ Express 5-safe fallback
    app.get(/^\/(?!api).*/, (req: Request, res: Response) => {
        res.sendFile(path.resolve(clientDistPath, 'index.html'));
    });
}


// ✅ Global Error Handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error('🔥 Error:', err.stack);
    res.status(500).json({ error: 'Something broke!' });
});

// ✅ Connect to DB and Start Server
(async () => {
    try {
        await connectDB(); // ensure connection before starting server
        app.listen(PORT, () => {
            console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
        });
    } catch (err) {
        console.error('❌ Failed to connect to MongoDB:', err);
        process.exit(1);
    }
})();
