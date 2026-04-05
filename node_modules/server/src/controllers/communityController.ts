import { Response } from 'express';
import Post from '../models/Post';
import { IUser } from '../models/User';
import { Request } from 'express';

// Extend the Express Request interface to include the user property
interface AuthRequest extends Request {
  user?: IUser;
}

export const getPosts = async (req: AuthRequest, res: Response) => {
    try {
        const posts = await Post.find().populate('user', 'username').sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const createPost = async (req: AuthRequest, res: Response) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: 'Title and content are required' });
    }

    try {
        const post = new Post({
            title,
            content,
            user: req.user?._id,
        });

        const createdPost = await post.save();
        res.status(201).json(createdPost);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
