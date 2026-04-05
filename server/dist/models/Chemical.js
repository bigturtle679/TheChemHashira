"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const ChemicalSchema = new mongoose_1.Schema({
    name: { type: String, required: true, unique: true },
    category: { type: String, enum: ['harmful', 'questionable', 'safe'], required: true },
    effects: { type: String, required: true },
    safe_limit_mg: { type: Number, required: true },
    severity: { type: String, required: true },
    typical_uses: [{ type: String }],
    source_url: { type: String },
    image_url: { type: String },
});
const Chemical = (0, mongoose_1.model)('Chemical', ChemicalSchema);
exports.default = Chemical;
