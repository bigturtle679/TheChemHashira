"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scanChemical = exports.getChemicalByName = exports.getChemicals = void 0;
const Chemical_1 = __importDefault(require("../models/Chemical"));
const getChemicals = async (req, res) => {
    try {
        const chemicals = await Chemical_1.default.find();
        res.json(chemicals);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getChemicals = getChemicals;
const getChemicalByName = async (req, res) => {
    try {
        const chemical = await Chemical_1.default.findOne({ name: { $regex: req.params.name, $options: 'i' } });
        if (chemical) {
            res.json(chemical);
        }
        else {
            res.status(404).json({ message: 'Chemical not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getChemicalByName = getChemicalByName;
const scanChemical = async (req, res) => {
    const { name, quantity } = req.body;
    if (!name || !quantity) {
        return res.status(400).json({ message: 'Name and quantity are required' });
    }
    try {
        const chemical = await Chemical_1.default.findOne({ name: { $regex: name, $options: 'i' } });
        if (!chemical) {
            return res.status(404).json({ message: 'Chemical not found in our database.' });
        }
        let result = 'safe';
        let message = `At a quantity of ${quantity}mg, ${chemical.name} is considered safe.`;
        if (quantity > chemical.safe_limit_mg) {
            if (chemical.category === 'harmful') {
                result = 'harmful';
                message = `Warning: At ${quantity}mg, ${chemical.name} is well above the safe limit of ${chemical.safe_limit_mg}mg and is harmful.`;
            }
            else if (chemical.category === 'questionable') {
                result = 'questionable';
                message = `Caution: At ${quantity}mg, ${chemical.name} is above the safe limit of ${chemical.safe_limit_mg}mg. Its effects are questionable and it should be used with care.`;
            }
        }
        res.json({
            result,
            message,
            chemical
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.scanChemical = scanChemical;
