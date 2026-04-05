import { Schema, model, Document } from 'mongoose';

export interface IPost extends Document {
    title: string;
    content: string;
    user: Schema.Types.ObjectId;
    createdAt: Date;
}

const PostSchema = new Schema<IPost>({
    title: { type: String, required: true },
    content: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now },
});

const Post = model<IPost>('Post', PostSchema);

export default Post;
