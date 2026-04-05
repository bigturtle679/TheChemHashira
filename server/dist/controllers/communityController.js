"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPost = exports.getPosts = void 0;
const Post_1 = __importDefault(require("../models/Post"));
const getPosts = async (req, res) => {
    try {
        const posts = await Post_1.default.find().populate('user', 'username').sort({ createdAt: -1 });
        res.json(posts);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getPosts = getPosts;
const createPost = async (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ message: 'Title and content are required' });
    }
    try {
        const post = new Post_1.default({
            title,
            content,
            user: req.user?._id,
        });
        const createdPost = await post.save();
        res.status(201).json(createdPost);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createPost = createPost;
