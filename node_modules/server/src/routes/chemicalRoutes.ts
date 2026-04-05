import { Router } from 'express';
import { getChemicals, getChemicalByName, scanChemical } from '../controllers/chemicalController';

const router = Router();

router.get('/', getChemicals);
router.get('/:name', getChemicalByName);


export default router;
