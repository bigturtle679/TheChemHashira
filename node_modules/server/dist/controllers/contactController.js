"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createContactMessage = void 0;
const Contact_1 = __importDefault(require("../models/Contact"));
const validator_1 = __importDefault(require("validator"));
const createContactMessage = async (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ message: 'Name, email, and message are required' });
    }
    if (!validator_1.default.isEmail(email)) {
        return res.status(400).json({ message: 'Invalid email format.' });
    }
    try {
        const contactMessage = new Contact_1.default({
            name,
            email,
            message,
        });
        const createdMessage = await contactMessage.save();
        res.status(201).json({ message: 'Message received! We will get back to you soon.' });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createContactMessage = createContactMessage;
