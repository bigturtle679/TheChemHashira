"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const path_1 = __importDefault(require("path"));
const db_1 = __importDefault(require("./config/db"));
// ✅ Load .env file safely (with explicit path)
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../../server/.env') });
// ✅ Check if MONGO_URI exists
if (!process.env.MONGO_URI) {
    console.error('❌ Error: MONGO_URI not found in .env file');
    process.exit(1);
}
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// ✅ Security & Performance Middleware
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use((0, compression_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// ✅ Rate Limiting (protect API endpoints)
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per 15 mins
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api/', limiter);
// ✅ Import Routes
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const chemicalRoutes_1 = __importDefault(require("./routes/chemicalRoutes"));
const scanRoutes_1 = __importDefault(require("./routes/scanRoutes"));
const communityRoutes_1 = __importDefault(require("./routes/communityRoutes"));
const contactRoutes_1 = __importDefault(require("./routes/contactRoutes"));
// ✅ Mount Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/chemicals', chemicalRoutes_1.default);
app.use('/api/scan', scanRoutes_1.default);
app.use('/api/community', communityRoutes_1.default);
app.use('/api/contact', contactRoutes_1.default);
// ✅ Serve Frontend in Production
// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
    const clientDistPath = path_1.default.join(__dirname, '../../client/dist');
    app.use(express_1.default.static(clientDistPath));
    // ✅ Express 5-safe fallback
    app.get(/^\/(?!api).*/, (req, res) => {
        res.sendFile(path_1.default.resolve(clientDistPath, 'index.html'));
    });
}
// ✅ Global Error Handler
app.use((err, req, res, next) => {
    console.error('🔥 Error:', err.stack);
    res.status(500).json({ error: 'Something broke!' });
});
// ✅ Connect to DB and Start Server
(async () => {
    try {
        await (0, db_1.default)(); // ensure connection before starting server
        app.listen(PORT, () => {
            console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
        });
    }
    catch (err) {
        console.error('❌ Failed to connect to MongoDB:', err);
        process.exit(1);
    }
})();
