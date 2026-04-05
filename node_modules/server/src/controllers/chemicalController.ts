import { Request, Response } from 'express';
import Chemical from '../models/Chemical';

export const getChemicals = async (req: Request, res: Response) => {
    try {
        const chemicals = await Chemical.find();
        res.json(chemicals);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getChemicalByName = async (req: Request, res: Response) => {
    try {
        const chemical = await Chemical.findOne({ name: { $regex: req.params.name, $options: 'i' } });
        if (chemical) {
            res.json(chemical);
        } else {
            res.status(404).json({ message: 'Chemical not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const scanChemical = async (req: Request, res: Response) => {
    const { name, quantity } = req.body;

    if (!name || !quantity) {
        return res.status(400).json({ message: 'Name and quantity are required' });
    }

    try {
        const chemical = await Chemical.findOne({ name: { $regex: name, $options: 'i' } });

        if (!chemical) {
            return res.status(404).json({ message: 'Chemical not found in our database.' });
        }

        let result: 'harmful' | 'questionable' | 'safe' = 'safe';
        let message = `At a quantity of ${quantity}mg, ${chemical.name} is considered safe.`

        if (quantity > chemical.safe_limit_mg) {
            if (chemical.category === 'harmful') {
                result = 'harmful';
                message = `Warning: At ${quantity}mg, ${chemical.name} is well above the safe limit of ${chemical.safe_limit_mg}mg and is harmful.`
            } else if (chemical.category === 'questionable') {
                result = 'questionable';
                message = `Caution: At ${quantity}mg, ${chemical.name} is above the safe limit of ${chemical.safe_limit_mg}mg. Its effects are questionable and it should be used with care.`
            }
        }

        res.json({ 
            result,
            message,
            chemical 
        });

    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
