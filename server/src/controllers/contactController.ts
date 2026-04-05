import { Request, Response } from 'express';
import Contact from '../models/Contact';
import validator from 'validator';

export const createContactMessage = async (req: Request, res: Response) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ message: 'Name, email, and message are required' });
    }

    if (!validator.isEmail(email)) {
        return res.status(400).json({ message: 'Invalid email format.' });
    }

    try {
        const contactMessage = new Contact({
            name,
            email,
            message,
        });

        const createdMessage = await contactMessage.save();
        res.status(201).json({ message: 'Message received! We will get back to you soon.' });

    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
