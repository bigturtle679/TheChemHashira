import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// ✅ Explicitly load .env file from project root or server directory
dotenv.config({ path: path.resolve(__dirname, '../../server/.env') });

const connectDB = async (): Promise<void> => {
    try {
        const mongoURI = process.env.MONGO_URI;

        // 🔍 Validate environment variable
        if (!mongoURI) {
            throw new Error('❌ MONGO_URI is not defined in .env file');
        }

        // ✅ Connect to MongoDB
        const conn = await mongoose.connect(mongoURI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ MongoDB connection error: ${(error as Error).message}`);
        process.exit(1);
    }
};

export default connectDB;
        
