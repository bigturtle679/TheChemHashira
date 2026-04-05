"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = __importDefault(require("./config/db"));
const Chemical_1 = __importDefault(require("./models/Chemical"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
// ✅ Load .env (works in both dev and dist)
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../.env') });
const importData = async () => {
    try {
        console.log('🌱 Starting data import...');
        await (0, db_1.default)();
        // ✅ Clear existing records
        await Chemical_1.default.deleteMany();
        console.log('🧹 Cleared existing chemical data.');
        // ✅ Correct path (works after build)
        const chemicalsPath = path_1.default.resolve(__dirname, '../database/chemicals.seed.json');
        // Check file existence
        if (!fs_1.default.existsSync(chemicalsPath)) {
            throw new Error(`❌ Seed file not found at ${chemicalsPath}`);
        }
        // ✅ Read JSON data
        const chemicals = JSON.parse(fs_1.default.readFileSync(chemicalsPath, 'utf-8'));
        if (!Array.isArray(chemicals)) {
            throw new Error('❌ Seed file format invalid — expected an array.');
        }
        // ✅ Insert into DB
        await Chemical_1.default.insertMany(chemicals);
        console.log(`✅ Successfully imported ${chemicals.length} chemicals.`);
        process.exit(0);
    }
    catch (error) {
        console.error(`❌ Error importing data: ${error.message}`);
        process.exit(1);
    }
};
const destroyData = async () => {
    try {
        await (0, db_1.default)();
        await Chemical_1.default.deleteMany();
        console.log('🗑️ All chemical data removed.');
        process.exit(0);
    }
    catch (error) {
        console.error(`❌ Error deleting data: ${error.message}`);
        process.exit(1);
    }
};
// ✅ CLI Command Handler
if (process.argv[2] === '-d') {
    destroyData();
}
else {
    importData();
}
