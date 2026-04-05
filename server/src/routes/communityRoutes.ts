import { Router } from 'express';
import { getPosts, createPost } from '../controllers/communityController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

router.route('/').get(getPosts).post(protect, createPost);

export default router;
