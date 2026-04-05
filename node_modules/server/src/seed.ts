import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db';
import Chemical from './models/Chemical';
import fs from 'fs';
import path from 'path';

// ✅ Load .env (works in both dev and dist)
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const importData = async () => {
    try {
        console.log('🌱 Starting data import...');
        await connectDB();

        // ✅ Clear existing records
        await Chemical.deleteMany();
        console.log('🧹 Cleared existing chemical data.');

        // ✅ Correct path (works after build)
        const chemicalsPath = path.resolve(__dirname, '../database/chemicals.seed.json');

        // Check file existence
        if (!fs.existsSync(chemicalsPath)) {
            throw new Error(`❌ Seed file not found at ${chemicalsPath}`);
        }

        // ✅ Read JSON data
        const chemicals = JSON.parse(fs.readFileSync(chemicalsPath, 'utf-8'));

        if (!Array.isArray(chemicals)) {
            throw new Error('❌ Seed file format invalid — expected an array.');
        }

        // ✅ Insert into DB
        await Chemical.insertMany(chemicals);
        console.log(`✅ Successfully imported ${chemicals.length} chemicals.`);

        process.exit(0);
    } catch (error) {
        console.error(`❌ Error importing data: ${(error as Error).message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await connectDB();
        await Chemical.deleteMany();
        console.log('🗑️ All chemical data removed.');
        process.exit(0);
    } catch (error) {
        console.error(`❌ Error deleting data: ${(error as Error).message}`);
        process.exit(1);
    }
};

// ✅ CLI Command Handler
if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
