import { Router } from 'express';
import { scanChemical } from '../controllers/chemicalController';

const router = Router();

router.post('/', scanChemical);

export default router;
