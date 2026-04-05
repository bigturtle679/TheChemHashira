"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// ✅ Explicitly load .env file from project root or server directory
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../../server/.env') });
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;
        // 🔍 Validate environment variable
        if (!mongoURI) {
            throw new Error('❌ MONGO_URI is not defined in .env file');
        }
        // ✅ Connect to MongoDB
        const conn = await mongoose_1.default.connect(mongoURI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    }
    catch (error) {
        console.error(`❌ MongoDB connection error: ${error.message}`);
        process.exit(1);
    }
};
exports.default = connectDB;
